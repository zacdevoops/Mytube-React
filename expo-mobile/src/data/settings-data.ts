import {
  DatabaseBackup,
  Download,
  Heart,
  Info,
  type LucideIcon,
  Palette,
  Play,
  Settings as SettingsIcon,
  Shield,
} from 'lucide-react-native';

export type SettingsRowItem = {
  id: string;
  label: string;
  hint: string;
  icon: LucideIcon;
};

/** Static Settings rows — ported from Lovable `src/routes/settings.tsx`. Visual only. */
export const settingsRows: SettingsRowItem[] = [
  { id: 'general', label: 'Settings', hint: 'General preferences', icon: SettingsIcon },
  { id: 'appearance', label: 'Appearance', hint: 'Theme and layout', icon: Palette },
  { id: 'playback', label: 'Playback', hint: 'Quality, background play', icon: Play },
  { id: 'downloads', label: 'Downloads', hint: 'Default formats, location', icon: Download },
  { id: 'privacy', label: 'Privacy', hint: 'No tracking, local only', icon: Shield },
  {
    id: 'backup',
    label: 'Backup & Restore',
    hint: 'Export your library',
    icon: DatabaseBackup,
  },
  { id: 'about', label: 'About', hint: 'yt-dlp powered, open source', icon: Info },
  { id: 'donate', label: 'Donate', hint: 'Support development', icon: Heart },
];
