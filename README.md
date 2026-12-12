# express-01-hello

A simple Express 5 + PostgreSQL project using Docker Compose, multi-arch GitHub Actions CI, Docker layer caching and Trivy vulnerability scanning.

## Project structure

```
express-01-hello/
├── src/index.js                # Express server
├── scripts/failure-test.sh     # Script to test CI failure behaviour
├── .github/workflows/ci.yml    # CI pipeline: build, Trivy scan, test
├── Dockerfile                  # Multi-stage Node 22 build
├── compose.yaml                # App + Postgres stack
├── .env.example                # Sample environment variables
├── .dockerignore
├── .gitignore
└── README.md

```
---

## Prerequisites
- Docker + Docker Compose (or Docker Desktop)
- Git

## Local development

1. Copy environment file
```bash
cp .env.example .env
```
- `.env` is git-ignored; adjust values locally as needed.

2. Start the stack
```bash
docker compose up --build
```

Detached mode (background):
```bash
docker compose up --build -d
```
- App: [http://localhost:3001](http://localhost:3001)
- Postgres: `localhost:5432`

3. Test the application
```bash
curl http://localhost:3001
```
4. Test database connection
```bash
curl http://localhost:3001/db-test
```
Connect directly to Postgres:
```bash
docker compose exec db psql -U express-01-hello -d express-01-hello
```
Type `\q` to exit psql.

5. Stop the stack
```bash
docker compose down
```
To remove the database volume (wipes data):
```bash
docker compose down -v
```


## How to test `failure-test.sh` locally
First confirm it is executable:
```bash
chmod +x scripts/failure-test.sh

./scripts/failure-test.sh
```
- To force a failure for CI testing: edit `scripts/failure-test.sh` and set `FAIL=1`.
- Run `echo $?` after executing to see exit code (`0` = success, `1` = failure).
- Remember to set it back to `FAIL=0` before committing.


## CI pipeline

GitHub Actions runs on push / pull request to `main`:

- Checkout source
- Setup Docker Buildx
- Build multi-arch images (`amd64`, `arm64`)
- Cache Docker layers for speed
- Trivy scan for CRITICAL / HIGH vulnerabilities
- Run `scripts/failure-test.sh`

## Notes

- Container internal port: `3000`
- Host mapped port: `3001` (avoids port collision)
- `restart: unless-stopped`: containers restart automatically on crash or host reboot unless manually stopped.
- `depends_on` only controls startup order, it does **not** wait until Postgres is ready to accept connections.


## Troubleshooting

- If the app cannot connect to DB: verify `.env` DATABASE_URL matches Postgres credentials in `compose.yaml`.
- If CI fails: check Trivy findings or `failure-test.sh`.