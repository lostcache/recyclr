import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with Webpack/Vite
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface Center {
  id: number;
  name: string;
  lat: number;
  lon: number;
  address: string;
}

interface CenterMapProps {
  centers: Center[];
  userLocation: [number, number];
}

export default function CenterMap({ centers, userLocation }: CenterMapProps) {
  if (centers.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-gray-200 text-gray-600 rounded-lg shadow-inner">
        No recycling centers found nearby.
      </div>
    );
  }

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg border-2 border-green-500">
      <MapContainer 
        center={userLocation} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {centers.map((center) => (
          <Marker key={center.id} position={[center.lat, center.lon]}>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-sm">{center.name}</h3>
                <p className="text-xs">{center.address}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}