import pino from "pino";

const logger = pino({ level: process.env.LOG_LEVEL ?? "info" });

logger.info({ service: "worker" }, "started");

setInterval(() => {
  logger.info({ service: "worker" }, "heartbeat");
}, 10_000);
