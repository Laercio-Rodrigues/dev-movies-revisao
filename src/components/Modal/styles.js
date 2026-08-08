import styled, { css} from "styled-components";

export const Background = styled.div`
   height: 100vh;
   width: 100vw;
   background-color: rgba(0, 0, 0, 0.7);
   z-index: 999;
   position: absolute;
   display: flex;
   justify-content: center;
   align-items: center;

`
export const Container = styled.div`
   background: #000;
   width: 70%;
   display: flex;
   justify-content: center;
   align-items: center;
   position: fixed;
   padding: 50px;
   max-width: 1200px;

   iframe {
      border: none;

   }
`