// src/Pages/__tests__/LoginPage.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import LoginPage from '../LoginPage';
import { AuthProvider } from '../../context/AuthContext';
import '../AuthPages.css';

describe('LoginPage', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.stubGlobal('window', { ...window, alert: vi.fn() });
  });

  it('renders login form elements successfully', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Log In to Gaming Library/i })).toBeInTheDocument();
    // Use placeholder text instead of label text
    expect(screen.getByPlaceholderText(/Enter your email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter your password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Log In/i })).toBeInTheDocument();
  });

  it('displays validation error when submitting empty fields', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));
    expect(screen.getByText(/Please fill in all required fields/i)).toBeInTheDocument();
  });

  it('displays error when password is too short', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>
    );

    // Use placeholder text here as well
    fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), { target: { value: 'user@test.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Enter your password/i), { target: { value: '123' } });

    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));
    expect(screen.getByText(/Invalid email or password/i)).toBeInTheDocument();
  });
});