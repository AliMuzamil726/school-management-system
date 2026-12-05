"""API tests for School Management System.

Run from the backend folder:
    pip install -r requirements-dev.txt
    python -m pytest tests -q

A temporary SQLite database is used (via APP_DB_PATH) so the real seed
database (backend/app.db) is never touched.
"""

import os
import sys
import tempfile

# Must be set before importing main so the test DB / secret are used.
os.environ["APP_DB_PATH"] = os.path.join(tempfile.mkdtemp(prefix="test-db-"), "test.db")
os.environ["JWT_SECRET"] = "test-secret-for-pytest-only-0123456789"

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

import pytest
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)
MAIN = "students"
CREATE_PAYLOAD = {"name": "Test Student Zebra", "roll_no": "9999", "class_name": "Class 10", "section": "A", "gender": "Male", "guardian": "Test Guardian", "phone": "0300-9999999", "address": "Multan", "admission_date": "2026-01-01", "status": "Active"}


@pytest.fixture(scope="module")
def headers():
    res = client.post("/api/auth/login", json={"username": "admin", "password": "admin123"})
    assert res.status_code == 200
    return {"Authorization": f"Bearer {res.json()['access_token']}"}


def test_health_is_public():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_login_ok_and_me(headers):
    res = client.get("/api/auth/me", headers=headers)
    assert res.status_code == 200
    assert res.json()["username"] == "admin"


def test_login_wrong_password():
    res = client.post("/api/auth/login", json={"username": "admin", "password": "wrong"})
    assert res.status_code == 401


def test_protected_routes_require_token():
    assert client.get("/api/dashboard").status_code == 401
    assert client.get(f"/api/{MAIN}").status_code == 401
    assert client.get(f"/api/{MAIN}/export.csv").status_code == 401


def test_invalid_token_rejected():
    res = client.get("/api/dashboard", headers={"Authorization": "Bearer not-a-token"})
    assert res.status_code == 401


def test_protected_route_with_token(headers):
    assert client.get("/api/dashboard", headers=headers).status_code == 200
    res = client.get(f"/api/{MAIN}", headers=headers)
    assert res.status_code == 200
    body = res.json()
    assert set(body) == {"items", "total", "page", "page_size"}
    assert body["total"] >= 1


def test_create_and_search_main_record(headers):
    res = client.post(f"/api/{MAIN}", headers=headers, json=CREATE_PAYLOAD)
    assert res.status_code == 201, res.text
    assert res.json()["name"] == CREATE_PAYLOAD["name"]

    res = client.get(f"/api/{MAIN}", headers=headers, params={"search": "Zebra"})
    assert res.status_code == 200
    names = [item["name"] for item in res.json()["items"]]
    assert CREATE_PAYLOAD["name"] in names


def test_pagination(headers):
    page1 = client.get(f"/api/{MAIN}", headers=headers,
                       params={"page": 1, "page_size": 2}).json()
    page2 = client.get(f"/api/{MAIN}", headers=headers,
                       params={"page": 2, "page_size": 2}).json()
    assert len(page1["items"]) == 2
    assert page1["total"] >= 3
    assert page1["page"] == 1 and page2["page"] == 2
    assert page1["items"][0]["id"] != page2["items"][0]["id"]


def test_sort_by_name_ascending(headers):
    res = client.get(f"/api/{MAIN}", headers=headers,
                     params={"page_size": 100, "sort_by": "name", "sort_dir": "asc"})
    names = [item["name"] for item in res.json()["items"]]
    assert names == sorted(names)


def test_validation_missing_name(headers):
    res = client.post(f"/api/{MAIN}", headers=headers, json={"name": ""})
    assert res.status_code == 422


def test_validation_invalid_values(headers):
    res = client.post("/api/fees", headers=headers, json={
        "student_id": 1, "month": "December 2026", "amount": -500, "paid_amount": 0,
    })
    assert res.status_code == 422


def test_duplicate_rejected_with_409(headers):
    # Same unique value (roll number) as the record created above.
    res = client.post(f"/api/{MAIN}", headers=headers, json=CREATE_PAYLOAD)
    assert res.status_code == 409


def test_unknown_foreign_key_rejected(headers):
    res = client.post("/api/fees", headers=headers, json={
        "student_id": 99999, "month": "December 2026", "amount": 1000, "paid_amount": 0,
    })
    assert res.status_code == 400


def test_csv_export(headers):
    res = client.get(f"/api/{MAIN}/export.csv", headers=headers)
    assert res.status_code == 200
    assert "text/csv" in res.headers["content-type"]
    lines = res.text.strip().splitlines()
    assert lines[0].startswith("id,name")
    assert any(CREATE_PAYLOAD["name"] in line for line in lines[1:])
