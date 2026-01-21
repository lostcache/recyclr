import { render, screen } from '@testing-library/react';
import CenterMap from './CenterMap';
import { describe, it, expect, vi } from 'vitest';

// Mock react-leaflet
vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: any) => <div data-testid="map-container">{children}</div>,
  TileLayer: () => <div data-testid="tile-layer" />,
  Marker: ({ position, children }: any) => (
    <div data-testid="marker" data-position={JSON.stringify(position)}>
      {children}
    </div>
  ),
  Popup: ({ children }: any) => <div data-testid="popup">{children}</div>,
}));

describe('CenterMap', () => {
  const mockCenters = [
    { id: 1, name: 'Center 1', lat: 37.7, lon: -122.4, address: 'Address 1' },
    { id: 2, name: 'Center 2', lat: 37.8, lon: -122.3, address: 'Address 2' },
  ];

  it('renders the map container and markers', () => {
    render(<CenterMap centers={mockCenters} userLocation={[37.75, -122.35]} />);
    
    expect(screen.getByTestId('map-container')).toBeInTheDocument();
    const markers = screen.getAllByTestId('marker');
    expect(markers).toHaveLength(2);
    expect(screen.getByText('Center 1')).toBeInTheDocument();
    expect(screen.getByText('Center 2')).toBeInTheDocument();
  });

  it('renders a message when no centers are provided', () => {
    render(<CenterMap centers={[]} userLocation={[37.75, -122.35]} />);
    expect(screen.getByText('No recycling centers found nearby.')).toBeInTheDocument();
  });
});
