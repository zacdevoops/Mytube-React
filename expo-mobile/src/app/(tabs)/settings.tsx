import Constants from 'expo-constants';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Heart, MoreVertical, Moon, Search, Sun } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Logo } from '@/components/mytube/Logo';
import { Screen } from '@/components/mytube/Screen';
import { SettingsRow } from '@/components/mytube/SettingsRow';
import {
  Colors,
  FontFamily,
  FontSize,
  Gradient,
  IconSize,
  Radii,
  Shadows,
  Spacing,
} from '@/constants/theme';
import { settingsRows } from '@/data/settings-data';

type ThemePreview = 'dark' | 'light';

export default function SettingsScreen() {
  const router = useRouter();
  const [themePreview, setThemePreview] = useState<ThemePreview>('dark');
  const appVersion = Constants.expoConfig?.version ?? '1.0.0';
  const isLightPreview = themePreview === 'light';

  const toggleThemePreview = () => {
    setThemePreview((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <Screen>
      <Text style={styles.srOnly} accessibilityRole="header">
        Settings
      </Text>

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Logo size={18} />
        </View>
        <View style={styles.headerRight}>
          <Pressable
            onPress={() => router.push('/search')}
            accessibilityRole="button"
            accessibilityLabel="Search"
            hitSlop={8}>
            <Search size={IconSize.header} color={Colors.mutedForeground} />
          </Pressable>
          <MoreVertical
            size={IconSize.header}
            color={Colors.mutedForeground}
            accessible={false}
          />
        </View>
      </View>

      <View style={[styles.themeCard, Shadows.card]}>
        <View style={styles.themeCopy}>
          <Text style={styles.themeTitle}>Light & Dark</Text>
          <Text style={styles.themeSubtitle}>Beautiful UI in either mode</Text>
        </View>
        <Pressable
          onPress={toggleThemePreview}
          accessibilityRole="button"
          accessibilityLabel={
            isLightPreview ? 'Theme preview: light' : 'Theme preview: dark'
          }
          style={styles.themeButtonPressable}>
          <LinearGradient
            colors={[...Gradient.primary.colors]}
            start={Gradient.primary.start}
            end={Gradient.primary.end}
            style={[styles.themeButton, Shadows.glow]}>
            {isLightPreview ? (
              <Sun size={16} color={Colors.primaryForeground} />
            ) : (
              <Moon size={16} color={Colors.primaryForeground} />
            )}
          </LinearGradient>
        </Pressable>
      </View>

      <View style={[styles.listCard, Shadows.card]}>
        {settingsRows.map((row, index) => (
          <SettingsRow
            key={row.id}
            label={row.label}
            hint={row.hint}
            icon={row.icon}
            showDivider={index > 0}
          />
        ))}
      </View>

      <Text style={styles.footerVersion}>Version {appVersion}</Text>
      <View style={styles.footerCreditRow} accessibilityLabel="Built with love using yt-dlp">
        <Text style={styles.footerCredit}>Built with </Text>
        <Heart
          size={11}
          color={Colors.accent}
          fill={Colors.accent}
          accessible={false}
          style={styles.heartIcon}
        />
        <Text style={styles.footerCredit}> using yt-dlp</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    margin: -1,
    opacity: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing[3],
  },
  headerLeft: {
    minWidth: 0,
    flexShrink: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    flexShrink: 0,
  },
  themeCard: {
    marginTop: Spacing[5],
    backgroundColor: Colors.surface,
    borderRadius: Radii['2xl'],
    padding: Spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
  },
  themeCopy: {
    flex: 1,
    minWidth: 0,
  },
  themeTitle: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
    color: Colors.foreground,
  },
  themeSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
  },
  themeButtonPressable: {
    flexShrink: 0,
  },
  themeButton: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listCard: {
    marginTop: Spacing[4],
    backgroundColor: Colors.surface,
    borderRadius: Radii['2xl'],
    overflow: 'hidden',
  },
  footerVersion: {
    marginTop: Spacing[6],
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
  footerCreditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerCredit: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
  },
  heartIcon: {
    marginHorizontal: 2,
  },
});
