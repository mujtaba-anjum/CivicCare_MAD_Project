import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import ReportCard from '../components/ReportCard';
import ScreenHeader from '../components/ScreenHeader';
import SearchBar from '../components/SearchBar';
import StateMessage from '../components/StateMessage';
import StatusSummary from '../components/StatusSummary';
import { useReports } from '../context/ReportsContext';
import { useSession } from '../context/SessionContext';
import { SAMPLE_USERS } from '../data/sampleData';
import { colors, spacing } from '../theme/theme';

// Resident home (route "/my-reports"): this resident's own reports, with filter and search.
export default function MyReportsScreen() {
  const { user: loggedInUser, setUser } = useSession();
  const user = loggedInUser ?? SAMPLE_USERS.resident;
  const { reports, loadState, loadReports } = useReports();

  const [statusFilter, setStatusFilter] = useState(null);
  const [query, setQuery] = useState('');

  const myReports = useMemo(
    () => reports.filter((report) => report.userId === user.id),
    [reports, user.id]
  );

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    return myReports.filter((report) => {
      const matchStatus = !statusFilter || report.status === statusFilter;
      const matchText =
        !text ||
        report.category.toLowerCase().includes(text) ||
        report.description.toLowerCase().includes(text) ||
        report.location.toLowerCase().includes(text);
      return matchStatus && matchText;
    });
  }, [myReports, statusFilter, query]);

  const firstName = user.name.split(' ')[0];

  function handleLogout() {
    setUser(null);
    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <ScreenHeader greeting={`Hi, ${firstName}`} title="My Reports" onLogout={handleLogout} />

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
                reports={myReports}
                activeStatus={statusFilter}
                onSelect={setStatusFilter}
              />
              {myReports.length > 0 && (
                <SearchBar value={query} onChangeText={setQuery} placeholder="Search my reports" />
              )}
              <View style={styles.actions}>
                <AppButton
                  title="New Report"
                  icon="add"
                  onPress={() => router.push('/new-report')}
                />
              </View>
            </View>
          }
          renderItem={({ item }) => (
            <ReportCard report={item} onPress={() => router.push(`/report/${item.id}`)} />
          )}
          ListEmptyComponent={
            myReports.length === 0 ? (
              <EmptyState
                icon="📝"
                message="You have not reported anything yet. Tap New Report to report a problem."
              />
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
  actions: {
    marginBottom: spacing.md,
  },
});
