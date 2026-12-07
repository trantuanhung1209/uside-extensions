# Cafe Menu App — Bộ Snippet & Code Copy-Paste (Expo Snack / VS Code)

Đáp ứng trọn vẹn **10/10 câu** theo đề thi cuối kỳ **Lập trình thiết bị di động (DHKTPM19BTT)** — ngắn gọn, không cầu kỳ, chạy mượt ở chế độ **Web** trên [https://snack.expo.dev/](https://snack.expo.dev/) và VS Code.

---

## 📑 Mục lục nhanh

- [1. Bảng Prefix Snippet (`cf...` &amp; `rn...`)](#m1)
- [2. Cấu trúc thư mục &amp; Lệnh chạy (Snack / Windows / macOS)](#m2)
- [3. Code Full 10/10 Copy-Paste (bấm từng file để mở)](#m3)
- [4. Checklist 10 câu chấm điểm](#m4)
- [5. Xoay sở khi đề đổi chủ đề / thêm yêu cầu (5.1 → 5.7)](#m5)
- [6. Code riêng từng câu để chụp ảnh (Câu 1 → Câu 10)](#m6)

> 💡 **Mẹo xem gọn trong VS Code:** Bấm vào mũi tên `▶` ở từng mục để mở đúng đoạn code cần copy, xong bấm đóng lại — không phải cuộn dài!

---

<a id="m1"></a>

## 1. Bảng Prefix Snippet (VS Code)

Gõ prefix rồi nhấn `Tab` (hoặc `Ctrl + Space` nếu chưa hiện gợi ý). Hỗ trợ cả `.ts`, `.tsx`, `.js`, `.jsx`, `.json`.

### A. Bộ Snippet theo đề mẫu Cafe Menu (`cf...`)

| Prefix      | File đích                  | Nội dung                                                                                                        |
| ----------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `cfpkg`   | `package.json`             | 6 dependencies cần thiết cho Expo Snack                                                                        |
| `cfdata`  | `data/drinks.ts`           | Kiểu `Drink`, 9 đồ uống `DRINKS` (số lẻ, có món hết hàng), `loadDrinks()` 800ms, `formatPrice` |
| `cfcard`  | `components/DrinkCard.tsx` | `DrinkCard` (`row` / `tile`), `StyleSheet` mảng, `React.memo`                                         |
| `cfstore` | `store.ts`                 | Redux Toolkit `cartSlice` (không thêm trùng), `store`, `selectCartCount`, `selectCartTotal`           |
| `cfapp`   | `App.tsx`                  | **Full Câu 1–10** (`Home`, `Detail`, `Cart`, Navigation, Redux)                                    |
| `cfapp12` | `App.tsx`                  | *(Tùy chọn)* Mốc **Câu 1–2** để chụp ảnh minh chứng trước                                    |
| `cfapp37` | `App.tsx`                  | *(Tùy chọn)* Mốc **Câu 3–7** (chưa có Navigation/Redux) để chụp ảnh minh chứng               |

### B. Bộ Snippet chung chung để tự lắp ghép khi đề đổi yêu cầu (`rn...`)

Các snippet này có sẵn **Tabstop** — gõ prefix + `Tab`, sửa tên rồi bấm `Tab` để nhảy sang chỗ tiếp theo:

| Prefix       | Dùng khi đề yêu cầu (đều có sẵn **Logic + UI**)                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `rnfetch`  | Đọc dữ liệu từ **API (`fetch`)** + UI `loading`, lỗi, nút `Thử lại`, `FlatList`                         |
| `rnfilter` | **Lọc theo danh mục** (`Tất cả`, `Cà phê`, `Trà`...) + UI hàng nút bấm chọn category                    |
| `rnsort`   | **Sắp xếp tăng/giảm** theo giá hoặc rating + UI nút bấm đổi chiều                                             |
| `rnfav`    | Redux Store cho **Yêu thích / Watchlist** (`store.ts`: `toggleItem`, `addItem`, `removeItem`, selectors)       |
| `rnfavui`  | UI nút **Yêu thích** ở `DetailScreen` + màn hình `FavoriteScreen` đầy đủ (dùng kèm `rnfav`)            |
| `rnqty`    | Redux Store **Giỏ hàng có số lượng (`+` / `-`)** (`store.ts`, tự xóa khi về 0)                            |
| `rnqtyui`  | UI màn hình `CartScreen` có nút **`-` / `+`** số lượng + tổng tiền (dùng kèm `rnqty`)                 |
| `rncard`   | Component **Card tổng quát** (`row`/`tile` + `React.memo`), nhấn `Tab` để đổi `Item` → tên model mới |
| `rnnav`    | Khung **React Navigation** (`NavigationContainer` + `createNativeStackNavigator`)                                    |
| `rnadd`    | **Form thêm mới item** vào danh sách state + UI `TextInput` & nút `Thêm` (CRUD)                                |

---

<a id="m2"></a>

## 2. Cấu trúc thư mục & Cách chạy nhanh trên `https://snack.expo.dev/`

```text
cafe-menu-app/
├── package.json              ← Thêm 6 thư viện (cfpkg)
├── App.tsx                   ← Màn hình Home, Detail, Cart + Navigation + Provider (cfapp)
├── store.ts                  ← Redux Toolkit cartSlice, store, selectors (cfstore)
├── data/
│   └── drinks.ts             ← Kiểu Drink, mảng 9 món DRINKS, loadDrinks() (cfdata)
└── components/
    └── DrinkCard.tsx         ← Card hiển thị đồ uống layout row/tile + React.memo (cfcard)
```

### Các bước chạy trên Expo Snack (Copy-Paste là chạy)

1. Mở [https://snack.expo.dev/](https://snack.expo.dev/) (không cần đăng nhập), chuyển preview bên phải sang tab **Web**.
2. *(Mẹo tránh lỗi SDK 56)* Ở **góc dưới bên phải**, nếu đang là `v56.0.0` thì đổi xuống **`v54.0.0`** (hoặc giữ `v56.0.0` nhưng dùng `"react-native-screens": "4.4.0"` và không bấm Update/Fix).
3. Mở `package.json`, dán 6 thư viện ở mục **3.1** vào `"dependencies"`.
4. Tạo 3 file mới theo đúng cấu trúc trên (bấm dấu `+` bên thanh Project):
   - `data/drinks.ts`
   - `components/DrinkCard.tsx`
   - `store.ts`
5. Copy-paste code từ **Mục 3** (hoặc từng câu ở **Mục 6**) vào từng file tương ứng và `App.tsx` → **Chạy luôn 10/10 câu**.

### Cách nộp bài đúng yêu cầu thầy (`HoTen_MSSV.zip`, không cần đăng nhập Snack)

Theo yêu cầu của thầy:

- **File Word (`.docx`):** Ứng với **từng câu (Câu 1 → Câu 10)** phải có đủ 4 phần: **Ảnh Full Màn hình (có ngày giờ) + Full Code + UI kết quả + Trả lời ngắn gọn**.
- **Source code:** Chỉ cần **copy từng file và lưu lại** (không cần compile, không cần `node_modules`).
- **Tên file nộp:** `HoTen_MSSV.zip` *(Họ Tên trước, MSSV sau)*.

#### Bước 1: Tạo sẵn thư mục nộp bài `HoTen_MSSV` trên máy Windows

Mở **PowerShell** (đổi `HoTen_MSSV` thành tên & MSSV của bạn):

```powershell
mkdir HoTen_MSSV\source\data, HoTen_MSSV\source\components
New-Item HoTen_MSSV\source\package.json, HoTen_MSSV\source\App.tsx, HoTen_MSSV\source\store.ts, HoTen_MSSV\source\data\drinks.ts, HoTen_MSSV\source\components\DrinkCard.tsx -ItemType File
code HoTen_MSSV\source
```

*(Nếu dùng **CMD** thì chạy:)*

```cmd
mkdir HoTen_MSSV\source\data HoTen_MSSV\source\components
type nul > HoTen_MSSV\source\package.json
type nul > HoTen_MSSV\source\App.tsx
type nul > HoTen_MSSV\source\store.ts
type nul > HoTen_MSSV\source\data\drinks.ts
type nul > HoTen_MSSV\source\components\DrinkCard.tsx
code HoTen_MSSV\source
```

#### Bước 2: Copy từng file từ Snack dán vào VS Code (`Ctrl + A` → `Ctrl + C` → `Ctrl + V` → `Ctrl + S`)

- [ ] `package.json`
- [ ] `data/drinks.ts`
- [ ] `components/DrinkCard.tsx`
- [ ] `store.ts`
- [ ] `App.tsx`

#### Bước 3: Hoàn thiện File Word (`.docx`) & nén `HoTen_MSSV.zip`

- Lưu file Word vào ngay trong thư mục `HoTen_MSSV\` (cùng cấp với thư mục `source/`).
- Kiểm tra trong Word **mỗi câu 1 → 10** đều đã có: **Ảnh full màn hình (thấy ngày giờ + UI)** + **Full Code** + **Trả lời ngắn**.
- Chuột phải vào thư mục `HoTen_MSSV` → **Send to → Compressed (zipped) folder** (Win 10) hoặc **Compress to ZIP file** (Win 11) → ra file **`HoTen_MSSV.zip`** để nộp!

### Các lệnh tạo & chạy dự án trên VS Code (localhost Web)

#### Windows (PowerShell — khuyên dùng)

```powershell
# (Chỉ chạy dòng này nếu PowerShell báo lỗi "running scripts is disabled")
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# 1. Tạo dự án Expo + TypeScript
npx create-expo-app@latest cafe-menu-app --template blank-typescript
cd cafe-menu-app

# 2. Cài toàn bộ thư viện cần thiết (Navigation, Redux Toolkit, SafeArea, Web)
npx expo install react-native-safe-area-context react-native-screens @react-navigation/native @react-navigation/native-stack @reduxjs/toolkit react-redux react-dom react-native-web @expo/metro-runtime

# 3. Tạo sẵn các thư mục & file
mkdir data, components
New-Item data\drinks.ts, components\DrinkCard.tsx, store.ts -ItemType File

# 4. Mở VS Code, bung snippet (cfdata, cfcard, cfstore, cfapp) rồi chạy Web
code .
npx expo start --web
```

#### Windows (CMD / Command Prompt)

```cmd
npx create-expo-app@latest cafe-menu-app --template blank-typescript
cd cafe-menu-app
npx expo install react-native-safe-area-context react-native-screens @react-navigation/native @react-navigation/native-stack @reduxjs/toolkit react-redux react-dom react-native-web @expo/metro-runtime
mkdir data components
type nul > data\drinks.ts
type nul > components\DrinkCard.tsx
type nul > store.ts
code .
npx expo start --web
```

#### macOS / Linux / Git Bash

```bash
npx create-expo-app@latest cafe-menu-app --template blank-typescript
cd cafe-menu-app
npx expo install react-native-safe-area-context react-native-screens @react-navigation/native @react-navigation/native-stack @reduxjs/toolkit react-redux react-dom react-native-web @expo/metro-runtime
mkdir -p data components && touch data/drinks.ts components/DrinkCard.tsx store.ts
code .
npx expo start --web
```

> Nếu gặp lỗi cache khi đổi thư viện, chạy `npx expo start --web -c` để xóa cache Metro.

> **Mẹo chụp hình minh chứng từng câu:** Nếu cần chụp tiến độ từ đầu, dùng `cfapp12` (chụp Câu 1–2) → `cfapp37` (chụp Câu 3–7) → `cfapp` (chụp Câu 8–10).

---

<a id="m3"></a>

## 3. Code đầy đủ để Copy-Paste (Phòng khi Snippet không chạy)

<details>
<summary><strong>📌 3.1. <code>package.json</code> (thêm vào <code>"dependencies"</code>)</strong></summary>

```json
"@react-navigation/native": "^7.0.14",
"@react-navigation/native-stack": "^7.2.0",
"@reduxjs/toolkit": "^2.5.0",
"react-redux": "^9.2.0",
"react-native-screens": "~4.11.1",
"react-native-safe-area-context": "5.4.0",
"@types/react": "19.0.0",
"redux": "5.0.0"
```

> ⚠️ **Lưu ý lỗi trên Snack:** Không dùng `"react-native-screens": "*"` hoặc `~4.26.0` vì bản mới bị lỗi codegen trên Snackager. Nếu `4.4.0` vẫn báo đỏ theo SDK của Snack, đổi sang `"react-native-screens": "3.34.0"` + `"@react-navigation/native": "6.1.18"` + `"@react-navigation/native-stack": "6.11.0"`.

</details>

<details>
<summary><strong>📌 3.2. <code>data/drinks.ts</code> (<code>cfdata</code>)</strong></summary>

```ts
// Kiểu dữ liệu cho 1 đồ uống
export interface Drink {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isAvailable: boolean;
}

// Hàm định dạng tiền VNĐ (vd: 29000 -> "29.000đ")
export const formatPrice = (n: number): string =>
  n.toLocaleString('vi-VN') + 'đ';

// Mảng dữ liệu mẫu: 9 món (số lẻ để test 2 cột) + có món hết hàng (isAvailable: false)
export const DRINKS: Drink[] = [
  { id: '1', name: 'Cà phê sữa đá', category: 'Cà phê', price: 29000, rating: 9.2, image: 'https://picsum.photos/seed/cafe1/300/300', isAvailable: true },
  { id: '2', name: 'Bạc xỉu', category: 'Cà phê', price: 32000, rating: 8.8, image: 'https://picsum.photos/seed/cafe2/300/300', isAvailable: true },
  { id: '3', name: 'Americano đá', category: 'Cà phê', price: 35000, rating: 8.4, image: 'https://picsum.photos/seed/cafe3/300/300', isAvailable: true },
  { id: '4', name: 'Latte nóng', category: 'Cà phê', price: 45000, rating: 9.0, image: 'https://picsum.photos/seed/cafe4/300/300', isAvailable: false },
  { id: '5', name: 'Trà đào cam sả', category: 'Trà', price: 42000, rating: 9.5, image: 'https://picsum.photos/seed/cafe5/300/300', isAvailable: true },
  { id: '6', name: 'Trà vải hoa hồng', category: 'Trà', price: 40000, rating: 8.7, image: 'https://picsum.photos/seed/cafe6/300/300', isAvailable: true },
  { id: '7', name: 'Matcha đá xay', category: 'Đá xay', price: 52000, rating: 9.1, image: 'https://picsum.photos/seed/cafe7/300/300', isAvailable: true },
  { id: '8', name: 'Sô-cô-la đá xay', category: 'Đá xay', price: 49000, rating: 8.3, image: 'https://picsum.photos/seed/cafe8/300/300', isAvailable: false },
  { id: '9', name: 'Nước ép cam tươi', category: 'Nước ép', price: 38000, rating: 8.9, image: 'https://picsum.photos/seed/cafe9/300/300', isAvailable: true },
];

// Hàm giả lập tải dữ liệu bất đồng bộ sau 800ms
// (Muốn giả lập lỗi: đổi resolve([...DRINKS]) thành reject(new Error('Không thể tải dữ liệu!')))
export const loadDrinks = (): Promise<Drink[]> =>
  new Promise((resolve) => setTimeout(() => resolve([...DRINKS]), 800));
```

</details>

<details>
<summary><strong>📌 3.3. <code>components/DrinkCard.tsx</code> (<code>cfcard</code>)</strong></summary>

```tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { formatPrice } from '../data/drinks';

export interface Drink {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isAvailable: boolean;
}

export interface DrinkCardProps {
  drink: Drink;
  layout?: 'row' | 'tile';
  onSelect: (id: string) => void;
}

const DrinkCard: React.FC<DrinkCardProps> = ({ drink, layout = 'row', onSelect }) => {
  const isTile = layout === 'tile';

  return (
    <TouchableOpacity
      style={[styles.card, isTile && styles.cardTile]}
      onPress={() => onSelect(drink.id)}
      activeOpacity={0.7}
    >
      {/* Ảnh đồ uống */}
      <Image source={{ uri: drink.image }} style={[styles.image, isTile && styles.imageTile]} />

      {/* Nhãn điểm đánh giá (đè góc ảnh khi dạng lưới) */}
      <Text style={[styles.rating, isTile && styles.ratingTile]}>
        ⭐ {drink.rating.toFixed(1)}
      </Text>

      {/* Thông tin: Tên, Danh mục (ẩn khi tile), Giá + Trạng thái */}
      <View style={[styles.info, isTile && styles.infoTile]}>
        <Text style={styles.name} numberOfLines={isTile ? 1 : undefined}>
          {drink.name}
        </Text>

        {!isTile && <Text style={styles.category}>{drink.category}</Text>}

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{formatPrice(drink.price)}</Text>
          <Text>{drink.isAvailable ? '✅' : '❌'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    width: '100%',
  },
  cardTile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '48.5%',
    padding: 8,
  },
  image: { width: 72, height: 72, borderRadius: 8, backgroundColor: '#eee' },
  imageTile: { width: '100%', height: undefined, aspectRatio: 1, marginBottom: 8 },
  info: { flex: 1, marginLeft: 12 },
  infoTile: { marginLeft: 0 },
  name: { fontSize: 15, fontWeight: '600', color: '#111' },
  category: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  price: { fontSize: 14, fontWeight: '700', color: '#b45309' },
  rating: { fontSize: 13, fontWeight: '600', color: '#374151', marginLeft: 8 },
  ratingTile: {
    position: 'absolute',
    top: 14,
    right: 14,
    marginLeft: 0,
    backgroundColor: 'rgba(0,0,0,0.65)',
    color: '#fff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
  },
});

export default React.memo(DrinkCard);
```

</details>

<details>
<summary><strong>📌 3.4. <code>store.ts</code> (<code>cfstore</code> — có tăng/giảm số lượng, không thêm trùng)</strong></summary>

```ts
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
```

</details>

<details>
<summary><strong>📌 3.5. <code>App.tsx</code> — Full Câu 1–10 + Lọc danh mục + Sắp xếp + Tăng/Giảm SL (<code>cfapp</code>)</strong></summary>

```tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Switch,
  RefreshControl, TextInput, TouchableOpacity, Image, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { DRINKS, Drink, loadDrinks, formatPrice } from './data/drinks';
import DrinkCard from './components/DrinkCard';
import {
  store, RootState, addToCart, removeFromCart, increaseQty, decreaseQty,
  selectCartCount, selectCartTotal,
} from './store';

// Khai báo danh sách màn hình & tham số truyền qua route.params
type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ==================== MÀN HÌNH HOME ====================
function HomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Home'>) {
  // 1. State dữ liệu, loading, refresh & lỗi tải dữ liệu
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 2. State hiển thị 1/2 cột, tìm kiếm, lọc danh mục, sắp xếp, món vừa chọn
  const [isTile, setIsTile] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [sortOrder, setSortOrder] = useState<'none' | 'asc' | 'desc'>('none');
  const [selectedName, setSelectedName] = useState('');

  // 3. Lấy số lượng món trong giỏ từ Redux
  const cartCount = useSelector(selectCartCount);

  // 4. Hàm tải dữ liệu chung (có bắt lỗi .catch)
  const fetchDrinks = useCallback((isRefresh = false) => {
    setError(null);
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    loadDrinks()
      .then((data) => setDrinks(data))
      .catch((e: any) => setError(e?.message || 'Không thể tải danh sách đồ uống.'))
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  // Tải dữ liệu lần đầu khi mở màn hình
  useEffect(() => {
    fetchDrinks(false);
  }, [fetchDrinks]);

  // 5. Làm mới danh sách (giữ nguyên chế độ 1/2 cột)
  const handleRefresh = useCallback(() => {
    fetchDrinks(true);
  }, [fetchDrinks]);

  // 6. Xử lý khi bấm chọn 1 thẻ: lưu tên "Đã chọn" & mở màn Detail
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
    navigation.navigate('Detail', { id });
  }, [navigation]);

  // 7. Tự rút ra danh sách danh mục từ mảng drinks
  const categories = useMemo(
    () => ['Tất cả', ...Array.from(new Set(drinks.map((d) => d.category)))],
    [drinks]
  );

  // 8. Lọc theo danh mục + từ khóa tìm kiếm + sắp xếp giá
  const displayedDrinks = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = drinks.filter((d) => {
      const matchCat = category === 'Tất cả' || d.category === category;
      const matchKey = !q || d.name.toLowerCase().includes(q);
      return matchCat && matchKey;
    });
    if (sortOrder === 'asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortOrder === 'desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [drinks, category, keyword, sortOrder]);

  // 9. Đổi chiều sắp xếp: Mặc định -> Tăng -> Giảm
  const toggleSort = () => {
    setSortOrder((prev) => (prev === 'none' ? 'asc' : prev === 'asc' ? 'desc' : 'none'));
  };

  // Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header: Tiêu đề + Nút Giỏ hàng */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Cafe Menu</Text>

        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.btnText}>Giỏ hàng ({cartCount})</Text>
        </TouchableOpacity>
      </View>

      {/* 2. Ô tìm kiếm + Nút Xóa */}
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Tìm đồ uống..."
          value={keyword}
          onChangeText={setKeyword}
        />

        <TouchableOpacity style={styles.btnGray} onPress={() => setKeyword('')}>
          <Text>Xóa</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Lọc theo danh mục */}
      <View style={styles.catRow}>
        {categories.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.catChip, category === c && styles.catChipActive]}
            onPress={() => setCategory(c)}
          >
            <Text style={[styles.catText, category === c && styles.catTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 4. Switch 1/2 cột + Sắp xếp giá + Làm mới */}
      <View style={styles.headerRow}>
        <View style={styles.switchRow}>
          <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
          <Switch value={isTile} onValueChange={setIsTile} />
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.btnGray} onPress={toggleSort}>
            <Text>
              Giá: {sortOrder === 'none' ? 'Mặc định' : sortOrder === 'asc' ? 'Tăng ↑' : 'Giảm ↓'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnGray} onPress={handleRefresh}>
            <Text>Làm mới</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 5. Dòng thông báo món vừa chọn */}
      {selectedName !== '' && (
        <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
      )}

      {/* 6. Loading, Báo lỗi (+ Thử lại), hoặc Danh sách đồ uống */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity style={styles.btn} onPress={() => fetchDrinks(false)}>
            <Text style={styles.btnText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          key={String(numColumns)}
          data={displayedDrinks}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy đồ uống.</Text>}
          renderItem={({ item }) => (
            <DrinkCard
              drink={item}
              layout={isTile ? 'tile' : 'row'}
              onSelect={handleSelect}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

// ==================== MÀN HÌNH DETAIL ====================
function DetailScreen({ route }: NativeStackScreenProps<RootStackParamList, 'Detail'>) {
  // 1. Lấy id từ route.params và tìm đồ uống trong DRINKS
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);

  // 2. Kết nối Redux: kiểm tra món đã có trong giỏ chưa
  const dispatch = useDispatch();
  const inCart = useSelector((s: RootState) => s.cart.items.some((i) => i.id === id));

  if (!drink) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>Không tìm thấy đồ uống.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Ảnh & Thông tin chi tiết */}
      <Image source={{ uri: drink.image }} style={styles.detailImg} />

      <Text style={styles.title}>{drink.name}</Text>
      <Text style={styles.detailText}>Danh mục: {drink.category}</Text>
      <Text style={styles.detailText}>Giá: {formatPrice(drink.price)}</Text>
      <Text style={styles.detailText}>Đánh giá: ⭐ {drink.rating.toFixed(1)}</Text>
      <Text style={styles.detailText}>
        Trạng thái: {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
      </Text>

      {/* Nút Thêm / Xóa khỏi giỏ */}
      <TouchableOpacity
        style={[styles.btn, { marginTop: 16, alignSelf: 'flex-start' }, inCart && styles.btnDanger]}
        onPress={() => dispatch(inCart ? removeFromCart(drink.id) : addToCart(drink))}
      >
        <Text style={styles.btnText}>{inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}</Text>
      </TouchableOpacity>
    </View>
  );
}

// ==================== MÀN HÌNH CART ====================
function CartScreen() {
  // Đọc danh sách món và tổng tiền từ Redux Store
  const items = useSelector((s: RootState) => s.cart.items);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      {/* Danh sách món trong giỏ */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Giỏ hàng trống.</Text>}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            {/* Tên & Giá x Số lượng */}
            <View style={{ flex: 1 }}>
              <Text style={styles.cartName}>{item.name}</Text>
              <Text>{formatPrice(item.price)} × {item.qty}</Text>
            </View>

            {/* Nút - / + / Xóa */}
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => dispatch(decreaseQty(item.id))}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyNum}>{item.qty}</Text>

              <TouchableOpacity style={styles.qtyBtn} onPress={() => dispatch(increaseQty(item.id))}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.btnGray}
                onPress={() => dispatch(removeFromCart(item.id))}
              >
                <Text>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Tổng tiền */}
      <Text style={styles.total}>Tổng: {formatPrice(total)}</Text>
    </View>
  );
}

