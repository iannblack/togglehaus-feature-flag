import Fastify from "fastify";
import cors from "@fastify/cors";
import swagger from "./plugins/swagger.js";
import auth from "./plugins/auth.js";
import flags from "./routes/flags.js";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });
await app.register(swagger);
await app.register(auth);
await app.register(flags);

const PORT = Number(process.env.PORT || 4000);
app.listen({ port: PORT, host: "0.0.0.0" }).then(() => console.log(`API on :${PORT}`));
