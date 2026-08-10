import type { ImageSourcePropType } from 'react-native';

export type Playlist = {
  id: string;
  name: string;
  videoCount: number;
  thumbnail: ImageSourcePropType;
};
