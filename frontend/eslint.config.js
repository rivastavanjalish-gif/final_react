import tseslint from "typescript-eslint";
export default tseslint.config(
  { ignores: ["node_modules/**", "dist/**", "test-results/**"] },
  ...tseslint.configs.recommended,
  { files:["src/**/*.{ts,tsx}"],rules:{"no-restricted-imports":["error",{patterns:["backend/*","**/backend/**","@prisma/*","next","next/*","next-auth","next-auth/*"]}]} },
  { files:["src/shared/**/*.{ts,tsx}"],rules:{"no-restricted-imports":["error",{patterns:["@/features/*","@/app/*","backend/*","**/backend/**","@prisma/*","next","next/*"]}]} }
);
