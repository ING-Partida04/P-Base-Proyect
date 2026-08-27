import styled from "styled-components";

export const Label_Color = styled.label.withConfig({
    shouldForwardProp: (prop) =>
        !["color","style","decoration","type","size","text","align","padding"].includes(prop),
})`
    color: ${({ color }) => color || "inherit"};
    font-family: Work Sans;
    font-style: ${({ style }) => style || "normal"};
    text-decoration: ${({ decoration }) => decoration || 'none'};
    font-optical-sizing: auto;
    font-weight: ${({ type }) => type === "1" ? 500 : type === "2" ? 600 : type === "3" ? 700 : type === "4" ? 800 : type === "5" ? 900 : 400};
    font-size: ${({ size }) => size || `clamp(8px, 2vw, 16px)`};
    text-align: ${({ text }) => text || "center"};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : align === "bottom" ? "margin-top: auto" : align === "top" ? "margin-bottom: auto" : ""};
    padding: ${({ padding }) => padding || '0px'};
    cursor: inherit;
    display: flex;
    align-items: center;
    justify-content: center;
`;