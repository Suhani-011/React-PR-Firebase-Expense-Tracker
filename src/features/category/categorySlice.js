import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";
import { db } from "../../config/Firebase/Firebase";
import { toast } from "react-toastify";

export const addCategory = createAsyncThunk(
  "category/addCategory",
  async (obj, thunkAPI) => {
    try {

      const docRef = await addDoc(collection(db, "categories"), {
        name: obj.name,
        description: obj.description,
        userId: obj.userId,
        createdAt: serverTimestamp()
      });

      return {
        id: docRef.id,
        name: obj.name,
        description: obj.description,
        userId: obj.userId,
        createdAt: new Date().toLocaleString()
      };

    } catch (error) {
      console.error("Error adding category:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async (userId, thunkAPI) => {
    try {

      const q = query(
        collection(db, "categories"),
        where("userId", "==", userId)
      );

      const snapshot = await getDocs(q);

      const categories = snapshot.docs.map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate()?.toLocaleString()
        };
      });

      return categories || [];

    } catch (error) {
      console.error("Error fetching categories:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteCategory = createAsyncThunk(
  "category/deleteCategory",
  async (categoryId, thunkAPI) => {
    try {

      // delete related expenses
      const q = query(
        collection(db, "expenses"),
        where("categoryId", "==", categoryId)
      );

      const snapshot = await getDocs(q);

      const deletePromises = snapshot.docs.map((docSnap) =>
        deleteDoc(doc(db, "expenses", docSnap.id))
      );

      await Promise.all(deletePromises);

      // delete category
      await deleteDoc(doc(db, "categories", categoryId));

      toast.success("Category deleted!");

      return categoryId;

    } catch (error) {
      console.error("Error deleting category:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateCategory = createAsyncThunk(
  "category/updateCategory",
  async (obj, thunkAPI) => {
    try {

      const categoryRef = doc(db, "categories", obj.id);

      await updateDoc(categoryRef, {
        name: obj.name,
        description: obj.description
      });

      toast.success("Category updated!");

      return {
        ...obj,
        createdAt: new Date().toLocaleString()
      };

    } catch (error) {
      console.error("Error updating category:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const categorySlice = createSlice({

  name: "category",

  initialState: {
    categories: [],
    isloading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      // ADD
      .addCase(addCategory.pending, (state) => {
        state.isloading = true;
      })

      .addCase(addCategory.fulfilled, (state, action) => {
        state.isloading = false;

        if (action.payload) {
          state.categories.push(action.payload);
        }
      })

      .addCase(addCategory.rejected, (state, action) => {
        state.isloading = false;
        state.error = action.payload;
      })


      // FETCH
      .addCase(fetchCategories.pending, (state) => {
        state.isloading = true;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isloading = false;
        state.categories = action.payload || [];
      })

      .addCase(fetchCategories.rejected, (state, action) => {
        state.isloading = false;
        state.error = action.payload;
      })


      // DELETE
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(
          (cat) => cat.id !== action.payload
        );
      })


      // UPDATE
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.categories.findIndex(
          (cat) => cat.id === action.payload.id
        );

        if (index !== -1) {
          state.categories[index] = action.payload;
        }
      });

  }

});

export default categorySlice.reducer;