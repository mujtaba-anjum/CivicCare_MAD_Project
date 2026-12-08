import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../theme/theme';

const TINTS = {
  primary: { bg: '#DCEBFA', fg: colors.primaryDeep },
  accent: { bg: '#EDE4F7', fg: colors.accentText },
  mint: { bg: '#D6F0E2', fg: colors.mintText },
  peach: { bg: '#FBE6D8', fg: colors.peachText },
};

export default function CategoryIcon({ icon, tint = 'primary', size = 44 }) {
  const palette = TINTS[tint] ?? TINTS.primary;

  return (
    <View
      style={[
        styles.box,
        { width: size, height: size, borderRadius: radius.md, backgroundColor: palette.bg },
      ]}
    >
      <MaterialCommunityIcons name={icon} size={size * 0.52} color={palette.fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
