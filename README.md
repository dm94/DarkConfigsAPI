# DarkConfigs API
API for https://github.com/dm94/DarkConfigs
## Installation

With bun

```bash
  bun install
  bun run dev
```

## Swagger UI
Only enabled for the development environment

http://localhost:8080/doc

## Docker / Coolify

The Dockerfile uses `oven/bun:1-alpine` and listens on `0.0.0.0`. The port comes from `PORT` (default `3000`). Set the port `3000` in Coolify and use `/health` as the health check path.

Environment variables to set in Coolify:

| Variable | Required | Description |
| --- | --- | --- |
| `JWT_SECRET` | yes | Secret to sign JWT tokens |
| `DISCORD_CLIENT_ID` | yes | Discord OAuth client ID |
| `DISCORD_CLIENT_SECRET` | yes | Discord OAuth client secret |
| `DISCORD_REDIRECT_URL` | yes | Discord OAuth redirect URL |
| `MONGODB_CONNECTION` | no | MongoDB connection string |
| `LOG_LEVEL` | no | Log level (default `info`) |
| `PORT` | no | Server port (default `3000`) |
| `API_HOST` | no | Listen address (default `0.0.0.0`) |

`NODE_ENV=production` is set in the image.