// ==================== ROOT APP ====================
export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Giỏ hàng' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  catChip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, backgroundColor: '#e5e7eb' },
  catChipActive: { backgroundColor: '#2563eb' },
  catText: { fontSize: 13, color: '#111' },
  catTextActive: { color: '#fff', fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '700', color: '#111' },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  btn: { backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnDanger: { backgroundColor: '#dc2626' },
  btnText: { color: '#fff', fontWeight: '600' },
  btnGray: { backgroundColor: '#e5e7eb', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
  columnWrapper: { justifyContent: 'space-between' },
  errorBox: { alignItems: 'center', marginTop: 32, gap: 10 },
  errorText: { color: '#dc2626', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  empty: { textAlign: 'center', marginTop: 32, color: '#6b7280', fontSize: 15 },
  detailImg: { width: '100%', height: 220, borderRadius: 12, marginBottom: 12, backgroundColor: '#eee' },
  detailText: { fontSize: 15, marginTop: 6 },
  cartItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e5e7eb' },
  cartName: { fontSize: 15, fontWeight: '600' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: { backgroundColor: '#e5e7eb', width: 28, height: 28, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 16, fontWeight: '700' },
  qtyNum: { minWidth: 20, textAlign: 'center', fontWeight: '600' },
  total: { fontSize: 18, fontWeight: '700', paddingVertical: 12, borderTopWidth: 1, borderColor: '#e5e7eb' },
});
```

</details>

<a id="m4"></a>

## 4. Checklist đối chiếu 10 câu chấm điểm

- **Câu 1 (1đ):** `SafeAreaProvider` bọc app, `SafeAreaView` + `View`, tiêu đề `"Cafe Menu"`.
- **Câu 2 (1đ):** `loadDrinks()` delay 800ms, `FlatList` + `keyExtractor`, `ActivityIndicator` khi tải, hiện tên + rating + `✅/❌`.
- **Câu 3 (1đ):** `components/DrinkCard.tsx` khai báo `Drink` & `DrinkCardProps`, hiện ảnh/tên/danh mục/giá `"đ"`/`⭐ 8.5`/`✅/❌`, `TouchableOpacity` hiện `"Đã chọn: ..."`, export `React.memo`.
- **Câu 4 (1đ):** 1 component duy nhất, `layout="row"` (72×72 ngang) & `layout="tile"` (`aspectRatio: 1`, nhãn ⭐ `position: 'absolute'` đè góc ảnh, tên 1 dòng, ẩn danh mục), dùng `StyleSheet.create` kết hợp mảng.
- **Câu 5 (1đ):** `Switch` `"Dạng lưới"`, `numColumns={isTile ? 2 : 1}`, `key={String(numColumns)}`, `columnWrapperStyle` khi 2 cột, `width: '48.5%'` nên item lẻ thứ 9 không bị kéo giãn.
- **Câu 6 (1đ):** `RefreshControl` + nút `"Làm mới"`, giữ nguyên chế độ 1/2 cột sau khi refresh.
- **Câu 7 (1đ):** `TextInput` placeholder `"Tìm đồ uống..."`, lọc không phân biệt hoa/thường, `ListEmptyComponent` `"Không tìm thấy đồ uống."`, nút `"Xóa"`.
- **Câu 8 (1đ):** `NavigationContainer` + `createNativeStackNavigator` (`Home`, `Detail`, `Cart`), truyền `id` qua `route.params`, quay lại vẫn giữ dòng `"Đã chọn: ..."`.
- **Câu 9 (1đ):** `createSlice` `'cart'`, `addToCart` kiểm tra không thêm trùng, `removeFromCart`, `configureStore`, bọc `<Provider>`, nút đổi `"Thêm vào giỏ"` ↔ `"Xóa khỏi giỏ"`.
- **Câu 10 (1đ):** `selectCartCount`, `selectCartTotal`, nút `"Giỏ hàng (N)"` ở `Home`, màn `Cart` hiện danh sách hoặc `"Giỏ hàng trống."` và `"Tổng: 87.000đ"`.

---

<a id="m5"></a>

## 5. Cách xoay sở nhanh khi đề thi thật đổi chủ đề / thêm yêu cầu

<details>
<summary><strong>📌 5.1. Đề đổi chủ đề — Bảng sửa nhanh từng câu (Câu 1 → Câu 10)</strong></summary>

#### Bước 0: Đổi tên hàng loạt trong 30 giây (`Ctrl + H`, bật nút `Aa` Match Case)

1. `Drink` → tên model đề cho (`Book` / `Movie` / `Product` / `Course`)
2. `drink` → viết thường (`book` / `movie` / `product` / `course`)
3. `DRINKS` → tên mảng đề cho (`BOOKS` / `MOVIES` / `PRODUCTS`)
4. `loadDrinks` → tên hàm đề cho (`loadBooks` / `loadMovies`...)
5. Đổi tên file theo đề (VD: `data/books.ts`, `components/BookCard.tsx`) và sửa lại dòng `import`.

#### Bảng những chỗ cần kiểm tra & sửa riêng ở từng câu

| Câu              | Việc cần kiểm tra & sửa cho khớp đề mới                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Câu 1**  | Đổi tiêu đề `"Cafe Menu"` → tiêu đề đề yêu cầu (VD: `"Book Store"`, `"Movie App"`).                                                                                                                                                                                                                                                                                                                                                             |
| **Câu 2**  | Sửa các trường trong `interface` & 9 bản ghi mẫu theo đề (VD: `name` → `title`, `category` → `author`/`genre`, `price` → `year`/`duration`, `isAvailable` → `inStock`/`isWatched`). Sửa lại các trường hiển thị trong `renderItem`.                                                                                                                                                                                   |
| **Câu 3**  | Kiểm tra đúng **tên prop** trong `CardProps` (VD: `book: Book` hay `movie: Movie`). Đổi chỗ hiển thị giá nếu đề không có tiền (VD: thay `formatPrice(item.price)` bằng `Năm: {item.year}`). Giữ nguyên `⭐ {item.rating.toFixed(1)}`, `✅/❌` và dòng `"Đã chọn: ..."`.                                                                                                                                             |
| **Câu 4**  | Giữ nguyên cấu trúc 1 component + `StyleSheet` mảng. Chỉ kiểm tra đề yêu cầu **ẩn trường nào khi ở `layout="tile"`** (mặc định đang ẩn `category` → đổi thành `{!isTile && <Text>{item.author}</Text>}` nếu đề bảo ẩn tác giả/thể loại).                                                                                                                                                                           |
| **Câu 5**  | **Giữ nguyên 100%.** Chỉ kiểm tra chữ cạnh `Switch` (`"Dạng lưới"` hay `"2 cột"` / `"Grid"`).                                                                                                                                                                                                                                                                                                                                              |
| **Câu 6**  | **Giữ nguyên 100%.** Chỉ kiểm tra chữ trên nút (`"Làm mới"` hay `"Tải lại"` / `"Refresh"`).                                                                                                                                                                                                                                                                                                                                                 |
| **Câu 7**  | Đổi `placeholder="Tìm đồ uống..."` → `"Tìm sách..."` / `"Tìm phim..."`. Đổi chữ rỗng `"Không tìm thấy đồ uống."` → đúng chữ đề yêu cầu. Kiểm tra lọc theo `d.name` hay `d.title`.                                                                                                                                                                                                                                        |
| **Câu 8**  | Kiểm tra tên màn hình (`Home`/`Detail` hay `MovieList`/`MovieDetail`). Ở `DetailScreen`, sửa các dòng `<Text>` hiển thị cho đủ hết các trường của model mới.                                                                                                                                                                                                                                                                         |
| **Câu 9**  | • Nếu vẫn là **Giỏ hàng**: giữ nguyên `store.ts`.• Nếu đổi thành **Yêu thích / Watchlist**: đổi tên slice `'cart'` → `'favorites'` / `'watchlist'`, đổi tên action (`addToFavorites`, `removeFromFavorites`), đổi chữ nút ở `Detail` (`"Thêm vào yêu thích"` ↔ `"Xóa khỏi yêu thích"`).                                                                                                          |
| **Câu 10** | • Nếu là **Giỏ hàng**: giữ nguyên `selectCartCount`, `selectCartTotal`, `"Giỏ hàng (N)"`, `"Tổng: ...đ"`.• Nếu là **Watchlist / Yêu thích** (không có tiền): đổi nút `"Giỏ hàng (N)"` → `"Watchlist (N)"`, đổi `"Giỏ hàng trống."` → `"Danh sách trống."`, bỏ dòng Tổng tiền (hoặc đổi `selectCartTotal` thành selector đề yêu cầu, VD tính **điểm đánh giá trung bình**). |

> 💡 **Mẹo:** Soi kỹ mọi chuỗi nằm trong dấu ngoặc kép `"..."` của đề thi (tiêu đề, placeholder, dòng báo rỗng, tên nút) để khớp 100% rubric chấm điểm.

</details>

<details>
<summary><strong>📌 5.2. Đề yêu cầu gọi API thay vì mảng tĩnh (<code>rnfetch</code>)</strong></summary>

- **Vị trí:** Trong `HomeScreen` (`App.tsx`), **xóa** đoạn `useEffect(() => { loadDrinks()... })` và `handleRefresh`, thay bằng `rnfetch`:

```tsx
// 1. State dữ liệu, loading và thông báo lỗi
const [drinks, setDrinks] = useState<Drink[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

// 2. Hàm gọi API lấy dữ liệu
const fetchData = useCallback(async () => {
  try {
    setError(null);
    const res = await fetch('https://67...mockapi.io/drinks'); // ← Dán link API của đề
    if (!res.ok) throw new Error('Lỗi tải dữ liệu');
    const data = await res.json();
    setDrinks(data);
  } catch (e: any) {
    setError(e.message || 'Có lỗi xảy ra');
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
}, []);

useEffect(() => { fetchData(); }, [fetchData]);
```

- **Đổi `handleRefresh`:** gọi `setRefreshing(true); fetchData();`.
- **UI hiển thị (trong `return`, thay đoạn `{loading ? ... : <FlatList ... />}`):**

```tsx
{loading ? (
  /* 1. Đang tải */
  <ActivityIndicator size="large" style={{ marginTop: 40 }} />
) : error ? (
  /* 2. Báo lỗi + Nút Thử lại */
  <View style={{ alignItems: 'center', marginTop: 32 }}>
    <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>

    <TouchableOpacity style={styles.btn} onPress={fetchData}>
      <Text style={styles.btnText}>Thử lại</Text>
    </TouchableOpacity>
  </View>
) : (
  /* 3. Danh sách dữ liệu từ API */
  <FlatList
    data={filtered} // ← Data đã tải từ API vào state drinks → lọc qua filtered
    keyExtractor={(item) => String(item.id)}
    renderItem={({ item }) => (
      <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
    )}
  />
)}
```

</details>

<details>
<summary><strong>📌 5.3. Đề thêm lọc theo danh mục (<code>rnfilter</code>)</strong></summary>

- **Bước 1 (Logic):** Trong `HomeScreen`, thay đoạn `const filtered = useMemo(...)` hiện có bằng `rnfilter`:

```tsx
// 1. State danh mục đang chọn & tự rút danh sách danh mục từ drinks
const [category, setCategory] = useState('Tất cả');
const categories = useMemo(
  () => ['Tất cả', ...Array.from(new Set(drinks.map((d) => d.category)))],
  [drinks]
);

// 2. Lọc kết hợp danh mục + từ khóa tìm kiếm
const filtered = useMemo(() => {
  const q = keyword.trim().toLowerCase();
  return drinks.filter((d) => {
    const matchCat = category === 'Tất cả' || d.category === category;
    const matchKey = !q || d.name.toLowerCase().includes(q);
    return matchCat && matchKey;
  });
}, [drinks, category, keyword]);
```

- **Bước 2 (Giao diện):** Dán đoạn này ngay dưới ô tìm kiếm `TextInput` trong `HomeScreen`:

```tsx
<View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
  {categories.map((c) => (
    <TouchableOpacity
      key={c}
      onPress={() => setCategory(c)}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: category === c ? '#2563eb' : '#e5e7eb',
      }}
    >
      <Text style={{ color: category === c ? '#fff' : '#111' }}>{c}</Text>
    </TouchableOpacity>
  ))}
</View>
```

- **Luồng dữ liệu:** `drinks` (từ `data/drinks.ts` hoặc API) → tự rút ra danh sách `categories` (`['Tất cả', 'Cà phê', 'Trà', ...]`) → bấm nút nào thì `setCategory(c)` → `filtered` tự lọc lại → `FlatList` đang dùng `data={filtered}` sẽ tự cập nhật UI ngay.

</details>

<details>
<summary><strong>📌 5.4. Đề thêm sắp xếp tăng/giảm theo giá hoặc rating (<code>rnsort</code>)</strong></summary>

- **Bước 1 (Logic):** Trong `HomeScreen`, dán `rnsort` ngay dưới `filtered`:

```tsx
// State chiều sắp xếp (true = tăng dần, false = giảm dần) & mảng đã sắp xếp
const [sortAsc, setSortAsc] = useState(true);
const sorted = useMemo(
  () => [...filtered].sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price)),
  [filtered, sortAsc]
);
```

*(Nếu đề bảo sắp theo `rating` thì đổi `a.price` → `a.rating`, `b.price` → `b.rating`.)*

- **Bước 2 (FlatList):** Đổi `data={filtered}` thành `data={sorted}`.
- **Bước 3 (Nút bấm):** Dán cạnh nút `"Làm mới"`:

```tsx
<TouchableOpacity style={styles.btnGray} onPress={() => setSortAsc((v) => !v)}>
  <Text>Giá: {sortAsc ? 'Tăng ↑' : 'Giảm ↓'}</Text>
