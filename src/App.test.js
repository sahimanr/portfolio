import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders portfolio sections and brand name', () => {
  render(<App />);
  const header = screen.getByRole('banner');
  expect(within(header).getByText(/Sahiman codes/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Code meets data clarity/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Tools & technologies/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Selected work/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Let's connect/i })).toBeInTheDocument();
});

test('renders all portfolio skills', () => {
  render(<App />);
  const skillsSection = document.getElementById('skills');
  expect(within(skillsSection).getByText('React')).toBeInTheDocument();
  expect(within(skillsSection).getByText('SQL')).toBeInTheDocument();
  expect(within(skillsSection).getByText('Pandas')).toBeInTheDocument();
});

test('renders direct contact links without a form', () => {
  render(<App />);
  const contactSection = document.getElementById('contact');
  expect(within(contactSection).getByRole('link', { name: /Email/i })).toBeInTheDocument();
  expect(within(contactSection).getByRole('link', { name: /GitHub/i })).toBeInTheDocument();
  expect(within(contactSection).getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument();
  expect(contactSection.querySelector('form')).toBeNull();
});

test('toggles between dark and light mode from navbar', () => {
  render(<App />);
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  const toggleBtn = screen.getByRole('button', { name: /Switch to light mode/i });
  fireEvent.click(toggleBtn);
  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  fireEvent.click(screen.getByRole('button', { name: /Switch to dark mode/i }));
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
});
