// one past repair of a real project (click, BSD-3-Clause, only read), done by the loop with an open ai on this machine. nothing is sent there
import { execFileSync, spawn } from "node:child_process"; import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path";
const [loop, arm, id] = process.argv.slice(2), here = f => readFileSync(new URL(f, import.meta.url), "utf8"), { commit, task } = JSON.parse(here("jobs.json"))[id], T = process.env.RUNNER_TEMP, at = join(T, "click"), sh = (c, a, cwd = at) => execFileSync(c, a, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], maxBuffer: 1e9 });
sh("git", ["clone", "-q", "https://github.com/pallets/click", at], T); sh("git", ["checkout", "-q", "-B", "main", `${commit}~1`]); sh("git", ["remote", "remove", "origin"]);
sh("python3", ["-m", "venv", join(T, "py")], T); sh(join(T, "py/bin/pip"), ["install", "-q", "pytest>=8.4,<9", "-e", at], T);
const said = existsSync(new URL("said.json", import.meta.url)) ? JSON.parse(here("said.json")) : [];
if (arm === "guide") writeFileSync(join(at, "AGENTS.md"), here("guide.md"));
mkdirSync(join(at, ".github/loop"), { recursive: true }); writeFileSync(join(at, ".github/loop/loop.json"), JSON.stringify({ worker: "custom:open", checker: "custom:open", servers: { custom: "http://localhost:9400/v1" }, dollars: 1, label: "loop", checks: [`python -m pytest -q -x${id === "pager" ? "" : ' -k "not pager"'}`], ...(arm === "said" ? { said } : {}) }));
sh("git", ["add", "-A"]); sh("git", ["-c", "user.name=a", "-c", "user.email=a@example.com", "commit", "-qm", "setup"]);
const env = { PATH: `${join(T, "py/bin")}:${process.env.PATH}`, HOME: process.env.HOME, CUSTOM_API_KEY: "none", PYTHONDONTWRITEBYTECODE: "1" }; try { console.log(execFileSync("python", ["-m", "pytest", "-q", "-x", "-k", "not pager"], { cwd: at, env, encoding: "utf8" }).trim().split("\n").at(-1)); } catch (e) { console.log("RED BEFORE", String(e.stdout).slice(-900)); process.exit(1); }
const began = Date.now(), c = spawn("node", [loop, "night", "--task", task], { cwd: at, stdio: "inherit", env });
c.on("close", code => { console.log(`TOOK ${Math.round((Date.now() - began) / 1000)}s, end ${code}`); sh("git", ["add", "-A"]); console.log("DIFF " + Buffer.from(sh("git", ["diff", "--cached", "--binary"])).toString("base64")); });
