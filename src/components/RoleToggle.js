import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/theme';

const OPTIONS = [
  { role: 'resident', label: 'Resident', icon: 'home-account' },
  { role: 'admin', label: 'Society Admin', icon: 'office-building' },
];

export default function RoleToggle({ value, onChange }) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((option) => {
        const active = value === option.role;
        return (
          <Pressable
            key={option.role}
            onPress={() => onChange(option.role)}
            style={[styles.tile, active && styles.tileActive]}
          >
            <MaterialCommunityIcons
              name={option.icon}
              size={22}
              color={active ? colors.primaryText : colors.textMuted}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{option.label}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSoft,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  tileActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDeep,
  },
  label: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textMuted,
  },
  labelActive: {
    color: colors.primaryText,
  },
});
