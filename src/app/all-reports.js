import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import ReportCard from '../components/ReportCard';
import ScreenHeader from '../components/ScreenHeader';
import SearchBar from '../components/SearchBar';
import StateMessage from '../components/StateMessage';
import StatusSummary from '../components/StatusSummary';
import { useReports } from '../context/ReportsContext';
import { useSession } from '../context/SessionContext';
import { colors, spacing } from '../theme/theme';

export default function AllReportsScreen() {
  const { setUser } = useSession();
  const { reports, loadState, loadReports } = useReports();

  const [statusFilter, setStatusFilter] = useState(null);
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    return reports.filter((report) => {
      const matchStatus = !statusFilter || report.status === statusFilter;
      const matchText =
        !text ||
        report.category.toLowerCase().includes(text) ||
        report.description.toLowerCase().includes(text) ||
        report.location.toLowerCase().includes(text) ||
        report.userName.toLowerCase().includes(text);
      return matchStatus && matchText;
    });
  }, [reports, statusFilter, query]);

  function handleLogout() {
    setUser(null);
    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <ScreenHeader greeting="Society Office" title="All Reports" onLogout={handleLogout} />

      {loadState === 'loading' && <StateMessage type="loading" message="Loading reports..." />}

      {loadState === 'error' && (
        <StateMessage
          type="error"
          message="Could not load reports. Check your internet."
          onRetry={loadReports}
        />
      )}

      {loadState === 'ready' && (
        <FlatList
          data={visible}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View>
              <StatusSummary
                reports={reports}
                activeStatus={statusFilter}
                onSelect={setStatusFilter}
              />
              <SearchBar value={query} onChangeText={setQuery} placeholder="Search name, place or type" />
            </View>
          }
          renderItem={({ item }) => (
            <ReportCard report={item} onPress={() => router.push(`/report/${item.id}`)} />
          )}
          ListEmptyComponent={
            reports.length === 0 ? (
              <EmptyState icon="📭" message="No reports yet." />
            ) : (
              <EmptyState icon="🔍" message="No reports match this filter." />
            )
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
  list: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
});
