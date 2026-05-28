import React, { useEffect, useState } from 'react';
import './Row.css';
import axios, { fetchVideo } from '../../services/tmdb';

interface RowProps {
  title: string;
  fetchUrl: string;
  isLargeRow?: boolean;
  onSelect?: (videoId: string) => void;
}

const Row: React.FC<RowProps> = ({ title, fetchUrl, isLargeRow = false, onSelect }) => {
  const [movies, setMovies] = useState<any[]>([]);
  const base_url = "https://image.tmdb.org/t/p/original/";

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  const handleClick = async (movie: any) => {
    const type = movie.media_type === 'tv' || title.includes("TV") || title.includes("ORIGINALS") ? 'tv' : 'movie';
    const videoId = await fetchVideo(movie.id, type);
    if (videoId && onSelect) {
      onSelect(videoId);
    } else {
      alert("Sorry, no trailer available for this title.");
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
            <img
              key={movie.id}
              onClick={() => handleClick(movie)}
              className={`row__poster ${isLargeRow && "row__posterLarge"}`}
              src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
              alt={movie.name}
            />
          )
        ))}
      </div>
    </div>
  );
};

export default Row;
