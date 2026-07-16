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
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from './firebaseConfig';

function usernameToEmail(username) {
  return `${username.toLowerCase()}@notes-app.local`;
}

export default function LoginScreen({ onLogin, onNeedsProfileSetup }) {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit() {
    const user = username.trim();
    if (!user || !password) {
      Alert.alert('Missing info', 'Please enter a username and password.');
      return;
    }

    const email = usernameToEmail(user);
    setBusy(true);
    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
        onNeedsProfileSetup(user);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        onLogin(user);
      }
    } catch (e) {
      Alert.alert('Something went wrong', firebaseErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  function firebaseErrorMessage(e) {
    switch (e.code) {
      case 'auth/email-already-in-use':
        return 'That username is already taken.';
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
        return 'Wrong password. Please try again.';
      case 'auth/user-not-found':
        return 'No account found. Try creating an account instead.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid username.';
      default:
        return 'Please try again.';
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Notes</Text>
      <Text style={styles.subtitle}>
        {mode === 'login' ? 'Log in to continue' : 'Create an account'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#8A8578"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

      <View style={styles.passwordRow}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#8A8578"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity
          style={styles.showBtn}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={styles.showBtnText}>{showPassword ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={busy}>
        <Text style={styles.buttonText}>
          {busy ? 'Please wait...' : mode === 'login' ? 'Log In' : 'Sign Up'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.switchModeBtn}
        onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}
      >
        <Text style={styles.switchModeText}>
          {mode === 'login'
            ? "Don't have an account? Sign up"
            : 'Already have an account? Log in'}
        </Text>
      </TouchableOpacity>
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
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#22252B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#8A8578',
    marginBottom: 28,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D3',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
    color: '#22252B',
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D3',
    borderRadius: 10,
    marginBottom: 12,
    paddingRight: 6,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#22252B',
  },
  showBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  showBtnText: {
    color: '#8A8578',
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#22252B',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FAF7F0',
    fontSize: 16,
    fontWeight: '600',
  },
  switchModeBtn: {
    marginTop: 18,
    alignItems: 'center',
  },
  switchModeText: {
    color: '#8A8578',
    fontSize: 14,
  },
});
