import requests
import json

url = "http://127.0.0.1:8000/analyze"
data = {
    "source": "https://www.youtube.com/watch?v=G5aElqN9FRY",
    "type": "url"
}

try:
    response = requests.post(url, json=data, timeout=120)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
