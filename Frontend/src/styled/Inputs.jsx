import styled from "styled-components";

import { adjustColor } from "./utils/ColorContrast";

export const Input_Color = styled.input.withConfig({
    shouldForwardProp: (prop) =>
        !["width","height","color","radius","padding","align","text"].includes(prop),
})`
    width: ${({ width }) => width || "100%"};
    height: ${({ height }) => height || "fit-content"};
    border: clamp(1px, 0.24vw, 2px) solid ${({ color }) => color || "black"};
    border-right-width: clamp(4px, 1vw, 8px);
    border-bottom-width: clamp(4px, 1vw, 8px);
    border-radius: ${({ radius }) => radius || "clamp(10px, 2vw, 18px)"};
    background-color: transparent;
    color: ${({ color }) => color || "black"};
    padding: ${({ padding }) => padding || "clamp(8px, 1vw, 12px) clamp(12px, 2vw, 20px)"};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    box-sizing: border-box;
    outline: none;
    font-family: Work Sans;
    font-weight: 400;
    font-size: ${({ text }) => text || "clamp(8px, 2vw, 16px)"};

    transition:
        background-color 0.4s,
        transform 0.4s,
        border-color 0.4s;

    &::placeholder {
        color: ${({ color }) => color || "black"};
        font-style: italic;
        opacity: 0.6;
    }

    &:not(:disabled):hover {
        transform: scale(1.1);
        background: rgba(100, 96, 96, 0.5);
        color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.15)};
        border-color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.15)};

        &::placeholder {
            color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.15)};
            opacity: 0.6;
        }
    }

    &:not(:disabled):active {
        transform: scale(0.98);
        background: rgba(100, 96, 96, 0.3);
        color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.10)};
        border-color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.10)};

        &::placeholder {
            color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.10)};
            opacity: 0.6;
        }
    }

    &:not(:disabled):focus {
        transform: scale(1.02);
        background: rgba(100, 96, 96, 0.3);
        color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.10)};
        border-color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.10)};

        &::placeholder {
            color: ${({ color }) => adjustColor(color ||"rgb(0, 0, 0)",0.10)};
            opacity: 0.6;
        }
    }

    &:disabled {
        cursor: not-allowed;
        background: rgba(84, 88, 89, 0.5);
    }
`;