</TouchableOpacity>
```

</details>

<details>
<summary><strong>📌 5.5. Đề đổi Giỏ hàng thành Yêu thích / Watchlist (<code>rnfav</code> + <code>rnfavui</code>)</strong></summary>

- **Bước 1 (`store.ts`):** Xóa hết `store.ts` cũ, gõ `rnfav` + `Tab` (đặt tên slice là `favorite` hoặc `watchlist`).
- **Bước 2 (UI ở `DetailScreen` — dùng `rnfavui`):**

```tsx
// Trong DetailScreen:
const isFav = useSelector((s: RootState) => s.favorite.items.some((i) => i.id === id));

// Nút bấm trong return của DetailScreen:
<TouchableOpacity
  style={[styles.btn, { marginTop: 16, alignSelf: 'flex-start' }, isFav && styles.btnDanger]}
  onPress={() => dispatch(toggleItem(drink))}
>
  <Text style={styles.btnText}>{isFav ? '❤️ Bỏ yêu thích' : '🤍 Yêu thích'}</Text>
</TouchableOpacity>
```

- **Bước 3 (UI màn hình `FavoriteScreen` — dùng `rnfavui`):**

```tsx
function FavoriteScreen() {
  const items = useSelector((s: RootState) => s.favorite.items);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có mục yêu thích nào.</Text>}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            {/* Tên & Giá */}
            <View>
              <Text style={styles.cartName}>{item.name}</Text>
              <Text>{formatPrice(item.price)}</Text>
            </View>

            {/* Nút Xóa */}
            <TouchableOpacity style={styles.btnGray} onPress={() => dispatch(removeItem(item.id))}>
              <Text>Xóa</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
