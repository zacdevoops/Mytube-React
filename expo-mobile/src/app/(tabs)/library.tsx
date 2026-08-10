import { useRouter } from 'expo-router';
import { Menu, MoreVertical, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { CategoryTab } from '@/components/mytube/CategoryTab';
import { MediaCard } from '@/components/mytube/MediaCard';
import { PrimaryButton } from '@/components/mytube/PrimaryButton';
import { Screen } from '@/components/mytube/Screen';
import {
  Borders,
  Colors,
  FontFamily,
  FontSize,
  IconSize,
  Spacing,
} from '@/constants/theme';
import {
  libraryTabs,
  playlists,
  recommended,
  type LibraryTab,
} from '@/data/mytube-data';

export default function LibraryScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<LibraryTab>('Playlists');

  const openPlayer = (id: string) => {
    router.push({ pathname: '/player/[id]', params: { id } });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Menu size={IconSize.header} color={Colors.mutedForeground} accessible={false} />
          <Text style={styles.title} numberOfLines={1}>
            Library
          </Text>
        </View>
        <MoreVertical
          size={IconSize.header}
          color={Colors.mutedForeground}
          accessible={false}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabs}>
        {libraryTabs.map((name) => (
          <CategoryTab
            key={name}
            label={name}
            active={tab === name}
            onPress={() => setTab(name)}
          />
        ))}
      </ScrollView>

      <View style={styles.list}>
        {tab === 'Playlists'
          ? playlists.map((playlist) => (
              <MediaCard
                key={playlist.id}
                title={playlist.name}
                subtitle={`${playlist.videoCount} videos`}
                thumb={playlist.thumbnail}
                showBadge={false}
              />
            ))
          : recommended.map((item) => (
              <MediaCard
                key={item.id}
                media={item}
                meta={tab === 'History' ? `Watched · ${item.meta}` : item.meta}
                onPress={() => openPlayer(item.id)}
              />
            ))}
      </View>

      {tab === 'Playlists' ? (
        <PrimaryButton
          style={styles.newPlaylist}
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          accessibilityLabel="New Playlist. Creation is not available yet.">
          <View style={styles.newPlaylistContent}>
            <Plus size={IconSize.action} color={Colors.primaryForeground} />
            <Text style={styles.newPlaylistLabel}>New Playlist</Text>
          </View>
        </PrimaryButton>
      ) : null}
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
  tabsScroll: {
    marginTop: Spacing[4],
    flexGrow: 0,
    borderBottomWidth: Borders.width,
    borderBottomColor: Borders.color,
  },
  tabs: {
    flexDirection: 'row',
    gap: Spacing[5],
  },
  list: {
    marginTop: Spacing[4],
    gap: Spacing[2.5],
  },
  newPlaylist: {
    marginTop: Spacing[5],
    alignSelf: 'stretch',
  },
  newPlaylistContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[2],
  },
  newPlaylistLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.primaryForeground,
  },
});
