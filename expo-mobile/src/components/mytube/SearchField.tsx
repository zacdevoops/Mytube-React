import { Search, X } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Borders, Colors, FontFamily, FontSize, Radii, Spacing } from '@/constants/theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  autoFocus?: boolean;
};

export function SearchField({ value, onChangeText, onClear, autoFocus = false }: Props) {
  const showClear = value.length > 0;

  return (
    <View style={styles.field} accessibilityRole="search">
      <Search size={16} color={Colors.mutedForeground} accessible={false} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search videos, channels…"
        placeholderTextColor={Colors.mutedForeground}
        autoFocus={autoFocus}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="never"
        style={styles.input}
        accessibilityLabel="Search"
      />
      {showClear ? (
        <Pressable
          onPress={onClear}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          style={styles.clear}>
          <X size={16} color={Colors.mutedForeground} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flex: 1,
    minWidth: 0,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
    paddingHorizontal: Spacing[3],
    backgroundColor: Colors.surfaceAlt,
    borderRadius: Radii.xl,
    borderWidth: Borders.width,
    borderColor: Borders.color,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 0,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.foreground,
  },
  clear: {
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
