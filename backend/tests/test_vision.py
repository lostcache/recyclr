import pytest
from app.services.vision import VisionService
from unittest.mock import MagicMock

def test_classify_image():
    # Mocking the actual model call
    service = VisionService()
    service.model = MagicMock()
    service.model.predict.return_value = [{"label": "smartphone", "confidence": 0.95}]
    
    result = service.classify("test_path.jpg")
    
    assert result["label"] == "smartphone"
    assert result["confidence"] == 0.95
    assert result["category"] == "electronics"

def test_classify_e_waste_categories():
    service = VisionService()
    
    # Test mapping
    assert service.get_category("smartphone") == "electronics"
    assert service.get_category("laptop") == "electronics"
    assert service.get_category("battery") == "electronics"
    assert service.get_category("apple") == "other"
