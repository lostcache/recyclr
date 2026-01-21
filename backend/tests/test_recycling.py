import pytest
from app.services.recycling import RecyclingService

def test_search_centers():
    service = RecyclingService()
    
    # Test searching for electronics centers near a location
    lat, lon = 37.7749, -122.4194 # San Francisco
    item_type = "smartphone"
    
    results = service.search_centers(lat, lon, item_type)
    
    assert len(results) > 0
    assert results[0]["name"] is not None
    assert results[0]["address"] is not None
    assert "electronics" in results[0]["accepted_items"]
    assert "distance" in results[0]

def test_search_centers_no_results():
    service = RecyclingService()
    # Test with an item type that has no centers in our mock DB
    results = service.search_centers(0, 0, "unknown_item")
    assert len(results) == 0
