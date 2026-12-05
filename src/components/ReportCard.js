import { Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from './StatusBadge';
import { colors, radius, spacing } from '../theme/theme';
import { formatDate } from '../utils/formatDate';

export default function ReportCard({ report, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
    >
      <View style={styles.row}>
        <Text style={styles.category}>{report.category}</Text>
        <StatusBadge status={report.status} />
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {report.description}
      </Text>
      <Text style={styles.meta}>
        {report.location}  •  {formatDate(report.createdAt)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
  },
  meta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
});
