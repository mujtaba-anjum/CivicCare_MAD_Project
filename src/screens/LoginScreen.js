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
import { ADMIN_EMAIL, SAMPLE_USERS } from '../data/sampleData';
import { colors, radius, spacing } from '../theme/theme';

export default function LoginScreen({ navigation }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit() {
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      Alert.alert('Missing details', 'Please fill in all the boxes.');
      return;
    }

    const isAdmin = email.trim().toLowerCase() === ADMIN_EMAIL;
    const user = isAdmin
      ? SAMPLE_USERS.admin
      : { ...SAMPLE_USERS.resident, name: isRegister ? name.trim() : SAMPLE_USERS.resident.name };

    navigation.reset({
      index: 0,
      routes: [{ name: isAdmin ? 'AllReports' : 'MyReports', params: { user } }],
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.logo}>🏡</Text>
          <Text style={styles.title}>CivicCare</Text>
          <Text style={styles.subtitle}>
            Report a local problem and follow it until it is fixed.
          </Text>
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
  logo: {
    fontSize: 56,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primaryText,
    marginTop: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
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
    fontWeight: '500',
    color: colors.secondaryText,
  },
});
