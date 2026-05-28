import axios from 'axios';

const API_KEY = 'f5565ecc5b91b162545535c77efc14ac';
const BASE_URL = 'https://api.themoviedb.org/3';

export const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
};

export const fetchVideo = async (id: number, type: 'movie' | 'tv' = 'movie') => {
  try {
    const response = await instance.get(`/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`);
    const trailer = response.data.results.find((vid: any) => vid.type === 'Trailer' && vid.site === 'YouTube');
    return trailer ? trailer.key : null;
  } catch (error) {
    console.error("Error fetching video:", error);
    return null;
  }
};

const instance = axios.create({
  baseURL: BASE_URL,
});

export default instance;
