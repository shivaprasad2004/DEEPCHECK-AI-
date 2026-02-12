import requests
import json

def test_instagram_fallback():
    url = "http://localhost:8000/metadata"
    # A public instagram reel
    payload = {"url": "https://www.instagram.com/reels/DF8mHjKzYlW/"}
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            print("Metadata received:")
            print(json.dumps(response.json(), indent=2))
        else:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"Test failed: {e}")

if __name__ == "__main__":
    test_instagram_fallback()
