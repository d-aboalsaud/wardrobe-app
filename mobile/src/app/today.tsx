import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';

import { getSuggestion, JEDDAH, type Suggestion } from '@/lib/suggestion';

type State =
  | { status: 'loading' }
  | { status: 'done'; result: Suggestion }
  | { status: 'error'; message: string };

export default function TodayScreen() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    async function run() {
      let coords: { lat: number; lon: number } = JEDDAH;
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status === 'granted') {
          const position = await Location.getCurrentPositionAsync({});
          coords = { lat: position.coords.latitude, lon: position.coords.longitude };
        }
      } catch {
        // fall back to Jeddah
      }

      try {
        const result = await getSuggestion(coords.lat, coords.lon);
        if (!cancelled) setState({ status: 'done', result });
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Something went wrong';
          setState({ status: 'error', message });
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === 'loading') {
    return (
      <View style={styles.center}>
        <Text>Checking today&apos;s weather...</Text>
      </View>
    );
  }

  if (state.status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Couldn&apos;t load a suggestion: {state.message}</Text>
      </View>
    );
  }

  const { temperature, items, note } = state.result;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What to wear today</Text>
      <Text style={styles.subtitle}>Current temperature: {Math.round(temperature)}°C</Text>

      {items.length === 0 ? (
        <Text style={styles.note}>{note}</Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.photo }} style={styles.photo} />
              <View style={styles.cardBody}>
                <Text style={styles.type}>{item.type}</Text>
                {item.color ? <Text style={styles.color}>{item.color}</Text> : null}
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  subtitle: { color: '#666', marginBottom: 16 },
  note: { fontSize: 15, color: '#333' },
  error: { color: '#c0392b' },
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
  color: { color: '#666', fontSize: 13 },
});
