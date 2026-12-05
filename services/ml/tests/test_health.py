from fastapi.testclient import TestClient

from app.main import app


def test_health_endpoints() -> None:
    client = TestClient(app)
    for path in ("/health/live", "/health/ready"):
        response = client.get(path)
        assert response.status_code == 200
        assert response.json()["service"] == "ml"
        assert response.json()["status"] == "ok"


def test_unknown_route() -> None:
    assert TestClient(app).get("/unknown").status_code == 404
