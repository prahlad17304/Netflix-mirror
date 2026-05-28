import React, { useEffect, useState } from 'react';
import './Banner.css';
import axios, { requests, fetchVideo } from '../../services/tmdb';
import { Play, Info } from 'lucide-react';

interface BannerProps {
  onPlay?: (videoId: string) => void;
}

const Banner: React.FC<BannerProps> = ({ onPlay }) => {
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchTrending);
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ]
      );
      return request;
    }
    fetchData();
  }, []);

  const handlePlay = async () => {
    if (movie) {
      const type = movie.media_type === 'tv' ? 'tv' : 'movie';
      const videoId = await fetchVideo(movie.id, type);
      if (videoId && onPlay) {
        onPlay(videoId);
      } else {
        alert("Sorry, no trailer available for this title.");
      }
    }
  };

  function truncate(str: string, n: number) {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  }

  return (
    <header
      className="banner"
      style={{
        backgroundSize: 'cover',
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>

        <div className="banner__buttons">
          <button className="banner__button banner__button--play" onClick={handlePlay}>
            <Play fill="black" size={20} /> Play
          </button>
          <button className="banner__button banner__button--info">
            <Info size={20} /> More Info
          </button>
        </div>

        <h1 className="banner__description">{truncate(movie?.overview, 150)}</h1>
      </div>

      <div className="banner--fadeBottom" />
    </header>
  );
};

export default Banner;
