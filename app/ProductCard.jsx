import React from 'react';
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProductCard({
  productName,
  price,
  imageUri,
  onPressBuy,
}) {
  const formattedPrice = typeof price === 'number' ? `$${price.toFixed(2)}` : price;

  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <Text style={styles.productName}>{productName}</Text>
      <Text style={styles.price}>{formattedPrice}</Text>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.favoriteButton} activeOpacity={0.8}>
          <Text style={styles.heartIcon}>♥</Text>
        </TouchableOpacity>
        <View style={styles.buyButtonWrapper}>
          <Button title="Buy Now" onPress={onPressBuy} color="#2563eb" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 14,
  },
  productName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  price: {
    fontSize: 18,
    color: '#2563eb',
    marginBottom: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  favoriteButton: {
    width: 48,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 22,
    color: '#ef4444',
  },
  buyButtonWrapper: {
    flex: 1,
  },
});
