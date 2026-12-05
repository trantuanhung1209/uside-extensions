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
