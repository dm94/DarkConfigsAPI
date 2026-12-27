import server from "./server.js";

process.on("unhandledRejection", (err) => {
  console.error(err);
  process.exit(1);
});

let port = Number(process.env.PORT || server.config.API_PORT || 3000);
if (Number.isNaN(port)) {
  port = 3000;
}
const host = server.config.API_HOST ?? "0.0.0.0";
await server.listen({ host, port });

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () =>
    server.close().then((err) => {
      console.log(`close application on ${signal}`);
      process.exit(err ? 1 : 0);
    }),
  );
}
