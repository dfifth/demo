// stands between the loop and the ai and writes down every question and answer. so what an ai wrote can be played again in seconds, with a newer loop
import { createServer, request } from "node:http"; import { brotliCompressSync, constants } from "node:zlib";
export async function tape(port) {
  const all = []; const server = createServer((q, r) => { const parts = []; q.on("data", d => parts.push(d)).on("end", () => {
    const body = Buffer.concat(parts), one = { ask: body.toString(), says: "", t: Date.now() }; if (q.method === "POST") all.push(one);
    const up = request({ port, host: "127.0.0.1", path: q.url, method: q.method, headers: { ...q.headers, host: `127.0.0.1:${port}` } }, a => { one.type = a.headers["content-type"]; one.code = a.statusCode; r.writeHead(a.statusCode, a.headers); a.on("data", d => { one.says += d.toString("latin1"); r.write(d); }).on("end", () => { one.t = Date.now() - one.t; r.end(); }).on("error", () => r.destroy()); });
    up.on("error", () => r.destroy()); r.on("close", () => { if (!r.writableEnded) up.destroy(); }); up.end(body); }); });
  server.requestTimeout = 0; server.timeout = 0; await new Promise(ok => server.listen(0, "127.0.0.1", ok));
  return { port: server.address().port, end() { server.close(); server.closeAllConnections?.(); const raw = Buffer.from(JSON.stringify(all.map(a => ({ ...a, says: Buffer.from(a.says, "latin1").toString() })))); console.log("TAPE " + brotliCompressSync(raw, { params: { [constants.BROTLI_PARAM_LGWIN]: 24, [constants.BROTLI_PARAM_QUALITY]: 9 } }).toString("base64")); } };
}
