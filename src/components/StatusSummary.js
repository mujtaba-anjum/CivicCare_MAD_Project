import { Pressable, StyleSheet, Text, View } from 'react-native';
import { STATUSES } from '../data/sampleData';
import { radius, shadow, spacing, statusColors } from '../theme/theme';

// Four small tiles showing how many reports are in each status.
// Pass `activeStatus` and `onSelect` to make the tiles tappable filters.
export default function StatusSummary({ reports, activeStatus, onSelect }) {
  return (
    <View style={styles.row}>
      {STATUSES.map((status) => {
        const count = reports.filter((report) => report.status === status).length;
        const palette = statusColors[status];
        const active = activeStatus === status;
        const tileStyle = [
          styles.tile,
          { backgroundColor: palette.bg },
          active && { borderColor: palette.dot },
        ];

        const content = (
          <>
            <Text style={[styles.count, { color: palette.text }]}>{count}</Text>
            <Text style={[styles.label, { color: palette.text }]} numberOfLines={1}>
              {status}
            </Text>
          </>
        );

        if (!onSelect) {
          return (
            <View key={status} style={tileStyle}>
              {content}
            </View>
          );
        }

        return (
          <Pressable
            key={status}
            onPress={() => onSelect(active ? null : status)}
            style={({ pressed }) => [tileStyle, pressed && { opacity: 0.85 }]}
          >
            {content}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tile: {
    flex: 1,
    borderRadius: radius.md,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadow,
  },
  count: {
    fontSize: 22,
    fontWeight: '800',
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
});
