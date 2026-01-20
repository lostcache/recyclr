# Specification: Core E-Waste Flow

## Goal
Implement the fundamental user journey for Recyclr, specifically optimized for electronic waste (E-Waste). This includes capturing an image of an electronic item, classifying it (e.g., smartphone, laptop, battery), and finding the nearest specialized recycling center.

## Requirements
- **Image Capture/Upload:** A simple UI for users to upload or take a photo of an object.
- **Classification Engine:** Integration with a vision model to identify the item type, with high accuracy for common electronics.
- **Geolocation Service:** Detection of user location to search for nearby facilities.
- **Recycling Center Search:** A database or API search for centers that accept the classified item type.
- **Map Display:** Visual representation of results on a map with basic info (name, distance).

## Success Criteria
- User can successfully identify an electronic item from a photo.
- User is presented with at least one nearby recycling center for that item type.
- Application runs smoothly on mobile browsers.