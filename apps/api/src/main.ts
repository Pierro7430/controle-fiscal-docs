import Fastify from "fastify";
import envPlugin from "@fastify/env";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import type { Health } from "@cfd/contracts";

const schema = {
  type: "object",
  required: ["PORT", "HOST", "LOG_LEVEL"],
  properties: {
    PORT: { type: "number", default: 3000 },
    HOST: { type: "string", default: "0.0.0.0" },
    LOG_LEVEL: { type: "string", default: "info" }
  }
} as const;

type Env = {
  PORT: number;
  HOST: string;
  LOG_LEVEL: string;
};

const app = Fastify({
  logger: true
});

await app.register(envPlugin, {
  schema,
  dotenv: true
});

await app.register(helmet);
await app.register(cors, { origin: true });
await app.register(sensible);

app.get("/health", async () => {
  const body: Health = { ok: true };
  return body;
});

const env = app.getEnvs<Env>();

await app.listen({ port: env.PORT, host: env.HOST });
