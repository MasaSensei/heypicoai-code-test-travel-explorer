from fastapi import FastAPI, Query
import requests
from llm import parse_user_prompt
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

OSM_URL = "https://nominatim.openstreetmap.org/search"

@app.get("/search_places")
def search_places(prompt: str = Query(..., description="User prompt e.g. Find cafes in Singapore")):
    query = parse_user_prompt(prompt)
    
    params = {
        "q": query,
        "format": "json",
        "limit": 5
    }
    response = requests.get(OSM_URL, params=params, headers={"User-Agent": "HeyPicoCodeTest/1.0"})
    data = response.json()

    results = []
    for place in data:
        results.append({
            "name": place.get("display_name"),
            "lat": place.get("lat"),
            "lon": place.get("lon"),
            "osm_link": f"https://www.openstreetmap.org/?mlat={place.get('lat')}&mlon={place.get('lon')}&zoom=16"
        })
    return {"places": results}