import type { ImageSourcePropType } from 'react-native';

export type DownloadKind = 'video' | 'audio';

export type InProgressDownload = {
  id: string;
  title: string;
  thumbnail?: ImageSourcePropType;
  format: string;
  progress: number;
  sizeLabel: string;
};

export type CompletedDownload = {
  id: string;
  title: string;
  kind: DownloadKind;
  thumbnail?: ImageSourcePropType;
  format: string;
  fileSize: string;
};

export type DownloadFilter = 'All' | 'Video' | 'Audio';
