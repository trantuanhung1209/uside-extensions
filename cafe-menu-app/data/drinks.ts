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
