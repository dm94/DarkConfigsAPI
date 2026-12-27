import type { FastifyPluginCallback } from "fastify";

const routes: FastifyPluginCallback = (server) => {
  server.get(
    "/",
    {
      schema: {
        description: "Health check",
        summary: "health",
        operationId: "health",
        tags: ["health"],
        response: {
          200: {
            type: "object",
            required: ["status"],
            properties: { status: { type: "string" } },
          },
        },
      },
    },
    (_request, reply) => {
      return reply.code(200).send({ status: "ok" });
    },
  );
};

export default routes;
