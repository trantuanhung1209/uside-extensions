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
