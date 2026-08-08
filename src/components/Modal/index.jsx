import { useEffect, useState } from 'react';
import { Background, Container } from './styles';
import api from '../../services/api';

const Modal = ({ movieId }) => {
  const [movie, setMovie] = useState();

  useEffect(() => {
    const getMovies = async () => {
      const {
        data: { results },
      } = await api.get(`/movie/${movieId}/videos`);

      console.log(results[2]);
      setMovie(results[2]);
    };

    getMovies();
  }, []);

  return (
    <Background>
      {movie && (
        <Container>
          <iframe
            src={`https://www.youtube.com/embed/${movie.key}`}
            title="YouTube video player"
            height="500px"
            width="100%"
          ></iframe>
        </Container>
      )}
    </Background>
  );
};

export default Modal;
