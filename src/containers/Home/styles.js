import styled from "styled-components";

export const Background = styled.div`
    background-image: url(${(props) => props.$isImg});
    height: 100vh;
    background-position: center 36%;
    background-size: cover;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
    }
`
// Vou revisar

