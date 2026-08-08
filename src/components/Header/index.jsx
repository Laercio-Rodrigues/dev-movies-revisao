import Logo from '../../assets/logo.png';
import { Container, Li, Menu } from './styles';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <Container>
        <img src={Logo} alt="Logo-Dev-Movies"/>
      <Menu>
        <Li>
          <Link to="/">Home</Link>
        </Li>
        <Li>
          <Link to='/filmes'>Filmes</Link>
        </Li>
        <Li>
          <Link to='/series'>Séries</Link>
        </Li>
      </Menu>
    </Container>
  );
};

export default Header;
