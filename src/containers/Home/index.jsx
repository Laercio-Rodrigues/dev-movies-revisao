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

const Home = () => {
  const [movie, setMovie] = useState();
  const [topMovies, setTopMovies] = useState();

  useEffect(() => {
    const getMovies = async () => {
      const {
        data: { results },
      } = await api.get('/movie/popular');

      setMovie(results[2]);
    };

    const getTopMovies = async () => {
      const {
        data: { results },
      } = await api.get('/movie/top_rated');


      console.log(results);
      setTopMovies(results);

    };

    getMovies();
    getTopMovies();
  }, []);

  return (
    <>
      {movie && (
        <Background
          $isImg={getImages(movie.backdrop_path)}
        >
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
              <img
                src={getImages(movie.poster_path)}
                alt={movie.title}
              />
            </Poster>
          </Container>
        </Background>
      )}
      {topMovies && <Slider info={topMovies} title={'Top Filmes'} />}
    </>
  );
};

export default Home;

// chave api do themoviedb: 76631a423c2f9dc4111e911009369e30
