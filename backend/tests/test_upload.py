import pytest
from fastapi.testclient import TestClient
from app.main import app
import os

client = TestClient(app)

def test_upload_image():
    # Create a dummy image file
    file_path = "test_image.jpg"
    with open(file_path, "wb") as f:
        f.write(b"fake image data")

    try:
        with open(file_path, "rb") as f:
            response = client.post("/upload", files={"file": ("test_image.jpg", f, "image/jpeg")})
        
        assert response.status_code == 200
        data = response.json()
        assert "filename" in data
        assert data["filename"] == "test_image.jpg"
        assert "message" in data
        assert "classified" in data["message"]
        assert "classification" in data
        assert data["classification"]["label"] == "smartphone"
        assert data["classification"]["category"] == "electronics"
    finally:
        if os.path.exists(file_path):
            os.remove(file_path)

def test_upload_no_file():
    response = client.post("/upload")
    assert response.status_code == 422 # FastAPI validation error for missing field

def test_upload_invalid_type():
    response = client.post("/upload", files={"file": ("test.txt", b"not an image", "text/plain")})
    assert response.status_code == 400
    assert response.json()["detail"] == "File must be an image"
