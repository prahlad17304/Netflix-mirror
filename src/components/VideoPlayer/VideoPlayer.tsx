import React from 'react';
import './VideoPlayer.css';
import { X } from 'lucide-react';

interface VideoPlayerProps {
  videoId: string;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoId, onClose }) => {
  if (!videoId) return null;

  return (
    <div className="videoPlayer">
      <div className="videoPlayer__overlay" onClick={onClose} />
      <div className="videoPlayer__container">
        <button className="videoPlayer__close" onClick={onClose}>
          <X size={32} />
        </button>
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default VideoPlayer;
