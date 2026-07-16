import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';

export default function TrashScreen({ trash, onRestore, onDeleteForever, onEmptyTrash, onBack }) {
  const sorted = [...trash].sort((a, b) => b.deletedAt - a.deletedAt);

  function confirmEmpty() {
    if (sorted.length === 0) return;
    Alert.alert('Empty trash', 'Permanently delete all these notes?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Empty trash', style: 'destructive', onPress: onEmptyTrash },
    ]);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Delete history</Text>
        <TouchableOpacity onPress={confirmEmpty}>
          <Text style={styles.emptyText}>Empty</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyBig}>Nothing deleted</Text>
            <Text style={styles.emptySmall}>Deleted notes will show up here.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title || 'Untitled'}</Text>
            <Text style={styles.cardBody} numberOfLines={2}>
              {item.body}
            </Text>
            <Text style={styles.cardDate}>
              Deleted {new Date(item.deletedAt).toLocaleDateString()}
            </Text>
            <View style={styles.cardActions}>
              <TouchableOpacity onPress={() => onRestore(item.id)}>
                <Text style={styles.restoreText}>Restore</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDeleteForever(item.id)}>
                <Text style={styles.deleteForeverText}>Delete forever</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F0', paddingHorizontal: 20, paddingTop: 55 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  backText: { color: '#8A8578', fontSize: 15 },
  title: { fontSize: 18, fontWeight: '700', color: '#22252B' },
  emptyText: { color: '#C4544B', fontSize: 14, fontWeight: '600' },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D3',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#22252B', marginBottom: 4 },
  cardBody: { fontSize: 14, color: '#4B4E56', lineHeight: 20, marginBottom: 8 },
  cardDate: { fontSize: 12, color: '#8A8578', marginBottom: 10 },
  cardActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 18 },
  restoreText: { color: '#7FB069', fontSize: 13, fontWeight: '600', marginRight: 18 },
  deleteForeverText: { color: '#C4544B', fontSize: 13, fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: 80 },
  emptyBig: { fontSize: 18, fontWeight: '700', color: '#22252B', marginBottom: 4 },
  emptySmall: { fontSize: 14, color: '#8A8578' },
});
