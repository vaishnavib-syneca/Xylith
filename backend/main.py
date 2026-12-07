from fastapi import FastAPI
app=FastAPI(title="Xylith API")
@app.get("/health")
async def health_check():
    return {"status": "ok"}
#@app.get("/health") registers a route for HTTP GET requests to /health.