import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../lib/supabase';

interface User {
  id: string;
  email: string;
  name: string;
  sign?: string;
  birthDate?: string;
  birthPlace?: string;
  birthTime?: string;
  reasons?: string[];
  methodologies?: string[];
  onboardingComplete?: boolean;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  updateUser: (data: Partial<User>) => void;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: true,
      isAuthenticated: false,

      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      }),

      updateUser: (data) => set((state) => ({
        user: state.user ? { ...state.user, ...data } : null
      })),

      signIn: async (email, password) => {
        set({ isLoading: true });
        const { data, error } = await auth.signIn(email, password);
        
        if (data?.user) {
          set({ 
            user: {
              id: data.user.id,
              email: data.user.email || '',
              name: data.user.user_metadata?.name || '',
              ...data.user.user_metadata
            },
            isAuthenticated: true,
            isLoading: false
          });
        } else {
          set({ isLoading: false });
        }
        
        return { error };
      },

      signUp: async (email, password, name) => {
        set({ isLoading: true });
        const { data, error } = await auth.signUp(email, password, { name });
        
        if (data?.user) {
          set({ 
            user: {
              id: data.user.id,
              email: data.user.email || '',
              name,
            },
            isAuthenticated: true,
            isLoading: false
          });
        } else {
          set({ isLoading: false });
        }
        
        return { error };
      },

      signOut: async () => {
        await auth.signOut();
        set({ user: null, isAuthenticated: false });
      },

      checkAuth: async () => {
        set({ isLoading: true });
        const { session } = await auth.getSession();
        
        if (session?.user) {
          set({ 
            user: {
              id: session.user.id,
              email: session.user.email || '',
              name: session.user.user_metadata?.name || '',
              ...session.user.user_metadata
            },
            isAuthenticated: true,
            isLoading: false
          });
        } else {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'veya-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;
