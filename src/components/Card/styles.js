import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 200px;
    height: 100%;
    display: block;
    transition: all 0.1s ease-in-out;
    border-radius: 5px;
  }

  h3 {
    color: #ffffff;
    margin-top: 15px;
  }

  &:hover {
   transform: scale(1.05) translateY(-6px);
   filter: brightness(1.08);
   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);

    /* transform: scale(1.08) translateY(-6px);
    filter: brightness(1.08);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45); */
  }
`;