```

</details>

<details>
<summary><strong>📌 5.6. Đề nâng cấp Giỏ hàng có số lượng <code>+</code> / <code>-</code> (<code>rnqty</code>)</strong></summary>

- **Bước 1 (`store.ts`):** Xóa `store.ts` cũ, gõ `rnqty` + `Tab` (tự có `addToCart`, `decreaseQty`, `removeFromCart`, `selectCartCount`, `selectCartTotal`).
- **Bước 2 (`DetailScreen`):** Nút `"Thêm vào giỏ"` chỉ cần gọi `dispatch(addToCart(drink))` (bấm nhiều lần sẽ tự tăng `qty`).
- **Bước 3 (`CartScreen`):** Thay phần `renderItem` trong `CartScreen` bằng đoạn có nút `-` và `+`:

```tsx
renderItem={({ item }) => (
  <View style={styles.cartItem}>
    {/* Tên & Giá x Số lượng */}
    <View>
      <Text style={styles.cartName}>{item.name}</Text>
      <Text>{formatPrice(item.price)} x {item.qty}</Text>
    </View>

    {/* Nút - / Số lượng / + */}
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <TouchableOpacity style={styles.btnGray} onPress={() => dispatch(decreaseQty(item.id))}>
        <Text>-</Text>
      </TouchableOpacity>

      <Text>{item.qty}</Text>

      <TouchableOpacity style={styles.btnGray} onPress={() => dispatch(addToCart(item))}>
        <Text>+</Text>
      </TouchableOpacity>
    </View>
  </View>
)}
```

</details>

<details>
<summary><strong>📌 5.7. Đề yêu cầu Form thêm item mới (<code>rnadd</code>)</strong></summary>

- **Bước 1 (Logic):** Dán `rnadd` vào `HomeScreen`:

```tsx
// 1. State lưu tên & giá người dùng nhập
const [newName, setNewName] = useState('');
const [newPrice, setNewPrice] = useState('');

