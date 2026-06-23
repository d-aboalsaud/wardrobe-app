import { Tabs } from 'expo-router';
import { useEffect } from 'react';

import { initDb } from '@/db/database';

export default function RootLayout() {
  useEffect(() => {
    initDb();
  }, []);

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Wardrobe' }} />
      <Tabs.Screen name="add" options={{ title: 'Add item' }} />
      <Tabs.Screen name="today" options={{ title: 'Today' }} />
    </Tabs>
  );
}
