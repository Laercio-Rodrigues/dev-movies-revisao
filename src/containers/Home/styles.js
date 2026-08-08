import styled from 'styled-components';

export const Background = styled.div`
  background-image: url(${(props) => props.$isImg});
  height: 100vh;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative; /* necessário pro ::before funcionar corretamente */

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
  }

  @media (max-width: 768px) {
    height: auto;
    min-height: 100vh;
    padding: 40px 0;
  }
`;

export const Container = styled.div`
  z-index: 2;
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 100%;
  max-width: 1200px;
  width: 100%;

    @media (max-width: 880px) {
    flex-direction: column-reverse;
    gap: 20px;
    padding: 0 20px;
  }
  

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    gap: 20px;
    padding: 0 20px;
  }
`;

export const Info = styled.div`
  padding: 20px;
  width: 50%;

  h1 {
    font-size: 5rem;
    font-weight: 700;
    color: #ffffff;
  }

  p {
    font-size: 20px;
    font-weight: 500;
    color: #ffffff;
    margin-top: 30px;
    margin-bottom: 20px;
  }

    @media (max-width: 880px) {
    width: 100%;
    text-align: center;

    h1 {
      font-size: 2.5rem;
    }

    p {
      font-size: 16px;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    text-align: center;

    h1 {
      font-size: 2.5rem;
    }

    p {
      font-size: 16px;
    }
  }

  @media (max-width: 480px) {
    h1 {
      font-size: 2rem;
    }
  }
`;

export const Poster = styled.div`
  z-index: 2;

  img {
    width: 300px;
    border-radius: 30px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);

    &:hover {
      transform: scale(1.01);
      filter: brightness(1.09);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.50);
    }
  }

    @media (max-width: 880px) {
    img {
      width: 350px;
    }
  }

  @media (max-width: 768px) {
    img {
      width: 250px;
    }
  }

  @media (max-width: 480px) {
    img {
      width: 180px;
    }
  }
`;

export const ContainerButtons = styled.div`
  display: flex;
  gap: 20px;

  @media (max-width: 880px) {
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }
`;
