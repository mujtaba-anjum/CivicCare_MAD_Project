import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import CategoryIcon from './CategoryIcon';
import StatusBadge from './StatusBadge';
import { CATEGORIES, iconForCategory } from '../data/sampleData';
import { colors, radius, shadow, spacing } from '../theme/theme';
import { formatDate } from '../utils/formatDate';

// One row in a report list: icon, category, status, description, place and date.
export default function ReportCard({ report, onPress }) {
  const tint = CATEGORIES.find((c) => c.label === report.category)?.tint ?? 'primary';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.top}>
        <CategoryIcon icon={iconForCategory(report.category)} tint={tint} />
        <View style={styles.titleCol}>
          <Text style={styles.category}>{report.category}</Text>
          <Text style={styles.meta} numberOfLines={1}>
            {report.location}
          </Text>
        </View>
        <StatusBadge status={report.status} />
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {report.description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <Text style={styles.date}>{formatDate(report.createdAt)}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow,
  },
  pressed: {
    opacity: 0.92,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleCol: {
    flex: 1,
    marginLeft: spacing.sm,
    marginRight: spacing.sm,
  },
  category: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
    marginTop: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  date: {
    fontSize: 12,
    color: colors.textMuted,
  },
});
