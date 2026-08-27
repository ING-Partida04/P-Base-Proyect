import styled from "styled-components";

export const Image = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const Image_Circular = styled.img.withConfig({
    shouldForwardProp: (prop) =>
        !["size","border","color","align","background"].includes(prop),
})`
    width: ${({ size }) => size || "clamp(60px, 10vw, 120px)"};
    height: ${({ size }) => size || "clamp(60px, 10vw, 120px)"};
    border-radius: 50%;
    object-fit: cover;
    border: ${({ border }) => border || "clamp(2px, 0.4vw, 4px)"} solid ${({ color }) => color || "black"};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    background-color: ${({ background }) => background || 'transparent'};
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const Image_Rectangular = styled.img.withConfig({
    shouldForwardProp: (prop) =>
        !["width","height","border","color","align","background","radius"].includes(prop),
})`
    width: ${({ width }) => width || "auto"};
    height: ${({ height }) => height || "clamp(60px, 20vw, 180px)"};
    object-fit: cover;
    border: ${({ border }) => border || "clamp(2px, 0.4vw, 4px)"} solid ${({ color }) => color || "black"};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    background-color: ${({ background }) => background || 'transparent'};
    border-radius: ${({ radius }) => radius || "clamp(15px, 3vw, 30px)"};
    object-fit: contain;
    display: flex;
    align-items: center;
    justify-content: center;
`;