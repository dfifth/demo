// one task in a small shop of its own, done by the loop with an open ai on this machine
import { execFileSync, spawn } from "node:child_process"; import { mkdirSync, readFileSync, writeFileSync } from "node:fs"; import { dirname, join } from "node:path"; import { tape } from "./tape.mjs";
const rec = await tape(+(process.env.AI_PORT || 9400));
const [loop, arm, id] = process.argv.slice(2), shop = JSON.parse(readFileSync(new URL("shop.json", import.meta.url), "utf8")), at = join(process.env.RUNNER_TEMP, "shop"), git = (...a) => execFileSync("git", a, { cwd: at, encoding: "utf8" });
const put = files => { for (const [f, text] of Object.entries(files)) { mkdirSync(dirname(join(at, f)), { recursive: true }); writeFileSync(join(at, f), text); } };
put(shop.files); if (arm === "guide") put(shop.guide);
put({ ".github/loop/loop.json": JSON.stringify({ worker: "custom:open", checker: "custom:open", servers: { custom: `http://localhost:${rec.port}/v1` }, dollars: 1, label: "loop", checks: ["npm test"], ...(arm === "said" ? { said: shop.said } : {}) }) });
git("init", "-q", "-b", "main"); git("add", "-A"); git("-c", "user.name=a", "-c", "user.email=a@example.com", "commit", "-qm", "shop");
const began = Date.now(), c = spawn("node", [loop, "night", "--task", shop.tasks[id]], { cwd: at, stdio: "inherit", env: { PATH: process.env.PATH, HOME: process.env.HOME, CUSTOM_API_KEY: "none" } });
setTimeout(() => c.kill("SIGTERM"), (process.env.AI_PORT ? 1400 : 4800) * 1000).unref(); c.on("close", code => {
  rec.end();
  console.log(`TOOK ${Math.round((Date.now() - began) / 1000)}s, end ${code}`); git("add", "-A"); console.log(git("diff", "--cached").slice(0, 9000));
  const pack = execFileSync("tar", ["cz", "--exclude=.git", "--exclude=node_modules", "."], { cwd: at }).toString("base64"); console.log("PACK " + pack);
});
