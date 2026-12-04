import { StyleSheet, Text, View } from 'react-native';
import { statusColors } from '../theme/theme';

export default function StatusBadge({ status }) {
  const palette = statusColors[status] ?? statusColors.Pending;

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.text }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
