import { StyleSheet, Text, View } from 'react-native';
import { STATUSES } from '../data/sampleData';
import { radius, spacing, statusColors } from '../theme/theme';

export default function StatusSummary({ reports }) {
  return (
    <View style={styles.row}>
      {STATUSES.map((status) => {
        const count = reports.filter((report) => report.status === status).length;
        const palette = statusColors[status];

        return (
          <View key={status} style={[styles.tile, { backgroundColor: palette.bg }]}>
            <Text style={[styles.count, { color: palette.text }]}>{count}</Text>
            <Text style={[styles.label, { color: palette.text }]}>{status}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  tile: {
    flex: 1,
    borderRadius: radius.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
  count: {
    fontSize: 20,
    fontWeight: '700',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});
