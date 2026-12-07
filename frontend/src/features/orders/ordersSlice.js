import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ordersApi } from "./ordersApi.js";
import { getErrorMessage } from "../../lib/axios.js";

export const fetchOrders = createAsyncThunk("orders/fetch", async (params, { rejectWithValue }) => {
  try {
    return await ordersApi.list(params);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const createOrder = createAsyncThunk("orders/create", async (payload, { rejectWithValue }) => {
  try {
    return await ordersApi.create(payload);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const updateOrder = createAsyncThunk(
  "orders/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      return await ordersApi.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const deleteOrder = createAsyncThunk("orders/delete", async (id, { rejectWithValue }) => {
  try {
    await ordersApi.remove(id);
    return id;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const initialState = {
  items: [],
  meta: { total: 0, page: 1, limit: 10, totalPages: 1 },
  status: "idle",
  actionStatus: "idle",
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrdersError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.meta = action.payload.meta;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createOrder.pending, (state) => {
        state.actionStatus = "loading";
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.actionStatus = "succeeded";
        state.items = [action.payload, ...state.items];
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.actionStatus = "failed";
        state.error = action.payload;
      })
      .addCase(updateOrder.pending, (state) => {
        state.actionStatus = "loading";
        state.error = null;
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        state.actionStatus = "succeeded";
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
      })
      .addCase(updateOrder.rejected, (state, action) => {
        state.actionStatus = "failed";
        state.error = action.payload;
      })
      .addCase(deleteOrder.pending, (state) => {
        state.actionStatus = "loading";
        state.error = null;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.actionStatus = "succeeded";
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.actionStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearOrdersError } = ordersSlice.actions;
export default ordersSlice.reducer;
