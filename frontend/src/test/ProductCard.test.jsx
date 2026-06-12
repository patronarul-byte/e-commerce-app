import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const product = {
  id: 1,
  name: 'Test Headphones',
  price: 99.99,
  stock: 5,
  imageUrl: 'https://example.com/img.jpg',
};

describe('ProductCard', () => {
  it('renders product name and formatted price', () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} onAdd={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText('Test Headphones')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByText('5 in stock')).toBeInTheDocument();
  });

  it('disables add-to-cart when out of stock', () => {
    render(
      <MemoryRouter>
        <ProductCard product={{ ...product, stock: 0 }} onAdd={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText('Out of stock')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add to cart/i })).toBeDisabled();
  });
});