// 2. Hàm thêm item mới lên đầu danh sách
const handleAdd = () => {
  if (!newName.trim()) return;
  const newItem: Drink = {
    id: String(Date.now()),
    name: newName.trim(),
    category: 'Mới',
    price: Number(newPrice) || 30000,
    rating: 8.5,
    image: 'https://picsum.photos/seed/new/300/300',
    isAvailable: true,
  };
  setDrinks((prev) => [newItem, ...prev]);
  setNewName('');
  setNewPrice('');
};
```

- **Bước 2 (Giao diện):** Dán ngay dưới ô tìm kiếm trong `HomeScreen`:

```tsx
<View style={styles.row}>
  {/* Ô nhập tên */}
  <TextInput
    style={styles.input}
    placeholder="Tên mới..."
    value={newName}
    onChangeText={setNewName}
  />

  {/* Ô nhập giá */}
  <TextInput
    style={[styles.input, { maxWidth: 90 }]}
    placeholder="Giá"
    keyboardType="numeric"
    value={newPrice}
    onChangeText={setNewPrice}
  />

  {/* Nút Thêm */}
  <TouchableOpacity style={styles.btn} onPress={handleAdd}>
    <Text style={styles.btnText}>Thêm</Text>
  </TouchableOpacity>
</View>
```

</details>

<a id="m6"></a>

## 6. Code riêng từng câu để copy-paste & chụp ảnh (Câu 1 → Câu 10)

> Mỗi câu dưới đây là code `App.tsx` đúng riêng tới câu đó — dán vào chạy, chụp ảnh toàn màn hình (có ngày giờ) rồi sang câu tiếp theo.

<details>
<summary><strong>📌 Câu 1: Giao diện & Cấu trúc (<code>App.tsx</code>)</strong></summary>

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Cafe Menu</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700' },
});
```

📸 **Chụp Câu 1:** Màn hình hiện tiêu đề `"Cafe Menu"`.

</details>

<details>
<summary><strong>📌 Câu 2: Hiển thị danh sách đồ uống + <code>ActivityIndicator</code></strong></summary>

1. Tạo file `data/drinks.ts` và dán:

```ts
// Kiểu dữ liệu cho 1 đồ uống
export interface Drink {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isAvailable: boolean;
}

// Hàm định dạng tiền VNĐ (vd: 29000 -> "29.000đ")
export const formatPrice = (n: number): string =>
  n.toLocaleString('vi-VN') + 'đ';

// Mảng dữ liệu mẫu: 9 món (số lẻ để test 2 cột) + có món hết hàng (isAvailable: false)
export const DRINKS: Drink[] = [
  { id: '1', name: 'Cà phê sữa đá', category: 'Cà phê', price: 29000, rating: 9.2, image: 'https://picsum.photos/seed/cafe1/300/300', isAvailable: true },
  { id: '2', name: 'Bạc xỉu', category: 'Cà phê', price: 32000, rating: 8.8, image: 'https://picsum.photos/seed/cafe2/300/300', isAvailable: true },
  { id: '3', name: 'Americano đá', category: 'Cà phê', price: 35000, rating: 8.4, image: 'https://picsum.photos/seed/cafe3/300/300', isAvailable: true },
  { id: '4', name: 'Latte nóng', category: 'Cà phê', price: 45000, rating: 9.0, image: 'https://picsum.photos/seed/cafe4/300/300', isAvailable: false },
  { id: '5', name: 'Trà đào cam sả', category: 'Trà', price: 42000, rating: 9.5, image: 'https://picsum.photos/seed/cafe5/300/300', isAvailable: true },
  { id: '6', name: 'Trà vải hoa hồng', category: 'Trà', price: 40000, rating: 8.7, image: 'https://picsum.photos/seed/cafe6/300/300', isAvailable: true },
  { id: '7', name: 'Matcha đá xay', category: 'Đá xay', price: 52000, rating: 9.1, image: 'https://picsum.photos/seed/cafe7/300/300', isAvailable: true },
  { id: '8', name: 'Sô-cô-la đá xay', category: 'Đá xay', price: 49000, rating: 8.3, image: 'https://picsum.photos/seed/cafe8/300/300', isAvailable: false },
  { id: '9', name: 'Nước ép cam tươi', category: 'Nước ép', price: 38000, rating: 8.9, image: 'https://picsum.photos/seed/cafe9/300/300', isAvailable: true },
];

// Hàm giả lập tải dữ liệu bất đồng bộ sau 800ms
// (Muốn giả lập lỗi: đổi resolve([...DRINKS]) thành reject(new Error('Không thể tải dữ liệu!')))
export const loadDrinks = (): Promise<Drink[]> =>
  new Promise((resolve) => setTimeout(() => resolve([...DRINKS]), 800));
```

