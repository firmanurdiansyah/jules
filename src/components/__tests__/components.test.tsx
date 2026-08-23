import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Typography } from '../ui/Typography';
import { Accordion } from '../ui/Accordion';

describe('Atomic UI Components', () => {
  it('renders Button component with label and handles clicks', () => {
    let clicked = false;
    render(<Button onClick={() => { clicked = true; }}>Click Me</Button>);

    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(clicked).toBe(true);
  });

  it('renders Badge component with correct variant', () => {
    render(<Badge variant="neon">Active Status</Badge>);
    expect(screen.getByText(/active status/i)).toBeInTheDocument();
  });

  it('renders Typography h1', () => {
    render(<Typography variant="h1">Header 1</Typography>);
    expect(screen.getByText(/header 1/i)).toBeInTheDocument();
  });

  it('renders Accordion and expands content on click', () => {
    render(
      <Accordion
        items={[
          { id: '1', title: 'Accordion Title 1', content: 'Accordion Content 1' },
        ]}
      />
    );

    expect(screen.getByText(/accordion title 1/i)).toBeInTheDocument();
    expect(screen.queryByText(/accordion content 1/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByText(/accordion title 1/i));
    expect(screen.getByText(/accordion content 1/i)).toBeInTheDocument();
  });
});
