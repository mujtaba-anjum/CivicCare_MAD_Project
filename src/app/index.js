import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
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
import { useSession } from '../context/SessionContext';
import { ADMIN_EMAIL, SAMPLE_USERS } from '../data/sampleData';
import { colors, radius, shadow, spacing } from '../theme/theme';

// Three short value points shown under the logo.
const HIGHLIGHTS = [
  { icon: 'bullhorn-outline', text: 'Report a local problem in seconds' },
  { icon: 'progress-check', text: 'Track its status until it is fixed' },
  { icon: 'office-building-outline', text: 'The society office handles every report' },
];

// First screen (route "/") when nobody is logged in. Login and Register share one screen.
export default function LoginScreen() {
  const { setUser } = useSession();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit() {
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      Alert.alert('Missing details', 'Please fill in all the boxes.');
      return;
    }

    // The office email opens All Reports; any other email signs in as a resident.
    const isAdmin = email.trim().toLowerCase() === ADMIN_EMAIL;
    const user = isAdmin
      ? SAMPLE_USERS.admin
      : { ...SAMPLE_USERS.resident, name: isRegister ? name.trim() : SAMPLE_USERS.resident.name };

    setUser(user);
    router.replace(isAdmin ? '/all-reports' : '/my-reports');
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

        <View style={styles.highlights}>
          {HIGHLIGHTS.map((item) => (
            <View key={item.text} style={styles.highlightRow}>
              <MaterialCommunityIcons name={item.icon} size={20} color={colors.primaryDeep} />
              <Text style={styles.highlightText}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{isRegister ? 'Create account' : 'Welcome back'}</Text>

          {isRegister && (
            <FormField
              label="Full name"
              placeholder="e.g. Sara Malik"
              value={name}
              onChangeText={setName}
            />
          )}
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
          />

          <AppButton
            title={isRegister ? 'Register' : 'Login'}
            icon={isRegister ? 'person-add-outline' : 'log-in-outline'}
            onPress={handleSubmit}
            style={styles.submit}
          />

          <Pressable onPress={() => setIsRegister(!isRegister)} style={styles.switch}>
            <Text style={styles.switchText}>
              {isRegister ? 'Already have an account? Login' : 'New here? Create an account'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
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
  highlights: {
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  highlightText: {
    flex: 1,
    fontSize: 13.5,
    color: colors.text,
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
