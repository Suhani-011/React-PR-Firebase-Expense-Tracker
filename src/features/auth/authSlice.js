import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { auth } from "../../config/Firebase/Firebase";

// ✅ SIGNUP
export const signup = createAsyncThunk(
  "auth/signup",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      // ✅ RETURN ONLY SERIALIZABLE DATA
      return {
        uid: res.user.uid,
        email: res.user.email
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ✅ LOGIN
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);

      return {
        uid: res.user.uid,
        email: res.user.email
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ✅ GOOGLE LOGIN
export const siginwithgoogle = createAsyncThunk(
  "auth/google",
  async (_, { rejectWithValue }) => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      return {
        uid: result.user.uid,
        email: result.user.email
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  user: null,
  isLoading: true,   
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
  setUser: (state, action) => {
    state.user = action.payload;
    state.isLoading = false;
  },
  logout: (state) => {
    state.user = null;
  }
},
  extraReducers: (builder) => {
    builder

      // ✅ SIGNUP
      .addCase(signup.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload; // ✅ safe object
      })
      .addCase(signup.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // ✅ LOGIN
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // ✅ GOOGLE
      .addCase(siginwithgoogle.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(siginwithgoogle.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(siginwithgoogle.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  }
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;