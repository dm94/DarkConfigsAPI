import type { FastifyPluginAsync } from "fastify";

const routes: FastifyPluginAsync = async (server) => {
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
    async (_request, reply) => {
      return reply.code(200).send({ status: "ok" });
    },
  );
};

export default routes;
