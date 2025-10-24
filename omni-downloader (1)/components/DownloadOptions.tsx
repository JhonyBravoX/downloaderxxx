import React, { useState } from 'react';
import type { VideoInfo, VideoFormat, AudioFormat } from '../types';

interface DownloadOptionsProps {
  videoInfo: VideoInfo;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

interface DownloadRowProps {
  isDownloading: boolean;
  downloadProgress: number;
  onDownload: () => void;
  isDisabled: boolean;
}

interface VideoRowProps extends DownloadRowProps {
    format: VideoFormat;
}
interface AudioRowProps extends DownloadRowProps {
    format: AudioFormat;
}

const VideoRow: React.FC<VideoRowProps> = ({ format, isDownloading, downloadProgress, onDownload, isDisabled }) => (
    <div className="grid grid-cols-4 gap-4 items-center py-3 px-4 hover:bg-gray-700/50 rounded-lg transition-colors duration-200">
        <div className="font-semibold text-blue-400">{format.quality}</div>
        <div>
            {format.hasAudio ? (
                 <span className="text-xs font-medium bg-green-900 text-green-300 py-1 px-2 rounded-full">Audio</span>
            ) : (
                <span className="text-xs font-medium bg-red-900 text-red-300 py-1 px-2 rounded-full">No Audio</span>
            )}
        </div>
        <div className="text-gray-400">{format.size}</div>
        <div className="w-full">
            <button
                onClick={onDownload}
                disabled={isDisabled}
                className="bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center text-sm w-full relative overflow-hidden disabled:bg-gray-600 disabled:cursor-not-allowed disabled:hover:bg-gray-600"
            >
                {isDownloading ? (
                    <>
                        <div className="absolute top-0 left-0 h-full bg-blue-800 transition-all duration-300 ease-linear" style={{ width: `${downloadProgress}%` }}></div>
                        <span className="relative z-10">{downloadProgress === 100 ? 'Done!' : `${downloadProgress}%`}</span>
                    </>
                ) : (
                    <>
                        <DownloadIcon />
                        Download
                    </>
                )}
            </button>
        </div>
    </div>
);

const AudioRow: React.FC<AudioRowProps> = ({ format, isDownloading, downloadProgress, onDownload, isDisabled }) => (
    <div className="grid grid-cols-4 gap-4 items-center py-3 px-4 hover:bg-gray-700/50 rounded-lg transition-colors duration-200">
        <div className="font-semibold text-purple-400 uppercase">{format.format}</div>
        <div className="text-gray-300">{format.quality}</div>
        <div className="text-gray-400">{format.size}</div>
        <div className="w-full">
            <button
                onClick={onDownload}
                disabled={isDisabled}
                className="bg-purple-600 text-white font-bold py-2 rounded-lg hover:bg-purple-700 transition-all duration-300 flex items-center justify-center text-sm w-full relative overflow-hidden disabled:bg-gray-600 disabled:cursor-not-allowed disabled:hover:bg-gray-600"
            >
                {isDownloading ? (
                    <>
                        <div className="absolute top-0 left-0 h-full bg-purple-800 transition-all duration-300 ease-linear" style={{ width: `${downloadProgress}%` }}></div>
                        <span className="relative z-10">{downloadProgress === 100 ? 'Done!' : `${downloadProgress}%`}</span>
                    </>
                ) : (
                    <>
                        <DownloadIcon />
                        Download
                    </>
                )}
            </button>
        </div>
    </div>
);


export const DownloadOptions: React.FC<DownloadOptionsProps> = ({ videoInfo }) => {
  const [activeTab, setActiveTab] = useState<'video' | 'audio'>('video');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);

  const handleDownload = (id: string) => {
    if (downloadingId) return; // A download is already in progress

    setDownloadingId(id);
    setDownloadProgress(0);

    const interval = setInterval(() => {
        setDownloadProgress(prev => {
            const newProgress = prev + Math.floor(Math.random() * 15) + 5;
            if (newProgress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setDownloadingId(null);
                }, 1500); // Show "Done!" for 1.5s
                return 100;
            }
            return newProgress;
        });
    }, 250);
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full max-w-4xl mx-auto border border-gray-700">
      <div className="flex border-b border-gray-700 mb-4">
        <button
          onClick={() => setActiveTab('video')}
          className={`py-2 px-4 text-lg font-semibold transition-colors duration-300 ${activeTab === 'video' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-white'}`}
        >
          Video
        </button>
        <button
          onClick={() => setActiveTab('audio')}
          className={`py-2 px-4 text-lg font-semibold transition-colors duration-300 ${activeTab === 'audio' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-gray-400 hover:text-white'}`}
        >
          Audio
        </button>
      </div>
      
      <div>
        {activeTab === 'video' && (
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-4 px-4 py-2 text-gray-500 font-bold uppercase text-sm border-b border-gray-700">
                <span>Quality</span>
                <span>Audio</span>
                <span>Size</span>
                <span>Action</span>
            </div>
            {videoInfo.videoFormats.map(format => {
                const id = `video-${format.quality}`;
                const isDownloading = downloadingId === id;
                return (
                     <VideoRow
                        key={id}
                        format={format}
                        isDownloading={isDownloading}
                        downloadProgress={isDownloading ? downloadProgress : 0}
                        onDownload={() => handleDownload(id)}
                        isDisabled={!!downloadingId && !isDownloading}
                    />
                );
            })}
          </div>
        )}
        {activeTab === 'audio' && (
          <div className="space-y-2">
             <div className="grid grid-cols-4 gap-4 px-4 py-2 text-gray-500 font-bold uppercase text-sm border-b border-gray-700">
                <span>Format</span>
                <span>Quality</span>
                <span>Size</span>
                <span>Action</span>
            </div>
            {videoInfo.audioFormats.map(format => {
                const id = `audio-${format.format}-${format.quality}`;
                const isDownloading = downloadingId === id;
                return (
                    <AudioRow
                        key={id}
                        format={format}
                        isDownloading={isDownloading}
                        downloadProgress={isDownloading ? downloadProgress : 0}
                        onDownload={() => handleDownload(id)}
                        isDisabled={!!downloadingId && !isDownloading}
                    />
                );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
