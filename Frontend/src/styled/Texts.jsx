import styled from "styled-components";

export const Text_Color = styled.a.withConfig({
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

export const Text_Progress = styled.a.withConfig({
    shouldForwardProp: (prop) =>
        !["color","style","type","size","text","align","width","height","radius","padding","progress"].includes(prop),
})`
    color: ${({ color }) => color === "white" ? "white" : "black"};
    font-family: Work Sans;
    font-style: ${({ style }) => style || "normal"};
    font-optical-sizing: auto;
    font-weight: ${({ type }) => type === "1" ? 500 : type === "2" ? 600 : type === "3" ? 700 : type === "4" ? 800 : type === "5" ? 900 : 400};
    font-size: ${({ size }) => size || `clamp(8px, 2vw, 16px)`};
    text-align: ${({ text }) => text || "center"};
    ${({ align }) => align === "left" ? "margin-right: auto" : align === "right" ? "margin-left: auto" : ""};
    cursor: inherit;
    width: ${({ width }) => width || "100%"};
    height: ${({ height }) => height || "100%"};
    border-radius: ${({ radius }) => radius || "clamp(10px, 2vw, 18px)"};
    border: clamp(1px, 0.24vw, 2px) solid ${({ color }) => color === "white" ? "white" : "black"};
    border-right-width: clamp(4px, 1vw, 8px);
    border-bottom-width: clamp(4px, 1vw, 8px);
    padding: ${({ padding }) => padding || 'clamp(4px, 2vw, 12px) clamp(12px, 2vw, 20px)'};  
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${({ progress = 0, color = "black" }) => {

        let r, g, b;

        if (progress <= 50) {
            // Verde -> Amarillo
            const ratio = progress / 50;

            r = Math.round(0 + (255 * ratio));
            g = Math.round(200 + (200 - 200) * ratio);
            b = 0;

        } else {
            // Amarillo -> Rojo
            const ratio = (progress - 50) / 50;

            r = 255;
            g = Math.round(200 - (200 * ratio));
            b = 0;
        }

        // Ajustar intensidad según color del texto
        if (color === "white") {

            // Oscurecer fondo
            r = Math.round(r * 0.85);
            g = Math.round(g * 0.85);
            b = Math.round(b * 0.85);

        } else if (color === "black") {

            // Aclarar fondo
            r = Math.round(r + ((255 - r) * 0.25));
            g = Math.round(g + ((255 - g) * 0.25));
            b = Math.round(b + ((255 - b) * 0.25));
        }

        return `
            linear-gradient(
                to right,
                rgb(${r}, ${g}, ${b}) ${progress}%,
                transparent ${progress}%
            )
        `;
    }};
`;