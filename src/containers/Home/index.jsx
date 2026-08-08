import api from '../../services/api';
import Header from '../../components/Header';
import {
  Background,
  Container,
  ContainerButtons,
  Info,
  Poster,
} from './styles';
import { useEffect, useState } from 'react';
import Button from '../../components/Button';
import Slider from '../../components/Slider';
import { getImages } from '../../utils/getImages';
import Modal from '../../components/Modal';

const Home = () => {
  const [movie, setMovie] = useState();
  const [topMovies, setTopMovies] = useState();
  const [topSeries, setTopSeries] = useState();
  const [popularSeries, setPopularSeries] = useState();
  const [topPeople, setTopPeople] = useState();

  useEffect(() => {
    const getMovies = async () => {
      const {
        data: { results },
      } = await api.get('/movie/popular');

      console.log(results);
      setMovie(results[2]);
    
    };

    const getTopMovies = async () => {
      const {
        data: { results },
      } = await api.get('/movie/top_rated');

      setTopMovies(results);
    };

    const getTopSeries = async () => {
      const {
        data: { results },
      } = await api.get('/tv/top_rated');

      setTopSeries(results);
    };

    const getPopularSeries = async () => {
      const {
        data: { results },
      } = await api.get('/tv/popular');

      setPopularSeries(results);
    };

    const getTopPeople = async () => {
      const {
        data: { results },
      } = await api.get('/person/popular');

      console.log('top-Artistas', results);
      setTopPeople(results);
    };

    getMovies();
    getTopMovies();
    getTopSeries();
    getPopularSeries();
    getTopPeople();
  }, []);

  return (
    <>
      {movie && (
        <Background $isImg={getImages(movie.backdrop_path)}>
          <Modal movieId={movie.id} />
          <Container>
            <Info>
              <h1>{movie.title}</h1>
              <p>{movie.overview}</p>
              <ContainerButtons>
                <Button red>Assistir Filme</Button>
                <Button>Assistir Trailer</Button>
              </ContainerButtons>
            </Info>
            <Poster>
              <img src={getImages(movie.poster_path)} alt={movie.title} />
            </Poster>
          </Container>
        </Background>
      )}
      {topMovies && <Slider info={topMovies} title={'Top Filmes'} />}
      {topSeries && <Slider info={topSeries} title={'Top Séries'} />}
      {popularSeries && (
        <Slider info={popularSeries} title={'Séries Populares'} />
      )}
      {topPeople && <Slider info={topPeople} title={'Top Artistas'} />}
    </>
  );
};

export default Home;

// chave api do themoviedb: 76631a423c2f9dc4111e911009369e30
