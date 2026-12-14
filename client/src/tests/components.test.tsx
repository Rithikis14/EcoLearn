import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { PointsProvider } from '../context/PointsContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/ui/Badge';

describe('EcoLearn UI Components', () => {
  it('renders Badge with expected text', () => {
    render(<Badge tone="emerald">Sustainability</Badge>);
    expect(screen.getByText('Sustainability')).toBeInTheDocument();
  });

  it('renders Navbar with navigation links', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <PointsProvider>
            <Navbar />
          </PointsProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('EcoLearn')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Courses' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Games' })).toBeInTheDocument();
  });
});
