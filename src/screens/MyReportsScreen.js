import { FlatList, StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import ReportCard from '../components/ReportCard';
import ScreenHeader from '../components/ScreenHeader';
import StateMessage from '../components/StateMessage';
import { useReports } from '../context/ReportsContext';
import { SAMPLE_USERS } from '../data/sampleData';
import { colors, spacing } from '../theme/theme';

export default function MyReportsScreen({ navigation, route }) {
  const user = route.params?.user ?? SAMPLE_USERS.resident;
  const { reports, loadState, loadReports } = useReports();
  const myReports = reports.filter((report) => report.userId === user.id);
  const firstName = user.name.split(' ')[0];

  function handleLogout() {
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <View style={styles.container}>
      <ScreenHeader greeting={`Hi, ${firstName}`} title="My Reports" onLogout={handleLogout} />

      <View style={styles.actions}>
        <AppButton
          title="+ New Report"
          onPress={() => navigation.navigate('NewReport', { user })}
        />
      </View>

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
          data={myReports}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ReportCard
              report={item}
              onPress={() => navigation.navigate('ReportDetails', { reportId: item.id, user })}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="📝"
              message="You have not reported anything yet. Tap + to report a problem."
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
  actions: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  list: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
});
