import { FastifyInstance } from "fastify";
import { FlagCreateSchema, FlagUpdateSchema } from "../types";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function routes(app: FastifyInstance) {
  app.get("/api/flags", async () => prisma.flag.findMany({ orderBy: { createdAt: "desc" } }));

  app.post("/api/flags", { preHandler: [app.auth] }, async (req, reply) => {
    const body = FlagCreateSchema.parse((req as any).body);
    const flag = await prisma.flag.create({ data: body });
    await prisma.audit.create({ data: { flagId: flag.id, action: "create", actor: (req as any).user?.email || "unknown", diff: body } });
    return flag;
  });

  app.patch("/api/flags/:id", { preHandler: [app.auth] }, async (req, reply) => {
    const id = (req.params as any).id;
    const body = FlagUpdateSchema.parse((req as any).body);
    const before = await prisma.flag.findUnique({ where: { id } });
    const flag = await prisma.flag.update({ where: { id }, data: body });
    await prisma.audit.create({ data: { flagId: id, action: "update", actor: (req as any).user?.email || "unknown", diff: { before, after: flag } } });
    return flag;
  });

  app.delete("/api/flags/:id", { preHandler: [app.auth] }, async (req) => {
    const id = (req.params as any).id;
    await prisma.audit.create({ data: { flagId: id, action: "delete", actor: (req as any).user?.email || "unknown", diff: {} } });
    return prisma.flag.delete({ where: { id } });
  });

  // SSE demo: simple heartbeat
  app.get("/api/flags/stream", async (req, reply) => {
    reply.raw.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
    const iv = setInterval(() => reply.raw.write(f"data: {{\"ts\": \"{new Date().toISOString()}\"}}\n\n"), 5000);
    req.raw.on("close", () => clearInterval(iv));
  });
}
