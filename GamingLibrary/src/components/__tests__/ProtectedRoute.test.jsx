// src/components/__tests__/ProtectedRoute.test.jsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import ProtectedRoute from '../ProtectedRoute';
import { AuthProvider } from '../../context/AuthContext';

describe('ProtectedRoute', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('redirects to /login when user is not authenticated', () => {
    render(
      <MemoryRouter initialEntries={['/saved']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route element={<ProtectedRoute />}>
              <Route path="/saved" element={<div>Saved Games Page</div>} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('Saved Games Page')).not.toBeInTheDocument();
  });

  it('renders protected content when user is authenticated with a valid token', () => {
    // Seed valid mock session data
    const mockToken = 'header.payload.signature';
    const mockExpiry = Date.now() + 60000;
    sessionStorage.setItem('authToken', mockToken);
    sessionStorage.setItem('authUser', JSON.stringify({ name: 'Tester', email: 'test@example.com' }));
    sessionStorage.setItem('authExpiry', mockExpiry.toString());

    render(
      <MemoryRouter initialEntries={['/saved']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route element={<ProtectedRoute />}>
              <Route path="/saved" element={<div>Saved Games Page</div>} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Saved Games Page')).toBeInTheDocument();
    expect(screen.queryByText('Login Page')).not.toBeInTheDocument();
  });
});