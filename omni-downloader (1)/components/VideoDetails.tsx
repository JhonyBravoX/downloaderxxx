
import React from 'react';
import type { VideoInfo } from '../types';

interface VideoDetailsProps {
  videoInfo: VideoInfo;
}

const PlatformBadge: React.FC<{ platform: VideoInfo['platform'] }> = ({ platform }) => {
    let bgColor, textColor, icon;

    switch (platform) {
        case 'YouTube':
            bgColor = 'bg-brand-youtube';
            textColor = 'text-white';
            icon = <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
            break;
        case 'X':
            bgColor = 'bg-black';
            textColor = 'text-white';
            icon = <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
            break;
        case 'Facebook':
            bgColor = 'bg-brand-facebook';
            textColor = 'text-white';
            icon = <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>;
            break;
        case 'Instagram':
            bgColor = 'bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500';
            textColor = 'text-white';
            icon = <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.28.072-1.687.072-4.947s-.014-3.667-.072-4.947c-.2-4.357-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>;
            break;
        default:
            bgColor = 'bg-gray-500';
            textColor = 'text-white';
            icon = null;
    }
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${bgColor} ${textColor}`}>
            {icon}
            {platform}
        </span>
    );
}

export const VideoDetails: React.FC<VideoDetailsProps> = ({ videoInfo }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6 items-center w-full max-w-4xl mx-auto border border-gray-700">
      <div className="flex-shrink-0 w-full md:w-1/3">
        <img
          src={videoInfo.thumbnailUrl}
          alt={videoInfo.title}
          className="rounded-lg object-cover w-full aspect-video shadow-md"
        />
      </div>
      <div className="flex-grow">
        <h2 className="text-xl lg:text-2xl font-bold text-white mb-2 leading-tight">
          {videoInfo.title}
        </h2>
        <div className="flex items-center gap-4 text-gray-400">
          <PlatformBadge platform={videoInfo.platform} />
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
            <span>{videoInfo.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
