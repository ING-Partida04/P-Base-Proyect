import styled from "styled-components";

export const Icon = styled.span.withConfig({
    shouldForwardProp: (prop) =>
        !["color","size","align"].includes(prop),
})`
    color: ${({ color }) => color || "inherit"};
    font-size: ${({ size }) => size || `clamp(8px, 2vw, 16px)`};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    background-color: transparent;
    cursor: inherit;
    display: flex;
    align-items: center;
    justify-content: center;
`;