import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { createDependencies } from "./dependencies.js";

const config = loadConfig();
const dependencies = createDependencies(config);
const server = createApp(dependencies).listen(
  config.API_PORT,
  "0.0.0.0",
  () => {
    console.log(
      JSON.stringify({
        service: "api",
        event: "listening",
        port: config.API_PORT,
      }),
    );
  },
);

async function shutdown() {
  server.close();
  await dependencies.close();
}
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
