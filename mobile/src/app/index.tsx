import { useCallback, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';

import { getAllItems, type ClothingItem } from '@/db/database';

const STATUS_LABELS: Record<string, string> = {
  AVAILABLE: 'Available',
  IN_WASH: 'In the wash',
  PACKED: 'Packed',
};

export default function WardrobeScreen() {
  const [items, setItems] = useState<ClothingItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      setItems(getAllItems());
    }, [])
  );

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>No items yet.</Text>
        <Link href="/add" style={styles.link}>
          Add your first item
        </Link>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.photo }} style={styles.photo} />
          <View style={styles.cardBody}>
            <Text style={styles.type}>{item.type}</Text>
            {(item.color || item.brand) ? (
              <Text style={styles.subtitle}>
                {[item.color, item.brand].filter(Boolean).join(', ')}
              </Text>
            ) : null}
            <Text style={styles.status}>{STATUS_LABELS[item.status]}</Text>
            {item.standalone === 1 ? (
              <Text style={styles.standalone}>Standalone outfit</Text>
            ) : null}
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 24 },
  emptyText: { fontSize: 16, color: '#555' },
  link: { color: '#208AEF', fontWeight: '600' },
  list: { padding: 8 },
  card: {
    flex: 1,
    margin: 6,
    borderWidth: 1,
    borderColor: '#e2e2e2',
    borderRadius: 8,
    overflow: 'hidden',
  },
  photo: { width: '100%', height: 140, backgroundColor: '#eee' },
  cardBody: { padding: 8 },
  type: { fontWeight: '600', fontSize: 15 },
  subtitle: { color: '#666', fontSize: 13 },
  status: { fontSize: 12, color: '#208AEF', marginTop: 2 },
  standalone: { fontSize: 11, color: '#999', marginTop: 2 },
});
