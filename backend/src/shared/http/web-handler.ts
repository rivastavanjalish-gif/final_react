import { requestContext } from "./request-context";
import type { RequestHandler } from "express";
import { Readable } from "node:stream";
import { getEnv } from "../env";

export function webHandler<P extends Record<string,string>>(handle: (request: Request, context: { params: Promise<P> }) => Promise<Response> | Response): RequestHandler {
  return async (req, res) => {
    const headers = new Headers();
    for (let index = 0; index < req.rawHeaders.length; index += 2) {
      headers.append(req.rawHeaders[index], req.rawHeaders[index + 1]);
    }
    const url = new URL(getEnv().APP_URL);
    const incoming = new URL(req.originalUrl, url);
    url.pathname = incoming.pathname;
    url.search = incoming.search;
    const body = ["GET", "HEAD"].includes(req.method) ? undefined : Readable.toWeb(req);
    const request = new Request(url, {
      method: req.method, headers, body, duplex: "half"
    } as RequestInit);
    const result = await requestContext.run(request, () => handle(request,{params:Promise.resolve(req.params as P)}));
    result.headers.forEach((value, key) => { if (key !== "set-cookie") res.setHeader(key, value); });
    const cookies = result.headers.getSetCookie();
    if (cookies.length) res.setHeader("Set-Cookie", cookies);
    res.status(result.status).send(Buffer.from(await result.arrayBuffer()));
  };
}
