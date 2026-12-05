import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Drink } from './data/drinks';

// 1. Kiểu dữ liệu cho món trong giỏ hàng (thêm trường qty số lượng)
export interface CartItem extends Drink {
  qty: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };

// 2. Tạo slice 'cart' quản lý danh sách món trong giỏ
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Thêm vào giỏ (chặn thêm trùng theo id)
    addToCart(state, action: PayloadAction<Drink>) {
      if (!state.items.some((item) => item.id === action.payload.id)) {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },

    // Xóa hẳn món khỏi giỏ theo id
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    // Tăng số lượng (+1)
    increaseQty(state, action: PayloadAction<string>) {
      const found = state.items.find((item) => item.id === action.payload);
      if (found) found.qty += 1;
    },

    // Giảm số lượng (-1, nếu về 0 thì xóa khỏi giỏ)
    decreaseQty(state, action: PayloadAction<string>) {
      const found = state.items.find((item) => item.id === action.payload);
      if (!found) return;
      if (found.qty > 1) found.qty -= 1;
      else state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty } = cartSlice.actions;

// 3. Khởi tạo Redux Store
export const store = configureStore({
  reducer: { cart: cartSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// 4. Selectors: đếm tổng số món & tính tổng tiền giỏ hàng
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.qty, 0);

export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);
