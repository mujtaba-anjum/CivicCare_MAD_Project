import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../theme/theme';

// One button used everywhere.
// variant: 'primary' (filled), 'soft' (pastel fill) or 'outline'. icon: an Ionicons name.
export default function AppButton({ title, onPress, variant = 'primary', icon, style }) {
  const textColor =
    variant === 'primary' ? '#FFFFFF' : variant === 'soft' ? colors.primaryText : colors.primaryText;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.base, styles[variant], pressed && styles.pressed, style]}
    >
      {icon ? <Ionicons name={icon} size={18} color={textColor} style={styles.icon} /> : null}
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.primaryDeep,
  },
  soft: {
    backgroundColor: colors.primary,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  icon: {
    marginRight: spacing.sm,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
  },
});
