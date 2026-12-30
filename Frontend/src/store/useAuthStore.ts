import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { setAuthToken } from '../utils/axios';

interface AuthState {
    token: string | null,
    setToken: (token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            setToken: (token) => {
                setAuthToken(token);
                set({token});
            },
            logout: () => {
                setAuthToken(null);
                set({ token: null});
            },
        }),
        {
            name: 'auth-storage',
            onRehydrateStorage: () => (state) => {
                setAuthToken(state?.token ?? null);
            }
        }
    )
)