import styled from 'styled-components';

import { getTextColor,adjustColor } from './utils/ColorContrast';

export const Button_Color = styled.button.withConfig({
    shouldForwardProp: (prop) =>
        !["width","height","background","radius","padding","gap","align"].includes(prop),
})`
    width: ${({ width }) => width || "fit-content"};
    height: ${({ height }) => height ||"fit-content"};
    border: clamp(1px, 0.24vw, 2px) solid ${({ background }) => getTextColor(background || 'black')};
    border-right-width: clamp(4px, 1vw, 8px);
    border-bottom-width: clamp(4px, 1vw, 8px);
    border-radius: ${({ radius }) => radius || "clamp(10px, 2vw, 18px)"};
    background-color: ${({ background }) => background || 'transparent'};
    color: ${({ background }) => getTextColor(background || 'black')};  
    padding: ${({ padding }) => padding || 'clamp(4px, 2vw, 12px) clamp(12px, 2vw, 20px)'};     
    gap: ${({ gap }) => gap || 'clamp(4px, 2vw, 12px)'};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    display: inline-flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    cursor: pointer;
    transition: background-color 0.4s, transform 0.4s;      
    
    &:not(:disabled):hover {
        transform: scale(1.1);
        background: ${({ background }) => adjustColor(background || "rgb(142, 147, 148)",0.10)};
        color: ${({ background }) => getTextColor(adjustColor(background || "rgb(142, 147, 148)",0.10))};
    }

    &:not(:disabled):active {
        transform: scale(0.98);
        background: ${({ background }) => adjustColor(background || "rgb(142, 147, 148)",0.05)};
        color: ${({ background }) => getTextColor(adjustColor(background || "rgb(142, 147, 148)",0.05))};
    }

    &:disabled {
        cursor: not-allowed;
        background: rgba(84, 88, 89, 0.5);
    }
`;

export const Button_Link = styled.button.withConfig({
    shouldForwardProp: (prop) =>
        !["color","padding","gap","align"].includes(prop),
})`
    width: fit-content;
    height: fit-content;
    border: none;
    background-color: transparent;
    color: ${({ color }) => color || 'black'};  
    padding: ${({ padding }) => padding || '0px'};     
    gap: ${({ gap }) => gap || '0px'};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    display: inline-flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    cursor: pointer;
    transition: background-color 0.4s, transform 0.4s;

    &:not(:disabled):hover {
        transform: scale(1.1);
        text-decoration: underline; 
        color: ${({ color }) => adjustColor(color || 'black',0.10)};
    }

    &:not(:disabled):active {
        transform: scale(0.98);
        text-decoration: underline; 
        color: ${({ color }) => adjustColor(color || 'black',0.05)};
    }

    &:disabled {
        cursor: not-allowed;
        text-decoration: underline; 
        color: rgba(84, 88, 89, 0.9);
    }
`;

export const Button_Icon = styled.button.withConfig({
    shouldForwardProp: (prop) =>
        !["width","height","radius","color","padding","gap","background","align"].includes(prop),
})`
    width: ${({ width }) => width || "fit-content"};
    height: ${({ height }) => height ||"fit-content"};
    border: none;
    border-radius: ${({ radius }) => radius || "clamp(10px, 2vw, 18px)"};
    background-color: transparent;
    color: ${({ color }) => getTextColor(color || 'black')};  
    padding: ${({ padding }) => padding || '0px'};     
    gap: ${({ gap }) => gap || '0px'};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    display: inline-flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    cursor: pointer;
    transition: background-color 0.4s, transform 0.4s;

    &:not(:disabled):hover {
        transform: scale(1.1);
        background: ${({ background }) => adjustColor(background || "rgb(142, 147, 148)",0.60)};
        color: ${({ background }) => getTextColor(adjustColor(background || "rgb(142, 147, 148)",0.60))};
    }   
        
    &:not(:disabled):active {
        transform: scale(0.98);
        background: ${({ background }) => adjustColor(background || "rgb(142, 147, 148)",0.70)};
        color: ${({ background }) => getTextColor(adjustColor(background || "rgb(142, 147, 148)",0.70))};
    }

    &:disabled {
        cursor: not-allowed;
        background: rgba(84, 88, 89, 0.5);
    }
`;

export const Button_Upload = styled.button.withConfig({
    shouldForwardProp: (prop) =>
        !["height","width","background","border","radius","color","active"].includes(prop),
})`
    width: ${({ width }) => width || "100%"};
    height: ${({ height }) => height || "100%"};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: ${({ background }) => background || "rgba(255, 255, 255, 0.02)"};
    color: ${({ background }) => getTextColor(background || "rgb(0, 0, 0)")};
    border: ${({ border }) => border || "clamp(2px, 1vw, 6px)"} dashed rgb(120, 120, 120);
    border-radius: ${({ radius }) => radius || "clamp(10px, 2vw, 18px)"};
    cursor: pointer;
    transition: background-color 0.4s, transform 0.4s;

    ${({ active, background, color }) =>
        active
            ? `
                transform: scale(1.1);
                background: ${adjustColor(background || "rgba(255, 255, 255, 0.02)", 0.85)};
                border-color: ${adjustColor(color || "rgb(0, 150, 255)", 0.05)};
                color: ${getTextColor(adjustColor(background || "rgb(0, 0, 0)", 0.40))};
            `
            : ""
    }
    
    &:not(:disabled):hover {
        transform: scale(1.1);
        background: ${({ background }) => adjustColor(background || "rgba(255, 255, 255, 0.02)", 0.85)};
        border-color: ${({ color }) => adjustColor(color || "rgb(0, 150, 255)", 0.05)};
        color: ${({ background }) => getTextColor(adjustColor(background || "rgb(0, 0, 0)", 0.40))};
    }

    &:not(:disabled):active {
        transform: scale(0.98);
        background: ${({ background }) => adjustColor(background || "rgba(255, 255, 255, 0.02)", 0.90)};
        border-color: ${({ color }) => adjustColor(color || "rgb(0, 150, 255)", 0.10)};
        color: ${({ background }) => getTextColor(adjustColor(background || "rgb(0, 0, 0)", 0.30))};
    }

    &:disabled {
        cursor: not-allowed;
        background: rgba(84, 88, 89, 0.5);
    }
`;

export const Button_Image_Circular = styled.button.withConfig({
    shouldForwardProp: (prop) =>
        !["size","border","padding","color"].includes(prop),
})`
    width: ${({ size }) => size || "clamp(60px, 10vw, 120px)"};
    height: ${({ size }) => size || "clamp(60px, 10vw, 120px)"};
    border: ${({ border }) => border || "clamp(2px, 1vw, 6px)"} solid ${({ color }) => color || "#4caf50"};
    border-radius: 50%;
    padding: ${({ padding }) => padding || "clamp(8px, 2vw, 16px)"};
    overflow: hidden;
    cursor: pointer;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.4s, border-color 0.4s;

    &:not(:disabled):hover {
        transform: scale(1.1);
        border-color: ${({ color }) => adjustColor(color || "#4caf50", 0.30)};
    }

    &:not(:disabled):active {
        transform: scale(0.98);
        border-color: ${({ color }) => adjustColor(color || "#4caf50", 0.40)};
    }

    &:disabled {
        cursor: not-allowed;
        background: rgba(84, 88, 89, 0.5);
    }
`;