2. Dán vào `App.tsx`:

```tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Drink, loadDrinks } from './data/drinks';

export default function App() {
  // 1. State danh sách & trạng thái đang tải
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);

  // 2. Gọi loadDrinks() khi mở app
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Cafe Menu</Text>
          {loading ? (
            <ActivityIndicator size="large" style={{ marginTop: 40 }} />
          ) : (
            <FlatList
              data={drinks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.item}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text>⭐ {item.rating.toFixed(1)}  {item.isAvailable ? '✅' : '❌'}</Text>
                </View>
              )}
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: '#fff', borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e5e7eb' },
  name: { fontWeight: '600' },
});
```

📸 **Chụp Câu 2:** Danh sách 9 đồ uống có tên, điểm đánh giá và `✅` / `❌`.

</details>

<details>
<summary><strong>📌 Câu 3: Component <code>DrinkCard</code> + nhấn hiện <code>"Đã chọn: ..."</code></strong></summary>

1. Tạo file `components/DrinkCard.tsx` và dán:

```tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { formatPrice } from '../data/drinks';

export interface Drink {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isAvailable: boolean;
}

export interface DrinkCardProps {
  drink: Drink;
  layout?: 'row' | 'tile';
  onSelect: (id: string) => void;
}

const DrinkCard: React.FC<DrinkCardProps> = ({ drink, layout = 'row', onSelect }) => {
  const isTile = layout === 'tile';

  return (
    <TouchableOpacity
      style={[styles.card, isTile && styles.cardTile]}
      onPress={() => onSelect(drink.id)}
      activeOpacity={0.7}
    >
      {/* Ảnh đồ uống */}
      <Image source={{ uri: drink.image }} style={[styles.image, isTile && styles.imageTile]} />

      {/* Nhãn điểm đánh giá (đè góc ảnh khi dạng lưới) */}
      <Text style={[styles.rating, isTile && styles.ratingTile]}>
        ⭐ {drink.rating.toFixed(1)}
      </Text>

      {/* Thông tin: Tên, Danh mục (ẩn khi tile), Giá + Trạng thái */}
      <View style={[styles.info, isTile && styles.infoTile]}>
        <Text style={styles.name} numberOfLines={isTile ? 1 : undefined}>
          {drink.name}
        </Text>

        {!isTile && <Text style={styles.category}>{drink.category}</Text>}

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{formatPrice(drink.price)}</Text>
          <Text>{drink.isAvailable ? '✅' : '❌'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    width: '100%',
  },
  cardTile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '48.5%',
    padding: 8,
  },
  image: { width: 72, height: 72, borderRadius: 8, backgroundColor: '#eee' },
  imageTile: { width: '100%', height: undefined, aspectRatio: 1, marginBottom: 8 },
  info: { flex: 1, marginLeft: 12 },
  infoTile: { marginLeft: 0 },
  name: { fontSize: 15, fontWeight: '600', color: '#111' },
  category: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  price: { fontSize: 14, fontWeight: '700', color: '#b45309' },
  rating: { fontSize: 13, fontWeight: '600', color: '#374151', marginLeft: 8 },
  ratingTile: {
    position: 'absolute',
    top: 14,
    right: 14,
    marginLeft: 0,
    backgroundColor: 'rgba(0,0,0,0.65)',
    color: '#fff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
  },
});

export default React.memo(DrinkCard);
```

2. Dán vào `App.tsx`:

```tsx
import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DRINKS, Drink, loadDrinks } from './data/drinks';
import DrinkCard from './components/DrinkCard';

export default function App() {
  // 1. State danh sách, đang tải & tên món vừa chọn
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedName, setSelectedName] = useState('');

  // 2. Tải dữ liệu khi mở app
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 3. Lưu tên món vừa chọn khi nhấn vào thẻ
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* 1. Tiêu đề */}
        <Text style={styles.title}>Cafe Menu</Text>

        {/* 2. Dòng Đã chọn */}
        {selectedName !== '' && (
          <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
        )}

        {/* 3. Loading hoặc Danh sách */}
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={drinks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <DrinkCard drink={item} layout="row" onSelect={handleSelect} />
            )}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
});
```

📸 **Chụp Câu 3:** Bấm vào 1 món → chụp thấy `DrinkCard` đầy đủ ảnh/tên/danh mục/giá/⭐/`✅` và dòng `"Đã chọn: ..."`.

</details>

<details>
<summary><strong>📌 Câu 4: Variant của <code>DrinkCard</code> (<code>layout="row"</code> & <code>layout="tile"</code>)</strong></summary>

Giữ nguyên `components/DrinkCard.tsx` (đã có đủ 2 variant `row` và `tile`). Dán vào `App.tsx` để test thử `layout="tile"` (chỉ đổi `layout="tile"` + `numColumns={2}`):

```tsx
import React, { useEffect, useState, useCallback } from 'react';
import { Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DRINKS, Drink, loadDrinks } from './data/drinks';
import DrinkCard from './components/DrinkCard';

export default function App() {
  // 1. State danh sách, đang tải & tên món vừa chọn
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedName, setSelectedName] = useState('');

  // 2. Tải dữ liệu khi mở app
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 3. Lưu tên món vừa chọn khi nhấn vào thẻ
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* 1. Tiêu đề */}
        <Text style={styles.title}>Cafe Menu</Text>

        {/* 2. Dòng Đã chọn */}
        {selectedName !== '' && (
          <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
        )}

        {/* 3. Loading hoặc Danh sách 2 cột (layout="tile") */}
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={drinks}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            renderItem={({ item }) => (
              <DrinkCard drink={item} layout="tile" onSelect={handleSelect} />
            )}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
});
```

📸 **Chụp Câu 4:** Thấy thẻ dạng `tile` (ảnh vuông, nhãn ⭐ đè góc ảnh, tên 1 dòng, đã ẩn danh mục).

</details>

<details>
<summary><strong>📌 Câu 5: Chuyển đổi 1 cột / 2 cột bằng Switch <code>"Dạng lưới"</code></strong></summary>

Dán vào `App.tsx`:

```tsx
import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, Switch, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DRINKS, Drink, loadDrinks } from './data/drinks';
import DrinkCard from './components/DrinkCard';

export default function App() {
  // 1. State danh sách, đang tải, chế độ lưới (1/2 cột) & món vừa chọn
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [isTile, setIsTile] = useState(false);
  const [selectedName, setSelectedName] = useState('');

  // 2. Tải dữ liệu khi mở app
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 3. Lưu tên món vừa chọn
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
  }, []);

  // 4. Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* 1. Tiêu đề */}
        <Text style={styles.title}>Cafe Menu</Text>

        {/* 2. Switch Dạng lưới (1 cột / 2 cột) */}
        <View style={styles.switchRow}>
          <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
          <Switch value={isTile} onValueChange={setIsTile} />
        </View>

        {/* 3. Dòng Đã chọn */}
        {selectedName !== '' && (
          <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
        )}

        {/* 4. Loading hoặc Danh sách */}
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            key={String(numColumns)}
            data={drinks}
            keyExtractor={(item) => item.id}
            numColumns={numColumns}
            columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : undefined}
            renderItem={({ item }) => (
              <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
            )}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
});
```

📸 **Chụp Câu 5:** Bật Switch `"Dạng lưới"`, cuộn xuống cuối thấy món thứ 9 không bị kéo giãn hết chiều ngang.

</details>

<details>
<summary><strong>📌 Câu 6: Refresh danh sách (<code>RefreshControl</code> + nút <code>"Làm mới"</code>)</strong></summary>

Dán vào `App.tsx`:

```tsx
import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, Switch, RefreshControl, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DRINKS, Drink, loadDrinks } from './data/drinks';
import DrinkCard from './components/DrinkCard';

export default function App() {
  // 1. State dữ liệu, loading, refresh, 1/2 cột & món vừa chọn
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isTile, setIsTile] = useState(false);
  const [selectedName, setSelectedName] = useState('');

  // 2. Tải dữ liệu lần đầu
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 3. Làm mới danh sách (giữ nguyên chế độ 1/2 cột)
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks().then((data) => {
      setDrinks(data);
      setRefreshing(false);
    });
  }, []);

  // 4. Lưu tên món vừa chọn
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
  }, []);

  // 5. Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* 1. Tiêu đề */}
        <Text style={styles.title}>Cafe Menu</Text>

        {/* 2. Switch Dạng lưới + Nút Làm mới */}
        <View style={styles.headerRow}>
          <View style={styles.switchRow}>
            <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
            <Switch value={isTile} onValueChange={setIsTile} />
          </View>

          <TouchableOpacity style={styles.btnGray} onPress={handleRefresh}>
            <Text>Làm mới</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Dòng Đã chọn */}
        {selectedName !== '' && (
          <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
        )}

        {/* 4. Loading hoặc Danh sách (có RefreshControl) */}
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            key={String(numColumns)}
            data={drinks}
            keyExtractor={(item) => item.id}
            numColumns={numColumns}
            columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : undefined}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
            renderItem={({ item }) => (
              <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
            )}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  btnGray: { backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
});
```

