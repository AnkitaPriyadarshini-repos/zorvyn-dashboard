import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders dashboard heading', () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: "Zorvyn Ledger" });
  expect(heading).toBeInTheDocument();
});
