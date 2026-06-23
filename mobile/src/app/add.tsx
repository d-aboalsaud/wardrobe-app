import { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { File, Paths } from 'expo-file-system';
import { useRouter } from 'expo-router';

import { createItem, type ItemStatus } from '@/db/database';

const STATUS_OPTIONS: { value: ItemStatus; label: string }[] = [
  { value: 'AVAILABLE', label: 'Available' },
  { value: 'IN_WASH', label: 'In the wash' },
  { value: 'PACKED', label: 'Packed' },
];

const WARMTH_OPTIONS = [
  { value: 1, label: '1 - Lightest' },
  { value: 2, label: '2 - Light' },
  { value: 3, label: '3 - Medium' },
  { value: 4, label: '4 - Heavy' },
  { value: 5, label: '5 - Heaviest' },
];

export default function AddItemScreen() {
  const router = useRouter();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [type, setType] = useState('');
  const [color, setColor] = useState('');
  const [brand, setBrand] = useState('');
  const [occasionTags, setOccasionTags] = useState('');
  const [status, setStatus] = useState<ItemStatus>('AVAILABLE');
  const [warmthLevel, setWarmthLevel] = useState<number | null>(null);
  const [standalone, setStandalone] = useState(false);
  const [saving, setSaving] = useState(false);

  async function pickFromCamera() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Camera permission needed', 'Enable camera access in Settings to take a photo.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  async function pickFromLibrary() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photos permission needed', 'Enable photo library access in Settings to choose a photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  async function handleSave() {
    if (!photoUri || !type.trim()) {
      Alert.alert('Missing info', 'A photo and a type are required.');
      return;
    }
    setSaving(true);
    try {
      const ext = photoUri.split('.').pop() || 'jpg';
      const filename = `${Date.now()}.${ext}`;
      const destFile = new File(Paths.document, filename);
      await new File(photoUri).copy(destFile);

      createItem({
        type: type.trim(),
        photo: destFile.uri,
        color: color.trim() || null,
        brand: brand.trim() || null,
        occasionTags: occasionTags.trim() || null,
        status,
        warmthLevel,
        standalone,
      });

      setPhotoUri(null);
      setType('');
      setColor('');
      setBrand('');
      setOccasionTags('');
      setStatus('AVAILABLE');
      setWarmthLevel(null);
      setStandalone(false);

      router.push('/');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Photo *</Text>
      {photoUri ? <Image source={{ uri: photoUri }} style={styles.preview} /> : null}
      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={pickFromCamera}>
          <Text style={styles.buttonText}>Take photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonSecondary} onPress={pickFromLibrary}>
          <Text style={styles.buttonSecondaryText}>Choose existing</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Type *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. T-shirt, trousers, thobe"
        value={type}
        onChangeText={setType}
      />

      <Text style={styles.label}>Color</Text>
      <TextInput style={styles.input} value={color} onChangeText={setColor} />

      <Text style={styles.label}>Brand</Text>
      <TextInput style={styles.input} value={brand} onChangeText={setBrand} />

      <Text style={styles.label}>Occasion tags</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. casual, work, mosque"
        value={occasionTags}
        onChangeText={setOccasionTags}
      />

      <Text style={styles.label}>Status</Text>
      <View style={styles.chipRow}>
        {STATUS_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.chip, status === opt.value && styles.chipSelected]}
            onPress={() => setStatus(opt.value)}>
            <Text style={status === opt.value ? styles.chipTextSelected : styles.chipText}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Warmth / breathability</Text>
      <View style={styles.chipRow}>
        {WARMTH_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.chip, warmthLevel === opt.value && styles.chipSelected]}
            onPress={() => setWarmthLevel(warmthLevel === opt.value ? null : opt.value)}>
            <Text style={warmthLevel === opt.value ? styles.chipTextSelected : styles.chipText}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.switchRow}>
        <Switch value={standalone} onValueChange={setStandalone} />
        <Text style={styles.switchLabel}>
          This is a complete outfit on its own (e.g. thobe, dress, abaya)
        </Text>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={saving}>
        <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save item'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 4, paddingBottom: 48 },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  row: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  button: { backgroundColor: '#208AEF', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  buttonText: { color: 'white', fontWeight: '600' },
  buttonSecondary: {
    borderWidth: 1,
    borderColor: '#208AEF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  buttonSecondaryText: { color: '#208AEF', fontWeight: '600' },
  preview: { width: 160, height: 160, borderRadius: 8, marginBottom: 8, backgroundColor: '#eee' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  chipSelected: { backgroundColor: '#208AEF', borderColor: '#208AEF' },
  chipText: { color: '#333' },
  chipTextSelected: { color: 'white' },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 16 },
  switchLabel: { flex: 1 },
  saveButton: {
    backgroundColor: 'black',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: { color: 'white', fontWeight: '600', fontSize: 16 },
});
