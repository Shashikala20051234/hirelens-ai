import axios, { AxiosError } from 'axios';
import { describe, expect, it } from 'vitest';
import { getErrorMessage, getFieldErrors, UNAUTHORIZED_EVENT } from '../lib/api';

function axiosErrorWithResponse(data: unknown, status = 400): AxiosError {
  return new axios.AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    data,
    status,
    statusText: '',
    headers: {},
    config: { headers: {} } as never,
  });
}

describe('getErrorMessage', () => {
  it('prefers the server message for object error bodies', () => {
    const error = axiosErrorWithResponse({ message: 'Email is already registered.' }, 409);
    expect(getErrorMessage(error)).toBe('Email is already registered.');
  });

  it('accepts short plain-text bodies', () => {
    expect(getErrorMessage(axiosErrorWithResponse('Forbidden', 403))).toBe('Forbidden');
  });

  it('explains network failures when no response exists', () => {
    const networkError = new axios.AxiosError('Network Error', 'ERR_NETWORK');
    expect(getErrorMessage(networkError)).toContain('Cannot reach the HireLens API');
  });

  it('falls back to plain Error messages and then the default', () => {
    expect(getErrorMessage(new Error('Boom'))).toBe('Boom');
    expect(getErrorMessage(undefined)).toBe('Something went wrong. Please try again.');
    expect(getErrorMessage(null, 'Custom fallback')).toBe('Custom fallback');
  });

  it('ignores long HTML error pages', () => {
    const error = axiosErrorWithResponse('<html>'.repeat(100), 500);
    expect(getErrorMessage(error)).not.toContain('<html>');
  });
});

describe('getFieldErrors', () => {
  it('returns validation field errors when present', () => {
    const error = axiosErrorWithResponse({
      message: 'Validation failed',
      fieldErrors: { email: 'Enter a valid email address.', password: 'Password is required.' },
    });
    expect(getFieldErrors(error)).toEqual({
      email: 'Enter a valid email address.',
      password: 'Password is required.',
    });
  });

  it('returns an empty object for other errors', () => {
    expect(getFieldErrors(axiosErrorWithResponse({ message: 'Nope' }))).toEqual({});
    expect(getFieldErrors(new Error('plain'))).toEqual({});
    expect(getFieldErrors(undefined)).toEqual({});
  });
});

describe('unauthenticated event name', () => {
  it('stays stable for listeners', () => {
    expect(UNAUTHORIZED_EVENT).toBe('hirelens:unauthorized');
  });
});
