from fastapi import FastAPI

app = FastAPI(title="My System")

@app.get("/")
def init() -> dict[str, str]:
    return {"init": "Hello World."}

@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}