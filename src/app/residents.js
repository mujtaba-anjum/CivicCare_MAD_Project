import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import StateMessage from '../components/StateMessage';
import { useSession } from '../context/SessionContext';
import { colors, radius, spacing } from '../theme/theme';

export default function ResidentsScreen() {
  const { user, listResidents } = useSession();

  const [residents, setResidents] = useState([]);
  const [loadState, setLoadState] = useState('loading');

  useEffect(() => {
    if (!user) router.replace('/');
    else if (user.role !== 'admin') router.replace('/my-reports');
  }, [user]);

  const load = useCallback(async () => {
    setLoadState('loading');
    const result = await listResidents();
    if (!result.ok) {
      setLoadState('error');
      return;
    }
    setResidents(result.residents);
    setLoadState('ready');
  }, [listResidents]);

  useEffect(() => {
    if (user?.role === 'admin') load();
  }, [user?.role, load]);

  if (!user || user.role !== 'admin') return null;

  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.subtitle}>Society Office · {user.society}</Text>
        <Text style={styles.title}>Residents</Text>
      </View>

      {loadState === 'loading' && <StateMessage type="loading" message="Loading residents..." />}

      {loadState === 'error' && (
        <StateMessage
          type="error"
          message="Could not load residents. Check your internet."
          onRetry={load}
        />
      )}

      {loadState === 'ready' && (
        <FlatList
          data={residents}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            residents.length > 0 ? (
              <Text style={styles.count}>
                {residents.length} resident{residents.length === 1 ? '' : 's'} registered
              </Text>
            ) : null
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{(item.name || '?').charAt(0).toUpperCase()}</Text>
              </View>
              <Text style={styles.name}>{item.name}</Text>
            </View>
          )}
          ListEmptyComponent={
            <EmptyState
              icon="👥"
              message="No residents have joined your society yet."
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerBox: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginTop: 2,
  },
  list: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  count: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primaryText,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
});
