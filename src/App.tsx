import { useState } from 'react';
import './App.css';
import './styles/globals.css';
import Navbar from './components/Navbar/Navbar';
import Banner from './components/Banner/Banner';
import Row from './components/Row/Row';
import VideoPlayer from './components/VideoPlayer/VideoPlayer';
import { requests } from './services/tmdb';

function App() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  // Function to simulate playing a video
  const playVideo = (videoId: string = "dQw4w9WgXcQ") => {
    setSelectedVideo(videoId);
  };

  return (
    <div className="app">
      <Navbar />
      <Banner onPlay={playVideo} />
      
      <div className="app__rows">
        <Row 
          title="NETFLIX ORIGINALS" 
          fetchUrl={requests.fetchNetflixOriginals} 
          isLargeRow 
          onSelect={playVideo}
        />
        <Row title="Trending Now" fetchUrl={requests.fetchTrending} onSelect={playVideo} />
        <Row title="Top Rated" fetchUrl={requests.fetchTopRated} onSelect={playVideo} />
        <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} onSelect={playVideo} />
        <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} onSelect={playVideo} />
        <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} onSelect={playVideo} />
        <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} onSelect={playVideo} />
        <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} onSelect={playVideo} />
      </div>

      {selectedVideo && (
        <VideoPlayer 
          videoId={selectedVideo} 
          onClose={() => setSelectedVideo(null)} 
        />
      )}
    </div>
  );
}

export default App;
