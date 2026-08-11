import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Container } from './styles';
import {
  getMovieById,
  getMovieCredits,
  getMovieSimilar,
  getMovieVideos,
} from '../../services/getData';

const Detail = () => {

  const { id } = useParams();

  const [movie, setMovie] = useState();
  const [movieVideos, setMovieVideos] = useState();
  const [movieCredits, setMovieCredits] = useState();
  const [movieSimilar, setMovieSimilar] = useState();

  useEffect(() => {
    const getAllData = async () => {
      console.time('time');
      // Desta forma gasta pouco tempo
      Promise.all([
        getMovieById(id),
        getMovieVideos(id),
        getMovieCredits(id),
        getMovieSimilar(id),
      ])
        .then(([movie, videos, credits, similar]) => {
          console.log({ movie, videos, credits, similar });
          setMovie(movie);
          setMovieVideos(videos);
          setMovieCredits(credits);
          setMovieSimilar(similar);
        })
        .catch((error) => console.error(error));

      console.timeEnd('time');
    };

    getAllData();
  }, []);
  return (
    <Container>
      <div>Detalhe</div>
    </Container>
  );
};

export default Detail;
