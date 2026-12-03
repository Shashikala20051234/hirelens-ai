import { describe, expect, it } from 'vitest';
import { clearSession, getStoredUser, getToken, setStoredUser, setToken } from '../lib/storage';

describe('session storage', () => {
  it('stores and reads the JWT', () => {
    expect(getToken()).toBeNull();
    setToken('signed.jwt.token');
    expect(getToken()).toBe('signed.jwt.token');
    expect(localStorage.getItem('hirelens.token')).toBe('signed.jwt.token');
  });

  it('stores and reads the user summary as JSON', () => {
    const user = { id: 4, fullName: 'Ananya Rao', email: 'ananya@example.com', role: 'CANDIDATE' };
    setStoredUser(user);
    expect(getStoredUser<typeof user>()).toEqual(user);
  });

  it('returns null for corrupt user JSON instead of throwing', () => {
    localStorage.setItem('hirelens.user', '{not json');
    expect(getStoredUser()).toBeNull();
  });

  it('clears both keys on sign-out', () => {
    setToken('token');
    setStoredUser({ id: 1 });
    clearSession();
    expect(getToken()).toBeNull();
    expect(getStoredUser()).toBeNull();
  });
});
