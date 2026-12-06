import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { createDependencies } from "./dependencies.js";
import { AuthRepository } from "./auth/repository.js";
import { createAuthMailer } from "./auth/mailer.js";
import { createAuthRouter } from "./auth/routes.js";

const config = loadConfig();
const dependencies = createDependencies(config);
const authRouter = createAuthRouter({
  repository: new AuthRepository(dependencies.pool),
  mailer: createAuthMailer(config),
  redis: dependencies.redis,
  origin: config.WEB_ORIGIN,
  production: config.NODE_ENV === "production",
});
const server = createApp(dependencies, authRouter).listen(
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