📸 **Chụp Câu 6:** Bật 2 cột, bấm nút `"Làm mới"` → chụp sau khi refresh vẫn giữ nguyên chế độ 2 cột.

</details>

<details>
<summary><strong>📌 Câu 7: Tìm kiếm đồ uống + nút <code>"Xóa"</code> + <code>ListEmptyComponent</code> (<code>cfapp37</code>)</strong></summary>

Dán vào `App.tsx` (hoặc gõ `cfapp37`):

```tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Switch,
  RefreshControl, TextInput, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DRINKS, Drink, loadDrinks } from './data/drinks';
import DrinkCard from './components/DrinkCard';

export default function App() {
  // 1. State dữ liệu, loading, refresh
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 2. State 1/2 cột, từ khóa tìm kiếm & món vừa chọn
  const [isTile, setIsTile] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [selectedName, setSelectedName] = useState('');

  // 3. Tải dữ liệu lần đầu
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 4. Làm mới danh sách (giữ nguyên chế độ 1/2 cột)
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks().then((data) => {
      setDrinks(data);
      setRefreshing(false);
    });
  }, []);

  // 5. Lưu tên món vừa chọn
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
  }, []);

  // 6. Lọc danh sách theo từ khóa (không phân biệt hoa/thường)
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return q ? drinks.filter((d) => d.name.toLowerCase().includes(q)) : drinks;
  }, [drinks, keyword]);

  // Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* 1. Tiêu đề */}
        <Text style={styles.title}>Cafe Menu</Text>

        {/* 2. Ô tìm kiếm + Nút Xóa */}
        <View style={styles.row}>
          <TextInput
            style={styles.input}
            placeholder="Tìm đồ uống..."
            value={keyword}
            onChangeText={setKeyword}
          />

          <TouchableOpacity style={styles.btnGray} onPress={() => setKeyword('')}>
            <Text>Xóa</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Switch Dạng lưới + Nút Làm mới */}
        <View style={styles.headerRow}>
          <View style={styles.switchRow}>
            <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
            <Switch value={isTile} onValueChange={setIsTile} />
          </View>

          <TouchableOpacity style={styles.btnGray} onPress={handleRefresh}>
            <Text>Làm mới</Text>
          </TouchableOpacity>
        </View>

        {/* 4. Dòng Đã chọn */}
        {selectedName !== '' && (
          <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
        )}

        {/* 5. Loading hoặc Danh sách */}
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            key={String(numColumns)}
            data={filtered}
            keyExtractor={(item) => item.id}
            numColumns={numColumns}
            columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : undefined}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
            ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy đồ uống.</Text>}
            renderItem={({ item }) => (
              <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
            )}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  btnGray: { backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 32, color: '#6b7280', fontSize: 15 },
});
```

📸 **Chụp Câu 7:** Gõ `"trà"` (chụp lọc), gõ `"xyz"` (chụp `"Không tìm thấy đồ uống."`), bấm `"Xóa"` (chụp đủ 9 món).

</details>

<details>
<summary><strong>📌 Câu 8: Điều hướng React Navigation (<code>Home</code> ↔ <code>Detail</code>)</strong></summary>

Dán vào `App.tsx` (chưa cần `store.ts`):

```tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Switch,
  RefreshControl, TextInput, TouchableOpacity, Image, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { DRINKS, Drink, loadDrinks, formatPrice } from './data/drinks';
import DrinkCard from './components/DrinkCard';

type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ==================== MÀN HÌNH HOME ====================
function HomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Home'>) {
  // 1. State dữ liệu, loading, refresh
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 2. State 1/2 cột, tìm kiếm & món vừa chọn
  const [isTile, setIsTile] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [selectedName, setSelectedName] = useState('');

  // 3. Tải dữ liệu lần đầu
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 4. Làm mới danh sách
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks().then((data) => {
      setDrinks(data);
      setRefreshing(false);
    });
  }, []);

  // 5. Lưu tên món vừa chọn & chuyển sang Detail kèm id
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
    navigation.navigate('Detail', { id });
  }, [navigation]);

  // 6. Lọc danh sách theo từ khóa
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return q ? drinks.filter((d) => d.name.toLowerCase().includes(q)) : drinks;
  }, [drinks, keyword]);

  // Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Tiêu đề */}
      <Text style={styles.title}>Cafe Menu</Text>

      {/* 2. Ô tìm kiếm + Nút Xóa */}
      <View style={styles.row}>
        <TextInput style={styles.input} placeholder="Tìm đồ uống..." value={keyword} onChangeText={setKeyword} />

        <TouchableOpacity style={styles.btnGray} onPress={() => setKeyword('')}>
          <Text>Xóa</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Switch Dạng lưới + Nút Làm mới */}
      <View style={styles.headerRow}>
        <View style={styles.switchRow}>
          <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
          <Switch value={isTile} onValueChange={setIsTile} />
        </View>

        <TouchableOpacity style={styles.btnGray} onPress={handleRefresh}>
          <Text>Làm mới</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Dòng Đã chọn */}
      {selectedName !== '' && (
        <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
      )}

      {/* 5. Loading hoặc Danh sách */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          key={String(numColumns)}
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy đồ uống.</Text>}
          renderItem={({ item }) => (
            <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

// ==================== MÀN HÌNH DETAIL ====================
function DetailScreen({ route }: NativeStackScreenProps<RootStackParamList, 'Detail'>) {
  // Đọc id từ route.params & tìm đồ uống trong DRINKS
  const drink = DRINKS.find((d) => d.id === route.params.id);
  if (!drink) return <View style={styles.container}><Text>Không tìm thấy.</Text></View>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: drink.image }} style={styles.detailImg} />
      <Text style={styles.title}>{drink.name}</Text>
      <Text style={styles.detailText}>Danh mục: {drink.category}</Text>
      <Text style={styles.detailText}>Giá: {formatPrice(drink.price)}</Text>
      <Text style={styles.detailText}>Đánh giá: ⭐ {drink.rating.toFixed(1)}</Text>
      <Text style={styles.detailText}>Trạng thái: {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}</Text>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  btnGray: { backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 32, color: '#6b7280', fontSize: 15 },
  detailImg: { width: '100%', height: 220, borderRadius: 12, marginBottom: 12, backgroundColor: '#eee' },
  detailText: { fontSize: 15, marginTop: 6 },
});
```

📸 **Chụp Câu 8:** Bấm 1 món → chụp màn `Detail` đủ 6 thông tin → bấm nút Back quay về `Home` (vẫn còn `"Đã chọn: ..."`).

</details>

<details>
<summary><strong>📌 Câu 9: Redux Toolkit (<code>Provider</code> + nút <code>"Thêm vào giỏ"</code> ↔ <code>"Xóa khỏi giỏ"</code>)</strong></summary>

1. Tạo file `store.ts` và dán:

```ts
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
```

2. Dán vào `App.tsx`:

```tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Switch,
  RefreshControl, TextInput, TouchableOpacity, Image, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { DRINKS, Drink, loadDrinks, formatPrice } from './data/drinks';
import DrinkCard from './components/DrinkCard';
import { store, RootState, addToCart, removeFromCart } from './store';

type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ==================== MÀN HÌNH HOME ====================
function HomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Home'>) {
  // 1. State dữ liệu, loading, refresh
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 2. State 1/2 cột, tìm kiếm & món vừa chọn
  const [isTile, setIsTile] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [selectedName, setSelectedName] = useState('');

  // 3. Tải dữ liệu lần đầu
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // 4. Làm mới danh sách
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks().then((data) => {
      setDrinks(data);
      setRefreshing(false);
    });
  }, []);

  // 5. Lưu tên món vừa chọn & chuyển sang Detail kèm id
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
    navigation.navigate('Detail', { id });
  }, [navigation]);

  // 6. Lọc danh sách theo từ khóa
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return q ? drinks.filter((d) => d.name.toLowerCase().includes(q)) : drinks;
  }, [drinks, keyword]);

  // Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Tiêu đề */}
      <Text style={styles.title}>Cafe Menu</Text>

      {/* 2. Ô tìm kiếm + Nút Xóa */}
      <View style={styles.row}>
        <TextInput style={styles.input} placeholder="Tìm đồ uống..." value={keyword} onChangeText={setKeyword} />

        <TouchableOpacity style={styles.btnGray} onPress={() => setKeyword('')}>
          <Text>Xóa</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Switch Dạng lưới + Nút Làm mới */}
      <View style={styles.headerRow}>
        <View style={styles.switchRow}>
          <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
          <Switch value={isTile} onValueChange={setIsTile} />
        </View>

        <TouchableOpacity style={styles.btnGray} onPress={handleRefresh}>
          <Text>Làm mới</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Dòng Đã chọn */}
      {selectedName !== '' && (
        <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
      )}

      {/* 5. Loading hoặc Danh sách */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          key={String(numColumns)}
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy đồ uống.</Text>}
          renderItem={({ item }) => (
            <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

// ==================== MÀN HÌNH DETAIL ====================
function DetailScreen({ route }: NativeStackScreenProps<RootStackParamList, 'Detail'>) {
  // 1. Đọc id từ route.params & tìm đồ uống trong DRINKS
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);

  // 2. Kết nối Redux: kiểm tra món đã có trong giỏ chưa
  const dispatch = useDispatch();
  const inCart = useSelector((s: RootState) => s.cart.items.some((i) => i.id === id));

  if (!drink) return <View style={styles.container}><Text>Không tìm thấy.</Text></View>;

  return (
    <View style={styles.container}>
      {/* Ảnh & Thông tin chi tiết */}
      <Image source={{ uri: drink.image }} style={styles.detailImg} />

      <Text style={styles.title}>{drink.name}</Text>
      <Text style={styles.detailText}>Danh mục: {drink.category}</Text>
      <Text style={styles.detailText}>Giá: {formatPrice(drink.price)}</Text>
      <Text style={styles.detailText}>Đánh giá: ⭐ {drink.rating.toFixed(1)}</Text>
      <Text style={styles.detailText}>Trạng thái: {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}</Text>

      {/* Nút Thêm / Xóa khỏi giỏ */}
      <TouchableOpacity
        style={[styles.btn, { marginTop: 16, alignSelf: 'flex-start' }, inCart && styles.btnDanger]}
        onPress={() => dispatch(inCart ? removeFromCart(drink.id) : addToCart(drink))}
      >
        <Text style={styles.btnText}>{inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  btn: { backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnDanger: { backgroundColor: '#dc2626' },
  btnText: { color: '#fff', fontWeight: '600' },
  btnGray: { backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 32, color: '#6b7280', fontSize: 15 },
  detailImg: { width: '100%', height: 220, borderRadius: 12, marginBottom: 12, backgroundColor: '#eee' },
  detailText: { fontSize: 15, marginTop: 6 },
});
```

