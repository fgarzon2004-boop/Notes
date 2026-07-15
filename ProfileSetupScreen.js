import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AVATAR_COLORS = ['#F2B705', '#6FA8DC', '#C4544B', '#7FB069', '#B48EAD', '#8A8578'];

export default function ProfileSetupScreen({ username, existingProfile, onDone, onCancel }) {
  const [displayName, setDisplayName] = useState(existingProfile?.displayName || username);
  const [color, setColor] = useState(existingProfile?.color || AVATAR_COLORS[0]);
  const [busy, setBusy] = useState(false);

  async function handleSave() {
    const name = displayName.trim();
    if (!name) {
      Alert.alert('Missing name', 'Please enter a display name.');
      return;
    }
    setBusy(true);
    try {
      const profile = { displayName: name, color };
      await AsyncStorage.setItem(`profile:${username.toLowerCase()}`, JSON.stringify(profile));
      onDone(profile);
    } catch (e) {
      Alert.alert('Could not save profile', 'Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const initial = displayName.trim().charAt(0).toUpperCase() || '?';

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Set up your profile</Text>
      <Text style={styles.subtitle}>This just personalizes your notes app.</Text>

      <View style={[styles.avatar, { backgroundColor: color }]}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <Text style={styles.label}>Display name</Text>
      <TextInput
        style={styles.input}
        placeholder="Your name"
        placeholderTextColor="#8A8578"
        value={displayName}
        onChangeText={setDisplayName}
      />

      <Text style={styles.label}>Avatar color</Text>
      <View style={styles.swatchRow}>
        {AVATAR_COLORS.map((c) => (
          <TouchableOpacity
            key={c}
            style={[
              styles.swatch,
              { backgroundColor: c },
              c === color && styles.swatchSelected,
            ]}
            onPress={() => setColor(c)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave} disabled={busy}>
        <Text style={styles.buttonText}>{busy ? 'Saving...' : 'Save profile'}</Text>
      </TouchableOpacity>

      {onCancel && (
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F0',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  title: { fontSize: 26, fontWeight: '700', color: '#22252B', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#8A8578', marginBottom: 24 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  avatarText: { fontSize: 30, fontWeight: '700', color: '#FFFFFF' },
  label: { fontSize: 13, fontWeight: '600', color: '#8A8578', marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D3',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#22252B',
  },
  swatchRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  swatch: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  swatchSelected: { borderColor: '#22252B' },
  button: {
    backgroundColor: '#22252B',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#FAF7F0', fontSize: 16, fontWeight: '600' },
  cancelBtn: { marginTop: 16, alignItems: 'center' },
  cancelText: { color: '#8A8578', fontSize: 14 },
});
