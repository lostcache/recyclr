import { render, screen } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App', () => {
  it('renders the landing page', () => {
    render(<App />);
    expect(screen.getByText('Recyclr')).toBeInTheDocument();
    expect(screen.getByText('Identify recyclables instantly.')).toBeInTheDocument();
    expect(screen.getByText('Get Started')).toBeInTheDocument();
  });
});
