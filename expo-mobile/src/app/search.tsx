import { useRouter } from 'expo-router';
import { ArrowLeft, Clock } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { FilterChip } from '@/components/mytube/FilterChip';
import { MediaCard } from '@/components/mytube/MediaCard';
import { Screen } from '@/components/mytube/Screen';
import { SearchField } from '@/components/mytube/SearchField';
import {
  Colors,
  FontFamily,
  FontSize,
  IconSize,
  Spacing,
} from '@/constants/theme';
import { recentSearches, trendingSearches } from '@/data/search-data';
import { getSearchableMedia, searchMedia } from '@/lib/search';
import type { Media } from '@/types/media';

const searchableMedia = getSearchableMedia();

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const trimmed = query.trim();
  const results = useMemo(
    () => searchMedia(query, searchableMedia),
    [query],
  );

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.navigate('/(tabs)');
  };

  const openPlayer = (id: string) => {
    router.push({ pathname: '/player/[id]', params: { id } });
  };

  const applyTerm = (term: string) => {
    setQuery(term);
  };

  const clearQuery = () => {
    setQuery('');
  };

  return (
    <Screen scroll={false} contentStyle={styles.screenContent}>
      <Text style={styles.srOnly} accessibilityRole="header">
        Search
      </Text>

      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={8}
          style={styles.back}>
          <ArrowLeft size={IconSize.header} color={Colors.foreground} />
        </Pressable>
        <SearchField
          value={query}
          onChangeText={setQuery}
          onClear={clearQuery}
          autoFocus
        />
      </View>

      {trimmed.length === 0 ? (
        <View style={styles.discovery}>
          <Text style={[styles.sectionHeading, styles.recentHeading]}>Recent</Text>
          <View style={styles.recentList}>
            {recentSearches.map((term) => (
              <Pressable
                key={term}
                onPress={() => applyTerm(term)}
                accessibilityRole="button"
                accessibilityLabel={`Search for ${term}`}
                style={styles.recentRow}>
                <Clock size={14} color={Colors.mutedForeground} accessible={false} />
                <Text style={styles.recentText} numberOfLines={1}>
                  {term}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={[styles.sectionHeading, styles.trendingHeading]}>Trending</Text>
          <View style={styles.trendingRow}>
            {trendingSearches.map((term) => (
              <FilterChip
                key={term}
                label={term}
                onPress={() => applyTerm(term)}
                accessibilityLabel={`Search for ${term}`}
              />
            ))}
          </View>
        </View>
      ) : results.length > 0 ? (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          style={styles.results}
          contentContainerStyle={styles.resultsContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          renderItem={({ item }: { item: Media }) => (
            <MediaCard media={item} onPress={() => openPlayer(item.id)} />
          )}
        />
      ) : (
        <View
          style={styles.empty}
          accessibilityRole="text"
          accessibilityLabel={`No results. Nothing matched ${trimmed}. Try another title or channel.`}>
          <Text style={styles.emptyTitle}>No results</Text>
          <Text style={styles.emptyBody}>
            Nothing matched “{trimmed}”.{'\n'}Try another title or channel.
          </Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    flex: 1,
  },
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
    gap: Spacing[3],
  },
  back: {
    flexShrink: 0,
  },
  discovery: {
    flex: 1,
  },
  sectionHeading: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.caption,
    color: Colors.mutedForeground,
  },
  recentHeading: {
    marginTop: Spacing[5],
    marginBottom: Spacing[2],
  },
  recentList: {
    gap: Spacing[1],
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
    paddingVertical: Spacing[2],
  },
  recentText: {
    flex: 1,
    minWidth: 0,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.foreground,
  },
  trendingHeading: {
    marginTop: Spacing[6],
    marginBottom: Spacing[2],
  },
  trendingRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing[2],
  },
  results: {
    flex: 1,
    marginTop: Spacing[4],
  },
  resultsContent: {
    gap: Spacing[2.5],
    paddingBottom: Spacing[4],
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing[4],
  },
  emptyTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.foreground,
    textAlign: 'center',
  },
  emptyBody: {
    marginTop: Spacing[2],
    maxWidth: 280,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
});
