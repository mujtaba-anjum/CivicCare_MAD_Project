import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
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
import SearchBar from '../components/SearchBar';
import { useSession } from '../context/SessionContext';
import { colors, radius, shadow, spacing } from '../theme/theme';

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function RegisterScreen() {
  const { register, listSocieties } = useSession();
  const [role, setRole] = useState('resident');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [society, setSociety] = useState('');
  const [societies, setSocieties] = useState([]);
  const [societyQuery, setSocietyQuery] = useState('');
  const [loadingSocieties, setLoadingSocieties] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [popup, setPopup] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      const list = await listSocieties();
      if (active) {
        setSocieties(list);
        setLoadingSocieties(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [listSocieties]);

  function handleRoleChange(next) {
    setRole(next);
    setSociety('');
  }

  const filteredSocieties = societies.filter((item) =>
    item.toLowerCase().includes(societyQuery.trim().toLowerCase())
  );

  async function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setPopup('Please fill in your name, email and password.');
      return;
    }
    if (!isValidEmail(email)) {
      setPopup('Please enter a valid email address, like you@example.com.');
      return;
    }
    if (password.length < 6) {
      setPopup('Password must be at least 6 characters long.');
      return;
    }
    if (!society.trim()) {
      setPopup(
        role === 'admin'
          ? 'Please enter your society name.'
          : 'Please choose your society from the list.'
      );
      return;
    }

    setSubmitting(true);
    const result = await register({ name, email, password, role, society });
    setSubmitting(false);

    if (!result.ok) {
      setPopup(result.error);
      return;
    }

    router.replace('/?registered=1');
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create your account</Text>

          <Text style={styles.label}>Register as</Text>
          <RoleToggle value={role} onChange={handleRoleChange} />

          <FormField
            label="Full name"
            placeholder="e.g. Sara Malik"
            value={name}
            onChangeText={setName}
          />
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
            placeholder="Choose a password (min 6 characters)"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            returnKeyType="go"
            onSubmitEditing={handleRegister}
          />

          {role === 'admin' ? (
            <>
              <FormField
                label="Society name"
                placeholder="e.g. Green Valley"
                value={society}
                onChangeText={setSociety}
              />
              <Text style={styles.hint}>
                You are registering your society office. Residents will choose this name when they
                sign up.
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.label}>Choose your society</Text>
              {loadingSocieties ? (
                <Text style={styles.hint}>Loading societies…</Text>
              ) : societies.length === 0 ? (
                <View style={styles.notice}>
                  <Text style={styles.noticeText}>
                    No society has registered yet. Ask your society office to create an account
                    first.
                  </Text>
                </View>
              ) : (
                <>
                  {societies.length > 4 && (
                    <SearchBar
                      value={societyQuery}
                      onChangeText={setSocietyQuery}
                      placeholder="Search your society"
                    />
                  )}
                  {filteredSocieties.length === 0 ? (
                    <Text style={styles.hint}>No society matches your search.</Text>
                  ) : (
                    <View style={styles.chips}>
                      {filteredSocieties.map((item) => {
                        const selected = society === item;
                        return (
                          <Pressable
                            key={item}
                            onPress={() => setSociety(item)}
                            style={[styles.chip, selected && styles.chipSelected]}
                          >
                            <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                              {item}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  )}
                  <Text style={styles.hint}>
                    Can&apos;t find your society? Ask your society office to register it on CivicCare
                    first.
                  </Text>
                </>
              )}
            </>
          )}

          <AppButton
            title={submitting ? 'Creating account...' : 'Create account'}
            icon="person-add-outline"
            onPress={submitting ? undefined : handleRegister}
            style={styles.submit}
          />

          <Pressable onPress={() => router.replace('/')} style={styles.switch}>
            <Text style={styles.switchText}>Already have an account? Login</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Popup message={popup} title="Create account" onClose={() => setPopup('')} />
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
  hint: {
    fontSize: 12.5,
    color: colors.textMuted,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  notice: {
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  noticeText: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 19,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSoft,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDeep,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.primaryText,
    fontWeight: '700',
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
