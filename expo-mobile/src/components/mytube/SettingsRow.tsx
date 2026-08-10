import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Borders, Colors, FontFamily, FontSize, Radii, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  hint: string;
  icon: LucideIcon;
  showDivider?: boolean;
};

export function SettingsRow({ label, hint, icon: Icon, showDivider = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${hint}. Not available yet.`}
      style={({ pressed }) => [
        styles.row,
        showDivider ? styles.divider : null,
        pressed ? styles.pressed : null,
      ]}>
      <View style={styles.iconBox}>
        <Icon size={16} color={Colors.primary} accessible={false} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title} numberOfLines={1}>
          {label}
        </Text>
        <Text style={styles.hint} numberOfLines={1}>
          {hint}
        </Text>
      </View>
      <ChevronRight size={16} color={Colors.mutedForeground} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    paddingHorizontal: Spacing[4],
    paddingVertical: 14,
  },
  divider: {
    borderTopWidth: Borders.width,
    borderTopColor: Borders.color,
  },
  pressed: {
    backgroundColor: Colors.surfaceAlt,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.xl,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.md,
    color: Colors.foreground,
  },
  hint: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
  },
});
