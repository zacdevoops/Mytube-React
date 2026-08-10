import { Image } from 'expo-image';
import { MoreVertical } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

import { Colors, FontFamily, FontSize, IconSize, Radii, Shadows, Spacing } from '@/constants/theme';
import type { Media } from '@/types/media';

type Props = {
  /** Home / Watch Later / History media row. */
  media?: Media;
  /** Display overrides (Library playlists or History meta prefix). */
  title?: string;
  subtitle?: string;
  meta?: string;
  thumb?: ImageSourcePropType;
  badge?: string;
  badgeAccent?: boolean;
  /** When false, hides the duration/LIVE badge (playlist rows). Default: show when badge text exists. */
  showBadge?: boolean;
  onPress?: () => void;
};

export function MediaCard({
  media,
  title,
  subtitle,
  meta,
  thumb,
  badge,
  badgeAccent,
  showBadge,
  onPress,
}: Props) {
  const resolvedTitle = title ?? media?.title ?? '';
  const resolvedSubtitle = subtitle ?? media?.channel;
  const resolvedMeta = meta ?? media?.meta;
  const resolvedThumb = thumb ?? media?.thumb;
  const resolvedBadge = badge ?? media?.duration;
  const resolvedAccent = badgeAccent ?? media?.live ?? false;
  const shouldShowBadge = showBadge ?? Boolean(resolvedBadge);

  const body = (
    <>
      <View style={styles.thumb}>
        {resolvedThumb ? (
          <Image source={resolvedThumb} style={styles.image} contentFit="cover" transition={0} />
        ) : null}
        {shouldShowBadge && resolvedBadge ? (
          <View style={[styles.badge, resolvedAccent ? styles.badgeLive : styles.badgeDefault]}>
            <Text style={[styles.badgeText, resolvedAccent ? styles.badgeTextLive : null]}>
              {resolvedBadge}
            </Text>
          </View>
        ) : null}
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {resolvedTitle}
        </Text>
        {resolvedSubtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {resolvedSubtitle}
          </Text>
        ) : null}
        {resolvedMeta ? (
          <Text style={styles.meta} numberOfLines={1}>
            {resolvedMeta}
          </Text>
        ) : null}
      </View>
      <MoreVertical
        size={IconSize.cardMore}
        color={Colors.mutedForeground}
        style={styles.more}
        accessible={false}
      />
    </>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={[styles.card, Shadows.card]}>
        {body}
      </Pressable>
    );
  }

  return <View style={[styles.card, Shadows.card]}>{body}</View>;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: Spacing[3],
    backgroundColor: Colors.surface,
    borderRadius: Radii['2xl'],
    padding: Spacing[2.5],
  },
  thumb: {
    width: Spacing.thumbW,
    height: Spacing.thumbH,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceAlt,
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    right: Spacing[1],
    bottom: Spacing[1],
    borderRadius: Radii.md,
    paddingHorizontal: Spacing[1.5],
    paddingVertical: Spacing[0.5],
  },
  badgeDefault: {
    backgroundColor: Colors.background80,
  },
  badgeLive: {
    backgroundColor: Colors.accent,
  },
  badgeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.xs,
    color: Colors.foreground,
  },
  badgeTextLive: {
    color: Colors.accentForeground,
  },
  body: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.md,
    color: Colors.foreground,
    lineHeight: 16,
  },
  subtitle: {
    marginTop: Spacing[1],
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
  },
  meta: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
  },
  more: {
    marginTop: Spacing[1],
    flexShrink: 0,
  },
});
