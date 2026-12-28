// How fast is the open ai on this machine, with which settings? Reading a question is what takes most of the time.
import { execSync, spawnSync } from "node:child_process";
const [, , , arm] = process.argv, ai = `${process.env.RUNNER_TEMP}/ai`, sh = (c, ms = 1_500_000) => { const t = Date.now(), r = spawnSync("bash", ["-c", c], { cwd: ai, encoding: "utf8", timeout: ms, maxBuffer: 1e9 }); console.log(`$ ${c.slice(0, 260)}   (${Math.round((Date.now() - t) / 1000)} s)\n${(r.stdout + (r.status ? r.stderr.slice(-1500) : "")).trim()}\n`); return r; };
sh("pkill llama-server; sleep 3; lscpu | grep -E 'Model name|^CPU\\(s\\)|Flags' | cut -c1-900; free -g | sed -n 2p; grep -E 'system_info|repack|REPACK|buffer size' server.log | cut -c1-400 | head -20");
let bench = execSync("find env -name llama-bench -type f | head -1", { cwd: ai, encoding: "utf8" }).trim();
const go = (extra, what = bench) => sh(`${what} -m ai.gguf -p 1500 -n 24 -r 1 -o md ${extra} 2>/dev/null | tail -n +3`);
if (arm === "release") { go("-ub 1024 -t 4"); go("-ub 1024 -t 4 -fa 1"); go("-ub 512 -t 4"); go("-ub 2048 -b 2048 -p 2048 -t 4"); go("-ub 1024 -t 3"); go("-ub 1024 -t 4 -mmp 0"); go("-ub 1024 -t 4 -fa 1 -ctk q8_0 -ctv q8_0"); }
else {
  sh("git clone -q --depth 1 --branch b13731 https://github.com/ggml-org/llama.cpp src");
  sh(`cmake -S src -B own -DCMAKE_BUILD_TYPE=Release -DGGML_NATIVE=ON -DGGML_CPU_KLEIDIAI=${arm === "kleidi" ? "ON" : "OFF"} -DLLAMA_CURL=OFF -DLLAMA_BUILD_TESTS=OFF -DLLAMA_BUILD_SERVER=OFF 2>&1 | grep -iE 'arm|march|error|kleidi' | head; cmake --build own -j4 --target llama-bench 2>&1 | tail -2`);
  bench = "own/bin/llama-bench"; go("-ub 1024 -t 4"); go("-ub 1024 -t 4 -fa 1"); go("-ub 2048 -b 2048 -p 2048 -t 4"); go("-ub 1024 -t 4 -mmp 0");
}
