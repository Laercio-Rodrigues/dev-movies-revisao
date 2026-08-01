import api from "../../services/api";
import { Background } from "./styles";

const Home = () => {
// https://image.tmdb.org/t/p/original//x0nvYzQpyJc5pdT9lMnkMuYAg0O.jpg

    const getMovies = async () => {
        const data = await api.get('/movie/popular')

       console.log(data) 
    }
    
    getMovies()

  return (
    <Background $isImg='https://image.tmdb.org/t/p/original//muMwJAiMtReEHLKpKMWt2rMkYF7.jpg'>
      <h1>Home</h1>
      <p>Essa é a Home</p>
    </Background>
  );
};

export default Home;

// chave api do themoviedb: 76631a423c2f9dc4111e911009369e30
