import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock CenterMap
vi.mock('./components/CenterMap', () => ({
  default: () => <div data-testid="mock-map">Mock Map</div>,
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  it('renders the landing page', () => {
    render(<App />);
    expect(screen.getByText('Recyclr')).toBeInTheDocument();
    expect(screen.getByText(/Recycling/)).toBeInTheDocument();
    expect(screen.getByText('Electronics')).toBeInTheDocument();
    expect(screen.getByText('Upload or Take Photo')).toBeInTheDocument();
  });

  it('handles file upload and shows results', async () => {
    const mockClassification = {
      classification: {
        label: 'smartphone',
        confidence: 0.95,
        category: 'electronics'
      }
    };
    const mockCenters = [
      { id: 1, name: 'Center 1', lat: 37.7, lon: -122.4, address: 'Address 1', distance: 1.2 }
    ];

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockClassification,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCenters,
      });

    render(<App />);
    
    const file = new File(['hello'], 'hello.png', { type: 'image/png' });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    
    fireEvent.change(input, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText('smartphone')).toBeInTheDocument();
      expect(screen.getByText('Center 1')).toBeInTheDocument();
      expect(screen.getByTestId('mock-map')).toBeInTheDocument();
    });
  });
});