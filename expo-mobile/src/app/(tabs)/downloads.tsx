import { useRouter } from 'expo-router';
import { ArrowLeft, MoreVertical } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DownloadCard } from '@/components/mytube/DownloadCard';
import { FilterChip } from '@/components/mytube/FilterChip';
import { ProgressBar } from '@/components/mytube/ProgressBar';
import { Screen } from '@/components/mytube/Screen';
import {
  Colors,
  FontFamily,
  FontSize,
  IconSize,
  Radii,
  Shadows,
  Spacing,
} from '@/constants/theme';
import {
  completedDownloads,
  downloadFilters,
  inProgressDownloads,
  storageUsage,
} from '@/data/mytube-data';
import type { DownloadFilter } from '@/types/download';

export default function DownloadsScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<DownloadFilter>('All');

  const completed = completedDownloads.filter((item) =>
    filter === 'All' ? true : filter === 'Video' ? item.kind === 'video' : item.kind === 'audio',
  );

  const showInProgress = filter !== 'Audio';

  const goHome = () => {
    router.navigate('/(tabs)');
  };

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={goHome}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            hitSlop={8}>
            <ArrowLeft size={IconSize.header} color={Colors.foreground} />
          </Pressable>
          <Text style={styles.title} numberOfLines={1}>
            Downloads
          </Text>
        </View>
        <MoreVertical
          size={IconSize.header}
          color={Colors.mutedForeground}
          accessible={false}
        />
      </View>

      <View style={styles.filters}>
        {downloadFilters.map((name) => (
          <FilterChip
            key={name}
            label={name}
            active={filter === name}
            onPress={() => setFilter(name)}
          />
        ))}
      </View>

      {showInProgress ? (
        <View style={styles.section}>
          <Text style={styles.sectionHeading}>In Progress</Text>
          <View style={styles.inProgressList}>
            {inProgressDownloads.map((item) => (
              <DownloadCard
                key={item.id}
                variant="inProgress"
                title={item.title}
                format={item.format}
                thumbnail={item.thumbnail}
                progress={item.progress}
                sizeLabel={item.sizeLabel}
              />
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionHeading}>Completed</Text>
        <View style={styles.completedList}>
          {completed.map((item) => (
            <DownloadCard
              key={item.id}
              variant="completed"
              title={item.title}
              format={item.format}
              fileSize={item.fileSize}
              thumbnail={item.thumbnail}
              audioFallback={item.kind === 'audio'}
            />
          ))}
        </View>
      </View>

      <View style={[styles.storage, Shadows.card]}>
        <ProgressBar
          value={storageUsage.progress}
          left={storageUsage.left}
          right={storageUsage.right}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing[3],
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
    minWidth: 0,
    flexShrink: 1,
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    color: Colors.foreground,
    flexShrink: 1,
  },
  filters: {
    marginTop: Spacing[4],
    flexDirection: 'row',
    gap: Spacing[2],
  },
  section: {
    marginTop: Spacing[6],
  },
  sectionHeading: {
    marginBottom: Spacing[2],
    fontFamily: FontFamily.medium,
    fontSize: FontSize.caption,
    color: Colors.mutedForeground,
  },
  inProgressList: {
    gap: Spacing[2.5],
  },
  completedList: {
    gap: Spacing[2.5],
  },
  storage: {
    marginTop: Spacing[6],
    backgroundColor: Colors.surface,
    borderRadius: Radii['2xl'],
    padding: Spacing[3],
  },
});
