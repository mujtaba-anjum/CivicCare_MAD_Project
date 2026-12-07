import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { STATUS_FLOW } from '../data/sampleData';
import { colors, spacing, statusColors } from '../theme/theme';

// A small progress line: Pending -> In Progress -> Resolved.
// If the report is Rejected, it shows a single rejected row instead.
export default function StatusTimeline({ status }) {
  if (status === 'Rejected') {
    const palette = statusColors.Rejected;
    return (
      <View style={[styles.rejected, { backgroundColor: palette.bg }]}>
        <Ionicons name="close-circle" size={18} color={palette.dot} />
        <Text style={[styles.rejectedText, { color: palette.text }]}>
          This report was rejected
        </Text>
      </View>
    );
  }

  const currentIndex = STATUS_FLOW.indexOf(status);

  return (
    <View style={styles.row}>
      {STATUS_FLOW.map((step, index) => {
        const done = index <= currentIndex;
        const palette = statusColors[step];
        const color = done ? palette.dot : colors.border;

        return (
          <View key={step} style={styles.step}>
            <View style={styles.lineRow}>
              <View style={[styles.line, { backgroundColor: index === 0 ? 'transparent' : color }]} />
              <View style={[styles.node, { backgroundColor: done ? color : colors.surface, borderColor: color }]}>
                {done ? <Ionicons name="checkmark" size={13} color="#FFFFFF" /> : null}
              </View>
              <View
                style={[
                  styles.line,
                  { backgroundColor: index === STATUS_FLOW.length - 1 ? 'transparent' : (index < currentIndex ? statusColors[STATUS_FLOW[index + 1]].dot : colors.border) },
                ]}
              />
            </View>
            <Text style={[styles.label, { color: done ? colors.text : colors.textMuted }]}>{step}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  step: {
    flex: 1,
    alignItems: 'center',
  },
  lineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  line: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  node: {
    width: 26,
    height: 26,
    borderRadius: 999,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
  },
  rejected: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: 14,
  },
  rejectedText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
