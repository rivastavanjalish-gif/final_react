import { Auth, type AuthConfig } from "@auth/core";
import { getToken } from "@auth/core/jwt";
import Credentials from "@auth/core/providers/credentials";
import Google from "@auth/core/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { getEnv } from "@/shared/env";
import { getPrisma } from "@/shared/prisma";
import { findSessionUser, audit } from "@/modules/users/repository";
import { authenticate } from "./service";
import { limitAttempt } from "./rate-limit";
import { email, loginSchema } from "./schemas";
import { authorizeGoogleAccount } from "./oauth";

function tokenFor(request: Request) {
  const env = getEnv();
  return getToken({ req: request, secret: env.AUTH_SECRET, secureCookie: env.APP_URL.startsWith("https:") });
}

async function activeUser(id: string | undefined, version: unknown) {
  if (!id || typeof version !== "number") return null;
  const user = await findSessionUser(id);
  if (!user || user.status !== "ACTIVE" || !user.emailVerified || user.sessionVersion !== version) return null;
  return {id:user.id,name:user.name,email:user.email,image:user.image,role:user.role};
}

export async function sessionUser(request: Request) {
  const token = await tokenFor(request);
  return activeUser(token?.sub,token?.sessionVersion);
}

export async function handleSession(request: Request) {
  const env = getEnv();
  const adapter = PrismaAdapter(getPrisma());
  const config: AuthConfig = {
    basePath: "/api/auth", trustHost: true, secret: env.AUTH_SECRET,
    useSecureCookies: env.APP_URL.startsWith("https:"),
    session: { strategy: "jwt", maxAge: 8*60*60 },
    pages: { signIn: "/login", error: "/login" },
    adapter: {
      ...adapter,
      async createUser() { throw new Error("OAuth provisioning was incomplete."); },
      async linkAccount() { throw new Error("Explicit account linking is required."); },
    },
    providers: [
      Credentials({credentials:{email:{},password:{}}, async authorize(input, incoming) {
        const data = loginSchema.safeParse({email:input.email,password:input.password});
        if (!data.success) return null;
        await limitAttempt("login", incoming.headers, data.data.email);
        return authenticate(data.data.email,data.data.password);
      }}),
      ...(env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET ? [Google({clientId:env.AUTH_GOOGLE_ID,clientSecret:env.AUTH_GOOGLE_SECRET,checks:["pkce","state"],allowDangerousEmailAccountLinking:false})] : []),
    ],
    callbacks: {
      async signIn({account,profile,user}) {
        if (account?.provider !== "google") return account?.provider === "credentials";
        const address = email.safeParse(user.email);
        if (profile?.email_verified !== true || !address.success || await tokenFor(request)) return false;
        return authorizeGoogleAccount(account.providerAccountId,address.data,user.name);
      },
      async jwt({token,user,account}) {
        if (!user) return token;
        const version = account?.provider==="credentials" && "sessionVersion" in user ? user.sessionVersion : user.id ? (await findSessionUser(user.id))?.sessionVersion : undefined;
        return {sub:user.id,sessionVersion:version};
      },
      async session({session,token}) {
        const user = await activeUser(token.sub,token.sessionVersion);
        return user ? {expires:session.expires,user} : {expires:session.expires};
      },
    },
    events:{
      async signIn({user,account}) { if(account?.provider==="google" && user.id) await audit(getPrisma(),user.id,"GOOGLE_AUTHENTICATED"); },
      async signOut(event) { if("token" in event && event.token?.sub && await findSessionUser(event.token.sub)) await audit(getPrisma(),event.token.sub,"SIGNED_OUT"); },
    },
    logger:{error(error){console.error("PitchMate authentication error",error.name);}},
  };
  return Auth(request, config);
}
