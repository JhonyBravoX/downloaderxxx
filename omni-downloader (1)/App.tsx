
import React, { useState, useCallback } from 'react';
import type { VideoInfo } from './types';
import { fetchVideoInfo } from './services/downloaderService';
import { UrlInputForm } from './components/UrlInputForm';
import { VideoDetails } from './components/VideoDetails';
import { DownloadOptions } from './components/DownloadOptions';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setVideoInfo(null);
    
    try {
      const info = await fetchVideoInfo(url);
      setVideoInfo(info);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  return (
    <div className="min-h-screen bg-gray-900 bg-gradient-to-br from-gray-900 to-blue-900/30 font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        <header className="text-center my-8 md:my-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Omni Downloader
          </h1>
          <p className="text-lg md:text-xl text-gray-400">
            Download HD videos and audio from your favorite platforms.
          </p>
        </header>

        <main className="flex flex-col items-center gap-8">
          <UrlInputForm url={url} setUrl={setUrl} onSubmit={handleSubmit} isLoading={isLoading} />
          
          {error && (
            <div className="bg-red-900/50 text-red-300 border border-red-700 rounded-lg p-4 max-w-2xl w-full text-center">
              {error}
            </div>
          )}

          <div className="w-full transition-all duration-500 ease-in-out">
            {videoInfo && (
              <div className="flex flex-col gap-8 animate-fade-in">
                  <VideoDetails videoInfo={videoInfo} />
                  <DownloadOptions videoInfo={videoInfo} />
              </div>
            )}
          </div>
          
           {!isLoading && !videoInfo && !error && (
             <div className="text-center text-gray-500 mt-8 max-w-2xl">
               <p className="mb-4">
                 Welcome! Paste a video URL above to get started. This is a UI demonstration and does not perform actual downloads of copyrighted content.
               </p>
               <div className="flex justify-center space-x-4">
                  <span className="text-brand-youtube font-bold">YouTube</span>
                  <span className="text-brand-x font-bold">X</span>
                  <span className="text-brand-facebook font-bold">Facebook</span>
                  <span className="text-brand-instagram font-bold">Instagram</span>
               </div>
             </div>
           )}

        </main>
      </div>
       <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
        }
    `}</style>
    </div>
  );
};

export default App;
