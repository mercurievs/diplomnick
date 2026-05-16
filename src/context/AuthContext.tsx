"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthUser, fetchCurrentUser, loginUser, registerUser } from '@/lib/api';
import { clearAccessToken, getAccessToken, setAccessToken } from '@/lib/auth';

interface AuthContextValue {
    user: AuthUser | null;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    // Keep initial render identical on server and client to avoid hydration mismatch.
    const [isLoading, setIsLoading] = useState<boolean>(true);

    async function refreshUser() {
        const token = getAccessToken();
        if (!token) {
            setUser(null);
            return;
        }

        try {
            const payload = await fetchCurrentUser();
            setUser(payload);
        } catch {
            clearAccessToken();
            setUser(null);
        }
    }

    useEffect(() => {
        let active = true;

        const token = getAccessToken();
        if (!token) {
            const timeoutId = window.setTimeout(() => {
                if (active) {
                    setIsLoading(false);
                }
            }, 0);

            return () => {
                active = false;
                window.clearTimeout(timeoutId);
            };
        }

        fetchCurrentUser()
            .then((payload) => {
                if (active) {
                    setUser(payload);
                }
            })
            .catch(() => {
                clearAccessToken();
                if (active) {
                    setUser(null);
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            isLoading,
            async login(username: string, password: string) {
                const payload = await loginUser(username, password);
                setAccessToken(payload.access);
                await refreshUser();
            },
            async register(username: string, email: string, password: string) {
                await registerUser(username, email, password);
                const payload = await loginUser(username, password);
                setAccessToken(payload.access);
                await refreshUser();
            },
            logout() {
                clearAccessToken();
                setUser(null);
            },
            refreshUser,
        }),
        [user, isLoading],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth должен использоваться внутри AuthProvider');
    }
    return context;
}
