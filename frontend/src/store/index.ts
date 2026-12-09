import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole =
  | 'SUPER_ADMIN'
  | 'ORG_ADMIN'
  | 'FARMER'
  | 'AGRONOMIST'
  | 'INVENTORY_MANAGER'
  | 'EQUIPMENT_MANAGER'
  | 'BUYER'
  | 'FIELD_WORKER';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  farmerId?: string;
  buyerId?: string;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
}

const savedUser = localStorage.getItem('agricore_user');
const initialState: AuthState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  accessToken: localStorage.getItem('agricore_token'),
  refreshToken: localStorage.getItem('agricore_refresh'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (
      state,
      action: PayloadAction<{ user: AuthUser; accessToken: string; refreshToken?: string }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      if (action.payload.refreshToken) {
        state.refreshToken = action.payload.refreshToken;
        localStorage.setItem('agricore_refresh', action.payload.refreshToken);
      }
      localStorage.setItem('agricore_user', JSON.stringify(action.payload.user));
      localStorage.setItem('agricore_token', action.payload.accessToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('agricore_user');
      localStorage.removeItem('agricore_token');
      localStorage.removeItem('agricore_refresh');
    },
  },
});

export const { setSession, logout } = authSlice.actions;

export const store = configureStore({
  reducer: { auth: authSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
