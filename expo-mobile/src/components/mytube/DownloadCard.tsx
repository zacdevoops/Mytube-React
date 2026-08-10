import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { MoreVertical, Music2, Pause } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

import { ProgressBar } from '@/components/mytube/ProgressBar';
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

type InProgressProps = {
  variant: 'inProgress';
  title: string;
  format: string;
  thumbnail?: ImageSourcePropType;
  progress: number;
  sizeLabel: string;
};

type CompletedProps = {
  variant: 'completed';
  title: string;
  format: string;
  fileSize: string;
  thumbnail?: ImageSourcePropType;
  /** When true and no thumbnail, show Music2 fallback (audio). */
  audioFallback?: boolean;
};

type Props = InProgressProps | CompletedProps;

export function DownloadCard(props: Props) {
  const isInProgress = props.variant === 'inProgress';
  const showAudioFallback =
    props.variant === 'completed' && props.audioFallback && !props.thumbnail;

  return (
    <View style={[styles.card, Shadows.card]}>
      <View style={styles.thumb}>
        {props.thumbnail ? (
          <Image source={props.thumbnail} style={styles.image} contentFit="cover" transition={0} />
        ) : showAudioFallback ? (
          <View style={styles.iconFallback}>
            <Music2 size={18} color={Colors.mutedForeground} accessible={false} />
          </View>
        ) : (
          <View style={styles.iconFallback} />
        )}
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {props.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {props.format}
        </Text>
        {props.variant === 'completed' ? (
          <Text style={styles.meta} numberOfLines={1}>
            {props.fileSize}
          </Text>
        ) : null}
        {isInProgress ? (
          <View style={styles.progressWrap}>
            <ProgressBar
              value={props.progress}
              left={`${props.progress}%`}
              right={props.sizeLabel}
            />
          </View>
        ) : null}
      </View>

      <View style={styles.trailing}>
        {isInProgress ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Pause control. Preview only — this does not control a real download."
            style={styles.pausePressable}>
            <LinearGradient
              colors={[...Gradient.primary.colors]}
              start={Gradient.primary.start}
              end={Gradient.primary.end}
              style={[styles.pauseButton, Shadows.glow]}>
              <Pause size={IconSize.featuredPlay} color={Colors.primaryForeground} />
            </LinearGradient>
          </Pressable>
        ) : (
          <MoreVertical
            size={IconSize.cardMore}
            color={Colors.mutedForeground}
            style={styles.more}
            accessible={false}
          />
        )}
      </View>
    </View>
  );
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
  iconFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  progressWrap: {
    marginTop: Spacing[2],
  },
  trailing: {
    flexShrink: 0,
    alignItems: 'flex-start',
  },
  pausePressable: {
    flexShrink: 0,
  },
  pauseButton: {
    width: 32,
    height: 32,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  more: {
    marginTop: Spacing[1],
  },
});
