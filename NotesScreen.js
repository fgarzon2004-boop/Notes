import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

export default function NotesScreen({
  notes,
  profile,
  onAddNote,
  onEditNote,
  onDeleteNote,
  onOpenTrash,
  onEditProfile,
  onLogout,
}) {
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  function openNew() {
    setEditingId(null);
    setTitle('');
    setBody('');
    setModalVisible(true);
  }

  function openEdit(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setModalVisible(true);
  }

  function handleDelete(id) {
    Alert.alert('Delete note', 'Move this note to Delete history?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDeleteNote(id) },
    ]);
  }

  function handleSave() {
    if (!title.trim() && !body.trim()) {
      setModalVisible(false);
      return;
    }
    if (editingId) {
      onEditNote(editingId, title.trim(), body.trim());
    } else {
      onAddNote(title.trim(), body.trim());
    }
    setModalVisible(false);
  }

  const filtered = notes
    .filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.body.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.updated - a.updated);

  const initial = profile?.displayName?.trim().charAt(0).toUpperCase() || '?';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.profileRow} onPress={onEditProfile}>
          <View style={[styles.avatar, { backgroundColor: profile?.color || '#8A8578' }]}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>Notes</Text>
            <Text style={styles.headerSubtitle}>{profile?.displayName || 'Set up profile'}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={onOpenTrash}>
            <Text style={styles.linkText}>History</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onLogout}>
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search notes..."
        placeholderTextColor="#8A8578"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyBig}>
              {search ? 'No matches' : 'No notes yet'}
            </Text>
            <Text style={styles.emptySmall}>
              {search ? 'Try a different search.' : 'Tap + to add your first note.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => openEdit(item)}>
            <View style={styles.cardTab} />
            <Text style={styles.cardTitle}>{item.title || 'Untitled'}</Text>
            <Text style={styles.cardBody} numberOfLines={3}>
              {item.body}
            </Text>
            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardDate}>
                  Created {new Date(item.createdAt).toLocaleDateString()}
                </Text>
                {item.updated !== item.createdAt && (
                  <Text style={styles.cardDateSmall}>
                    Edited {new Date(item.updated).toLocaleDateString()}
                  </Text>
                )}
              </View>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={openNew}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalCard}>
            <TextInput
              style={styles.modalTitleInput}
              placeholder="Title"
              placeholderTextColor="#8A8578"
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              style={styles.modalBodyInput}
              placeholder="Write your note..."
              placeholderTextColor="#8A8578"
              multiline
              value={body}
              onChangeText={setBody}
            />
            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSaveBtn} onPress={handleSave}>
                <Text style={styles.modalSaveText}>Save note</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F0', paddingHorizontal: 20, paddingTop: 55 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#22252B' },
  headerSubtitle: { fontSize: 12, color: '#8A8578', marginTop: 1 },
  headerActions: { alignItems: 'flex-end' },
  linkText: { color: '#22252B', fontSize: 13, fontWeight: '600', marginBottom: 8 },
  logoutText: { color: '#C4544B', fontSize: 13, fontWeight: '600' },
  search: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D3',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 14,
    color: '#22252B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D3',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  cardTab: {
    position: 'absolute',
    top: -5,
    left: 16,
    width: 28,
    height: 10,
    backgroundColor: '#F2B705',
    borderRadius: 3,
  },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#22252B', marginTop: 6, marginBottom: 4 },
  cardBody: { fontSize: 14, color: '#4B4E56', lineHeight: 20 },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 10,
  },
  cardDate: { fontSize: 12, color: '#8A8578' },
  cardDateSmall: { fontSize: 11, color: '#B5B0A2', marginTop: 1 },
  deleteText: { fontSize: 13, color: '#C4544B', fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: 80 },
  emptyBig: { fontSize: 18, fontWeight: '700', color: '#22252B', marginBottom: 4 },
  emptySmall: { fontSize: 14, color: '#8A8578' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#22252B',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  fabText: { color: '#FAF7F0', fontSize: 30, marginTop: -2 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(34,37,43,0.45)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalCard: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20 },
  modalTitleInput: { fontSize: 18, fontWeight: '700', color: '#22252B', marginBottom: 10 },
  modalBodyInput: { fontSize: 15, color: '#22252B', minHeight: 140, textAlignVertical: 'top' },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#E7E1D3',
    paddingTop: 14,
  },
  modalCancelBtn: { paddingVertical: 10, paddingHorizontal: 16 },
  modalCancelText: { color: '#8A8578', fontSize: 14 },
  modalSaveBtn: {
    backgroundColor: '#22252B',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginLeft: 10,
  },
  modalSaveText: { color: '#FAF7F0', fontSize: 14, fontWeight: '600' },
});
