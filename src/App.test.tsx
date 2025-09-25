import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders car rental homepage', () => {
  render(<App />);
  const headingElement = screen.getByText(/Find Your Perfect Rental Car/i);
  expect(headingElement).toBeInTheDocument();
});
