import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/client";
import { getToken, removeToken, setToken } from "../auth/token";

type User = {
  id?: string;
  email?: string;
  [k: string]: any;
};

type AuthState = {
  bootstrapped: boolean;
  token: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  bootstrapped: false,
  token: null,
  user: null,
  loading: false,
  error: null,
};

export const bootstrapAuth = createAsyncThunk("auth/bootstrap", async () => {
  const token = await getToken();
  return { token };
});

export const loginThunk = createAsyncThunk<
  { token: string },
  { email: string; password: string }
>("auth/login", async (payload, thunkApi) => {
  try {
    const res = await api.post("/login", payload);
    const token: string = res.data.token;
    await setToken(token);
    return { token };
  } catch (e: any) {
    return thunkApi.rejectWithValue(e?.response?.data?.message ?? "Login failed");
  }
});

export const registerThunk = createAsyncThunk<
  void,
  { email: string; password: string }
>("auth/register", async (payload, thunkApi) => {
  try {
    const res = await api.post("/register", payload);
    const token: string = res.data.token;
  } catch (e: any) {
    return thunkApi.rejectWithValue(e?.response?.data?.message ?? "Register failed");
  }
});

export const fetchMeThunk = createAsyncThunk<User>(
  "auth/me",
  async (_, thunkApi) => {
    try {
      const res = await api.get("/me");
      return res.data as User;
    } catch (e: any) {
      return thunkApi.rejectWithValue(e?.response?.data?.message ?? "Fetch /me failed");
    }
  }
);

export const logoutThunk = createAsyncThunk("auth/logout", async () => {
  await removeToken();
  return true;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.bootstrapped = true;
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.bootstrapped = true;
      })

      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload ?? "Login failed";
      })

      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state) => {
        state.loading = false;
      
      })
      .addCase(registerThunk.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload ?? "Register failed";
      })

      .addCase(fetchMeThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchMeThunk.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload ?? "Fetch /me failed";
      })

      .addCase(logoutThunk.fulfilled, (state) => {
        state.token = null;
        state.user = null;
        state.error = null;
        state.loading = false;
      });
  },
});

export const { clearError } = authSlice.actions;
export const authReducer = authSlice.reducer;
