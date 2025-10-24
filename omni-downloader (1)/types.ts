
export interface VideoFormat {
  quality: string;
  size: string;
  url: string;
  hasAudio: boolean;
}

export interface AudioFormat {
  quality: string;
  format: string;
  size: string;
  url: string;
}

export interface VideoInfo {
  title: string;
  thumbnailUrl: string;
  duration: string;
  platform: 'YouTube' | 'X' | 'Facebook' | 'Instagram' | 'Unknown';
  videoFormats: VideoFormat[];
  audioFormats: AudioFormat[];
}
