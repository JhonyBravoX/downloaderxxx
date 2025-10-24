
import type { VideoInfo } from '../types';

// This is a mock service. In a real application, this would be a backend service
// that uses a library like yt-dlp to fetch video information.
// We are simulating this behavior on the frontend.

const MOCK_DATA: { [key: string]: VideoInfo } = {
  youtube: {
    title: "The Most Breathtaking Scenery in the World | 4K Relaxation Film",
    thumbnailUrl: "https://picsum.photos/seed/youtube/1280/720",
    duration: "1:24:32",
    platform: "YouTube",
    videoFormats: [
      { quality: '2160p', size: '2.5 GB', url: '#', hasAudio: true },
      { quality: '1440p', size: '1.8 GB', url: '#', hasAudio: true },
      { quality: '1080p HD', size: '950 MB', url: '#', hasAudio: true },
      { quality: '720p HD', size: '450 MB', url: '#', hasAudio: true },
      { quality: '480p', size: '250 MB', url: '#', hasAudio: true },
      { quality: '1080p (no audio)', size: '800 MB', url: '#', hasAudio: false },
    ],
    audioFormats: [
      { quality: 'Best', format: 'm4a', size: '120 MB', url: '#' },
      { quality: '128kbps', format: 'mp3', size: '78 MB', url: '#' },
    ]
  },
  x: {
    title: "A quick look at the new electric concept car! #EV",
    thumbnailUrl: "https://picsum.photos/seed/twitter/1280/720",
    duration: "00:45",
    platform: "X",
    videoFormats: [
      { quality: '1080p HD', size: '15 MB', url: '#', hasAudio: true },
      { quality: '720p HD', size: '8 MB', url: '#', hasAudio: true },
    ],
    audioFormats: [
      { quality: 'Standard', format: 'mp3', size: '1.2 MB', url: '#' },
    ]
  },
  facebook: {
    title: "Our Family Vacation Highlights 2024",
    thumbnailUrl: "https://picsum.photos/seed/facebook/1280/720",
    duration: "05:12",
    platform: "Facebook",
    videoFormats: [
      { quality: '1080p HD', size: '80 MB', url: '#', hasAudio: true },
      { quality: '720p SD', size: '45 MB', url: '#', hasAudio: true },
    ],
    audioFormats: [
       { quality: 'Standard', format: 'mp3', size: '5 MB', url: '#' },
    ]
  },
  instagram: {
    title: "Making the perfect espresso shot",
    thumbnailUrl: "https://picsum.photos/seed/instagram/1080/1080",
    duration: "00:59",
    platform: "Instagram",
    videoFormats: [
      { quality: '1080p HD', size: '22 MB', url: '#', hasAudio: true },
    ],
    audioFormats: [
      { quality: 'Standard', format: 'mp3', size: '1.5 MB', url: '#' },
    ]
  },
};

const getPlatform = (url: string): keyof typeof MOCK_DATA | null => {
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
  if (url.includes('twitter.com') || url.includes('x.com')) return 'x';
  if (url.includes('facebook.com') || url.includes('fb.watch')) return 'facebook';
  if (url.includes('instagram.com')) return 'instagram';
  return null;
}

export const fetchVideoInfo = (url: string): Promise<VideoInfo> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const platform = getPlatform(url);
      if (platform && MOCK_DATA[platform]) {
        resolve(MOCK_DATA[platform]);
      } else if (!url) {
        reject(new Error("Please enter a URL to begin."));
      }
      else {
        reject(new Error("Unsupported URL or video not found. Please try a different link."));
      }
    }, 1500 + Math.random() * 1000);
  });
};
