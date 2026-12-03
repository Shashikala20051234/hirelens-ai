import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authApi, UNAUTHORIZED_EVENT } from '../lib/api';
import { clearSession, getStoredUser, getToken, setStoredUser, setToken } from '../lib/storage';
import type { AuthResponse, Role, UserSummary } from '../lib/types';

interface LoginInput {
  email: string;
  password: string;
}

interface CandidateRegisterInput {
  fullName: string;
  email: string;
  password: string;
  headline?: string;
  location?: string;
}

interface RecruiterRegisterInput {
  fullName: string;
  email: string;
  password: string;
  companyName: string;
  companyWebsite?: string;
  companyIndustry?: string;
  companyLocation?: string;
  jobTitle?: string;
}

interface AuthContextValue {
  user: UserSummary | null;
  initializing: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<UserSummary>;
  registerCandidate: (input: CandidateRegisterInput) => Promise<UserSummary>;
  registerRecruiter: (input: RecruiterRegisterInput) => Promise<UserSummary>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function roleHome(role: Role | undefined | null): string {
  switch (role) {
    case 'CANDIDATE':
      return '/candidate/dashboard';
    case 'RECRUITER':
      return '/recruiter/dashboard';
    case 'ADMIN':
      return '/admin/dashboard';
    default:
      return '/';
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSummary | null>(() => (getToken() ? getStoredUser<UserSummary>() : null));
  const [initializing, setInitializing] = useState<boolean>(() => Boolean(getToken()));

  const applySession = useCallback((response: AuthResponse) => {
    setToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const refresh = useCallback(async () => {
    if (!getToken()) {
      setUser(null);
      setInitializing(false);
      return;
    }
    try {
      const me = await authApi.me();
      setStoredUser(me);
      setUser(me);
    } catch {
      clearSession();
      setUser(null);
    } finally {
      setInitializing(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const handleUnauthorized = () => setUser(null);
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [refresh]);

  const login = useCallback(
    async (input: LoginInput) => {
      const response = await authApi.login(input);
      applySession(response);
      return response.user;
    },
    [applySession],
  );

  const registerCandidate = useCallback(
    async (input: CandidateRegisterInput) => {
      const response = await authApi.registerCandidate(input);
      applySession(response);
      return response.user;
    },
    [applySession],
  );

  const registerRecruiter = useCallback(
    async (input: RecruiterRegisterInput) => {
      const response = await authApi.registerRecruiter(input);
      applySession(response);
      return response.user;
    },
    [applySession],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      initializing,
      isAuthenticated: Boolean(user),
      login,
      registerCandidate,
      registerRecruiter,
      logout,
      refresh,
    }),
    [user, initializing, login, registerCandidate, registerRecruiter, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
