import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';

vi.mock('../services/api', () => ({
  api: {
    get: vi.fn().mockResolvedValue({ data: { data: { schemes: [], marketPrices: [], listings: [] } } }),
    post: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('AGRICORE Frontend', () => {
  it('renders landing login portal with all 8 role dashboards', () => {
    render(<App />);
    expect(screen.getAllByText(/AGRICORE/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Super Admin')).toBeInTheDocument();
    expect(screen.getByText('FPO Org Admin')).toBeInTheDocument();
    expect(screen.getByText('Farmer Portal')).toBeInTheDocument();
    expect(screen.getByText('Agronomist')).toBeInTheDocument();
    expect(screen.getByText('Inventory Mgr')).toBeInTheDocument();
    expect(screen.getByText('Equipment Mgr')).toBeInTheDocument();
    expect(screen.getByText('Buyer / Trader')).toBeInTheDocument();
    expect(screen.getByText('Field Worker')).toBeInTheDocument();
  });
});
