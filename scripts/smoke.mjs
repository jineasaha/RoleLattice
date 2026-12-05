/* global fetch, AbortSignal, console, process */
const checks = [
  ["web to API and dependencies", "http://localhost:3000/api/health"],
  ["API liveness", "http://localhost:4000/health/live"],
  ["API readiness", "http://localhost:4000/health/ready"],
  ["ML liveness", "http://localhost:8000/health/live"],
  ["ML readiness", "http://localhost:8000/health/ready"],
];

let failed = false;
for (const [name, url] of checks) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    if (body.status !== "ok") throw new Error(`status ${body.status}`);
    console.log(`PASS ${name}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

if (failed) process.exitCode = 1;
