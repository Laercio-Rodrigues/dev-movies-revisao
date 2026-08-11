import Header from '../../components/Header';
import {
  Background,
  Container,
  ContainerButtons,
  Info,
  Poster,
} from './styles';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Button from '../../components/Button';
import Slider from '../../components/Slider';
import { getImages } from '../../utils/getImages';
import Modal from '../../components/Modal';
import {
  getMovies,
  getPopularSeries,
  getTopMovies,
  getTopPeople,
  getTopSeries,
} from '../../services/getData';

const Home = () => {
  const [movie, setMovie] = useState();
  const [topMovies, setTopMovies] = useState();
  const [topSeries, setTopSeries] = useState();
  const [popularSeries, setPopularSeries] = useState();
  const [topPeople, setTopPeople] = useState();
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {

// Desta forma gasta muito tempo
    // const getAllData = async () => {
    //   console.time('time');
    //   setMovie(await getMovies());
    //   setTopMovies(await getTopMovies());
    //   setTopSeries(await getTopSeries());
    //   setPopularSeries(await getPopularSeries());
    //   setTopPeople(await getTopPeople());
    //   console.timeEnd('time');
    // };

    const getAllData = async () => {
      console.time('time');
      // Desta forma gasta pouco tempo
      Promise.all([
        getMovies(),
        getTopMovies(),
        getTopSeries(),
        getPopularSeries(),
        getTopPeople(),
      ])
        .then(([movie, topMovies, topSeries, popularSeries, topPeople]) => {
          setMovie(movie);
          setTopMovies(topMovies);
          setTopSeries(topSeries);
          setPopularSeries(popularSeries);
          setTopPeople(topPeople);
        })
        .catch((error) => console.error(error));

      console.timeEnd('time');
    };

    getAllData();
  }, []);

  return (
    <>
      {movie && (
        <Background $isImg={getImages(movie.backdrop_path)}>
          {showModal && (
            <Modal movieId={movie.id} setShowModal={setShowModal} />
          )}
          <Container>
            <Info>
              <h1>{movie.title}</h1>
              <p>{movie.overview}</p>
              <ContainerButtons>
                <Button red onClick={() => navigate(`/detalhe/${movie.id}`)}>
                  Assistir Agora
                </Button>
                <Button onClick={() => setShowModal(true)}>
                  Assistir Trailer
                </Button>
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
