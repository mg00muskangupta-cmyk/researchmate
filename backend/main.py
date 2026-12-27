import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("YDC_API_KEY")

url = "https://api.you.com/v1/research"

headers = {
    "X-API-Key": API_KEY,
    "Content-Type": "application/json"
}

data = {
    "input": "Explain how artificial intelligence is used in scientific research.",
    "research_effort": "lite"
}

response = requests.post(
    url,
    headers=headers,
    json=data,
    timeout=60
)

print("Status:", response.status_code)
print(response.text)