import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamily, FontSize, Gradient, Radii, Shadows, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
};

export function FilterChip({
  label,
  active = false,
  onPress,
  accessibilityLabel,
}: Props) {
  if (active) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ selected: true }}
        style={styles.pressable}>
        <LinearGradient
          colors={[...Gradient.primary.colors]}
          start={Gradient.primary.start}
          end={Gradient.primary.end}
          style={[styles.chip, Shadows.glow]}>
          <Text style={styles.labelActive}>{label}</Text>
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: false }}
      style={styles.pressable}>
      <View style={[styles.chip, styles.chipInactive]}>
        <Text style={styles.labelInactive}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flexShrink: 0,
  },
  chip: {
    borderRadius: Radii.full,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[1.5],
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipInactive: {
    backgroundColor: Colors.surfaceAlt,
  },
  labelActive: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.caption,
    color: Colors.primaryForeground,
  },
  labelInactive: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.caption,
    color: Colors.mutedForeground,
  },
});
