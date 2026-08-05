# Knee Web

This repository includes a dependency-free Node development server and an Alloy Docker Compose environment.

## Development

Start the application with Docker Compose:

```sh
docker compose -f docker-compose.alloy.yaml up -d
```

The frontend listens on `http://localhost:3000`. Alloy exposes it through its preview proxy at `http://localhost:8080`.
