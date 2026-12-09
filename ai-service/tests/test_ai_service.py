from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_recommend_valid_soil():
    res = client.post("/recommend", json={
        "nitrogen": 85, "phosphorus": 45, "potassium": 42,
        "ph": 6.4, "rainfall": 220, "temperature": 26, "humidity": 80
    })
    assert res.status_code == 200
    body = res.json()
    assert body["candidates"][0]["crop"] == "RICE"
    assert "disclaimer" in body


def test_disease_rejects_bad_file():
    res = client.post("/disease/analyze", json={"cropType": "TOMATO", "imageFilename": "script.sh"})
    assert res.status_code == 400
