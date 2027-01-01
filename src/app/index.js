import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import FormField from '../components/FormField';
import Popup from '../components/Popup';
import RoleToggle from '../components/RoleToggle';
import { useSession } from '../context/SessionContext';
import { colors, radius, shadow, spacing } from '../theme/theme';

export default function LoginScreen() {
  const { login, user, initializing } = useSession();
  const { registered } = useLocalSearchParams();
  const [role, setRole] = useState('resident');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [popup, setPopup] = useState('');

  useEffect(() => {
    if (!initializing && user) {
      router.replace(user.role === 'admin' ? '/all-reports' : '/my-reports');
    }
  }, [initializing, user]);

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      setPopup('Please enter your email and password.');
      return;
    }

    setSubmitting(true);
    const result = await login(email, password, role);
    setSubmitting(false);

    if (!result.ok) {
      setPopup(result.error);
      return;
    }

    router.replace(result.user.role === 'admin' ? '/all-reports' : '/my-reports');
  }

  if (initializing || user) {
    return (
      <View style={[styles.flex, styles.center]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <MaterialCommunityIcons name="home-city" size={34} color={colors.primaryText} />
          </View>
          <Text style={styles.title}>CivicCare</Text>
          <Text style={styles.subtitle}>Your society, reported and resolved.</Text>
        </View>

        {registered ? (
          <View style={styles.banner}>
            <MaterialCommunityIcons name="check-circle" size={18} color={colors.mintText} />
            <Text style={styles.bannerText}>Account created. Please log in to continue.</Text>
          </View>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Login to continue</Text>

          <Text style={styles.label}>I am a</Text>
          <RoleToggle value={role} onChange={setRole} />

          <FormField
            label="Email"
            placeholder="you@example.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <FormField
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            returnKeyType="go"
            onSubmitEditing={handleLogin}
          />

          <AppButton
            title={
              submitting
                ? 'Logging in...'
                : role === 'admin'
                  ? 'Login as Society Admin'
                  : 'Login as Resident'
            }
            icon="log-in-outline"
            onPress={submitting ? undefined : handleLogin}
            style={styles.submit}
          />

          <Pressable onPress={() => router.push('/register')} style={styles.switch}>
            <Text style={styles.switchText}>New here? Create an account</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Popup message={popup} title="Login" onClose={() => setPopup('')} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoBadge: {
    width: 76,
    height: 76,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.primaryText,
    marginTop: spacing.md,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.mint,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  bannerText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.mintText,
  },
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.lg,
    ...shadow,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 6,
  },
  submit: {
    marginTop: spacing.sm,
  },
  switch: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  switchText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primaryText,
  },
});
