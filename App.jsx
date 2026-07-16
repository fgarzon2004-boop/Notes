import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './LoginScreen';
import ProfileSetupScreen from './ProfileSetupScreen';
import NotesScreen from './NotesScreen';
import TrashScreen from './TrashScreen';

export default function App() {
  const [username, setUsername] = useState(null);
  const [profile, setProfile] = useState(null);
  const [screen, setScreen] = useState('login'); // login | profileSetup | notes | trash | profileEdit
  const [notes, setNotes] = useState([]);
  const [trash, setTrash] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (username) loadUserData(username);
  }, [username]);

  async function loadUserData(user) {
    setLoading(true);
    try {
      const notesRaw = await AsyncStorage.getItem(`notes:${user.toLowerCase()}`);
      const trashRaw = await AsyncStorage.getItem(`trash:${user.toLowerCase()}`);
      const profileRaw = await AsyncStorage.getItem(`profile:${user.toLowerCase()}`);
      setNotes(notesRaw ? JSON.parse(notesRaw) : []);
      setTrash(trashRaw ? JSON.parse(trashRaw) : []);
      setProfile(profileRaw ? JSON.parse(profileRaw) : null);
    } finally {
      setLoading(false);
    }
  }

  async function persistNotes(user, next) {
    setNotes(next);
    await AsyncStorage.setItem(`notes:${user.toLowerCase()}`, JSON.stringify(next));
  }

  async function persistTrash(user, next) {
    setTrash(next);
    await AsyncStorage.setItem(`trash:${user.toLowerCase()}`, JSON.stringify(next));
  }

  function handleLogin(user) {
    setUsername(user);
    setScreen('notes');
  }

  function handleNeedsProfileSetup(user) {
    setUsername(user);
    setScreen('profileSetup');
  }

  function handleProfileDone(savedProfile) {
    setProfile(savedProfile);
    setScreen('notes');
  }

  function handleLogout() {
    setUsername(null);
    setProfile(null);
    setNotes([]);
    setTrash([]);
    setScreen('login');
  }

  function handleAddNote(title, body) {
    const now = Date.now();
    const newNote = { id: now.toString(), title, body, createdAt: now, updated: now };
    persistNotes(username, [newNote, ...notes]);
  }

  function handleEditNote(id, title, body) {
    const next = notes.map((n) =>
      n.id === id ? { ...n, title, body, updated: Date.now() } : n
    );
    persistNotes(username, next);
  }

  function handleDeleteNote(id) {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    persistNotes(username, notes.filter((n) => n.id !== id));
    persistTrash(username, [{ ...note, deletedAt: Date.now() }, ...trash]);
  }

  function handleRestore(id) {
    const note = trash.find((n) => n.id === id);
    if (!note) return;
    const { deletedAt, ...restored } = note;
    persistTrash(username, trash.filter((n) => n.id !== id));
    persistNotes(username, [restored, ...notes]);
  }

  function handleDeleteForever(id) {
    persistTrash(username, trash.filter((n) => n.id !== id));
  }

  function handleEmptyTrash() {
    persistTrash(username, []);
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="dark" />

      {screen === 'login' && (
        <LoginScreen onLogin={handleLogin} onNeedsProfileSetup={handleNeedsProfileSetup} />
      )}

      {screen === 'profileSetup' && (
        <ProfileSetupScreen username={username} onDone={handleProfileDone} />
      )}

      {screen === 'profileEdit' && (
        <ProfileSetupScreen
          username={username}
          existingProfile={profile}
          onDone={handleProfileDone}
          onCancel={() => setScreen('notes')}
        />
      )}

      {screen === 'notes' && loading && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAF7F0' }}>
          <ActivityIndicator color="#22252B" />
        </View>
      )}

      {screen === 'notes' && !loading && (
        <NotesScreen
          notes={notes}
          profile={profile}
          onAddNote={handleAddNote}
          onEditNote={handleEditNote}
          onDeleteNote={handleDeleteNote}
          onOpenTrash={() => setScreen('trash')}
          onEditProfile={() => setScreen('profileEdit')}
          onLogout={handleLogout}
        />
      )}

      {screen === 'trash' && (
        <TrashScreen
          trash={trash}
          onRestore={handleRestore}
          onDeleteForever={handleDeleteForever}
          onEmptyTrash={handleEmptyTrash}
          onBack={() => setScreen('notes')}
        />
      )}
    </View>
  );
}
