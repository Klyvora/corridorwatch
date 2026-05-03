import Fastify from "fastify";
import cors from "@fastify/cors";
import { apiRoutes } from "./routes/api.js";

const PORT = parseInt(process.env.PORT ?? "3001", 10);
const HOST = process.env.HOST ?? "0.0.0.0";

const server = Fastify({ logger: true });

await server.register(cors, {
  origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
  methods: ["GET"],
});

await server.register(apiRoutes, { prefix: "/api/v1" });

server.get("/health", async () => ({
  status: "ok",
  service: "corridorwatch-api",
}));

try {
  await server.listen({ host: HOST, port: PORT });
  console.log(`\n  CorridorWatch API running at http://${HOST}:${PORT}\n`);
} catch (err) {
  server.log.error(err);
  process.exit(1);
}