📸 **Chụp Câu 9:** Vào `Detail`, bấm `"Thêm vào giỏ"` → chụp nút đổi thành `"Xóa khỏi giỏ"`.

</details>

<details>
<summary><strong>📌 Câu 10: Giỏ hàng & Selector (<code>selectCartCount</code>, <code>selectCartTotal</code>)</strong></summary>

Dán vào `App.tsx`:

```tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Switch,
  RefreshControl, TextInput, TouchableOpacity, Image, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { DRINKS, Drink, loadDrinks, formatPrice } from './data/drinks';
import DrinkCard from './components/DrinkCard';
import {
  store, RootState, addToCart, removeFromCart, increaseQty, decreaseQty,
  selectCartCount, selectCartTotal,
} from './store';

type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ==================== MÀN HÌNH HOME ====================
function HomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Home'>) {
  // 1. State dữ liệu, loading, refresh & lỗi tải dữ liệu
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 2. State 1/2 cột, tìm kiếm & món vừa chọn
  const [isTile, setIsTile] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [selectedName, setSelectedName] = useState('');

  // 3. Đọc tổng số món trong giỏ từ Redux
  const cartCount = useSelector(selectCartCount);

  // 4. Hàm tải dữ liệu chung (có bắt lỗi .catch)
  const fetchDrinks = useCallback((isRefresh = false) => {
    setError(null);
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    loadDrinks()
      .then((data) => setDrinks(data))
      .catch((e: any) => setError(e?.message || 'Không thể tải danh sách đồ uống.'))
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  // Tải dữ liệu lần đầu
  useEffect(() => {
    fetchDrinks(false);
  }, [fetchDrinks]);

  // 5. Làm mới danh sách (giữ nguyên chế độ 1/2 cột)
  const handleRefresh = useCallback(() => {
    fetchDrinks(true);
  }, [fetchDrinks]);

  // 6. Lưu tên món vừa chọn & chuyển sang Detail kèm id
  const handleSelect = useCallback((id: string) => {
    const found = DRINKS.find((d) => d.id === id);
    if (found) setSelectedName(found.name);
    navigation.navigate('Detail', { id });
  }, [navigation]);

  // 7. Lọc danh sách theo từ khóa
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return q ? drinks.filter((d) => d.name.toLowerCase().includes(q)) : drinks;
  }, [drinks, keyword]);

  // Số cột hiện tại cho FlatList
  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header: Tiêu đề + Nút Giỏ hàng */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Cafe Menu</Text>

        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.btnText}>Giỏ hàng ({cartCount})</Text>
        </TouchableOpacity>
      </View>

      {/* 2. Ô tìm kiếm + Nút Xóa */}
      <View style={styles.row}>
        <TextInput style={styles.input} placeholder="Tìm đồ uống..." value={keyword} onChangeText={setKeyword} />

        <TouchableOpacity style={styles.btnGray} onPress={() => setKeyword('')}>
          <Text>Xóa</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Switch Dạng lưới + Nút Làm mới */}
      <View style={styles.headerRow}>
        <View style={styles.switchRow}>
          <Text style={{ marginRight: 8 }}>Dạng lưới</Text>
          <Switch value={isTile} onValueChange={setIsTile} />
        </View>

        <TouchableOpacity style={styles.btnGray} onPress={handleRefresh}>
          <Text>Làm mới</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Dòng Đã chọn */}
      {selectedName !== '' && (
        <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
      )}

      {/* 5. Loading, Báo lỗi (+ Thử lại), hoặc Danh sách */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity style={styles.btn} onPress={() => fetchDrinks(false)}>
            <Text style={styles.btnText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          key={String(numColumns)}
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy đồ uống.</Text>}
          renderItem={({ item }) => (
            <DrinkCard drink={item} layout={isTile ? 'tile' : 'row'} onSelect={handleSelect} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

// ==================== MÀN HÌNH DETAIL ====================
function DetailScreen({ route }: NativeStackScreenProps<RootStackParamList, 'Detail'>) {
  // 1. Đọc id từ route.params & tìm đồ uống trong DRINKS
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);

  // 2. Kết nối Redux: kiểm tra món đã có trong giỏ chưa
  const dispatch = useDispatch();
  const inCart = useSelector((s: RootState) => s.cart.items.some((i) => i.id === id));

  if (!drink) return <View style={styles.container}><Text>Không tìm thấy.</Text></View>;

  return (
    <View style={styles.container}>
      {/* Ảnh & Thông tin chi tiết */}
      <Image source={{ uri: drink.image }} style={styles.detailImg} />

      <Text style={styles.title}>{drink.name}</Text>
      <Text style={styles.detailText}>Danh mục: {drink.category}</Text>
      <Text style={styles.detailText}>Giá: {formatPrice(drink.price)}</Text>
      <Text style={styles.detailText}>Đánh giá: ⭐ {drink.rating.toFixed(1)}</Text>
      <Text style={styles.detailText}>Trạng thái: {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}</Text>

      {/* Nút Thêm / Xóa khỏi giỏ */}
      <TouchableOpacity
        style={[styles.btn, { marginTop: 16, alignSelf: 'flex-start' }, inCart && styles.btnDanger]}
        onPress={() => dispatch(inCart ? removeFromCart(drink.id) : addToCart(drink))}
      >
        <Text style={styles.btnText}>{inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}</Text>
      </TouchableOpacity>
    </View>
  );
}

// ==================== MÀN HÌNH CART ====================
function CartScreen() {
  // Đọc danh sách món & tổng tiền từ Redux Store
  const items = useSelector((s: RootState) => s.cart.items);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      {/* Danh sách món trong giỏ */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Giỏ hàng trống.</Text>}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            {/* Tên & Giá x Số lượng */}
            <View style={{ flex: 1 }}>
              <Text style={styles.cartName}>{item.name}</Text>
              <Text>{formatPrice(item.price)} × {item.qty}</Text>
            </View>

            {/* Nút - / + / Xóa */}
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => dispatch(decreaseQty(item.id))}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyNum}>{item.qty}</Text>

              <TouchableOpacity style={styles.qtyBtn} onPress={() => dispatch(increaseQty(item.id))}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btnGray} onPress={() => dispatch(removeFromCart(item.id))}>
                <Text>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Tổng tiền */}
      <Text style={styles.total}>Tổng: {formatPrice(total)}</Text>
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Giỏ hàng' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', color: '#111' },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  btn: { backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnDanger: { backgroundColor: '#dc2626' },
  btnText: { color: '#fff', fontWeight: '600' },
  btnGray: { backgroundColor: '#e5e7eb', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  selected: { marginBottom: 8, color: '#1d4ed8', fontWeight: '600' },
  columnWrapper: { justifyContent: 'space-between' },
  errorBox: { alignItems: 'center', marginTop: 32, gap: 10 },
  errorText: { color: '#dc2626', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  empty: { textAlign: 'center', marginTop: 32, color: '#6b7280', fontSize: 15 },
  detailImg: { width: '100%', height: 220, borderRadius: 12, marginBottom: 12, backgroundColor: '#eee' },
  detailText: { fontSize: 15, marginTop: 6 },
  cartItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e5e7eb' },
  cartName: { fontSize: 15, fontWeight: '600' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: { backgroundColor: '#e5e7eb', width: 28, height: 28, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 16, fontWeight: '700' },
  qtyNum: { minWidth: 20, textAlign: 'center', fontWeight: '600' },
  total: { fontSize: 18, fontWeight: '700', paddingVertical: 12, borderTopWidth: 1, borderColor: '#e5e7eb' },
});
```

📸 **Chụp Câu 10:**

1. Ở `Home` thấy nút `"Giỏ hàng (N)"` tự tăng khi thêm món.
2. Bấm vào `"Giỏ hàng (N)"` → chụp màn `Cart` hiện danh sách món + dòng `"Tổng: ...đ"`.
3. Xóa hết món → chụp dòng `"Giỏ hàng trống."`.

</details>
