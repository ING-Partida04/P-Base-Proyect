import styled from "styled-components";

export const Container_Page = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        !["background"].includes(prop),
})`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    width: 100%;
    height: 100vh;
    overflow: hidden;
    background-color: ${({ background }) => background || "rgb(0, 0, 0)" };
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    gap: clamp(2px, 0.5vw, 8px);
`;

export const Container_Content = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        !["type","direction"].includes(prop),
})`
    display: flex;
    flex-direction: ${({ direction }) => direction || "row"};
    align-items: center;
    justify-content: flex-start;
    ${({ type }) => type === "1" ? `
        flex: 1;
        height: 100%;
        min-width: 0;
        overflow-y: auto;
        background-color: transparent;
        gap: clamp(8px, 2vw, 16px);
        padding: 0px;`
    : `
        flex: 1;
        height: 100%;
        min-width: 0;
        overflow-y: hidden;
        background-color: rgba(22, 22, 22, 0.8);
        gap: clamp(4px, 2vw, 12px);
        padding-top: clamp(12px, 2vw, 20px);
        padding-right: clamp(12px, 2vw, 20px);
        padding-bottom: clamp(12px, 2vw, 20px);
        padding-left: clamp(2px, 1vw, 6px);`
    }    
    box-sizing: border-box;

    &::-webkit-scrollbar {
        width: clamp(2px, 2vw, 10px);
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.25);
        border-radius: clamp(2px, 2vw, 10px);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: rgba(255,255,255,0.45);
    }
`;

export const Container_Sidebar = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: fit-content;
    min-height: 100vh;
    background-color: rgba(22, 22, 22, 0.8);
    gap: clamp(4px, 2vw, 12px);
    padding-top: clamp(12px, 3vw, 32px);
    padding-right: clamp(6px, 2vw, 14px);
    padding-bottom: clamp(6px, 2vw, 14px);
    padding-left: clamp(6px, 2vw, 14px);
`;

export const Container_Navbar = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
    width: 100%;
    min-height: fit-content;
    background-color: transparent;
    gap: clamp(8px, 2vw, 16px);
    padding: clamp(12px, 2vw, 20px) clamp(6px, 2vw, 14px);
    box-sizing: border-box;
`;

export const Container_Footer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: fit-content;
    margin-top: auto;
    background-color: transparent;
    gap: clamp(4px, 2vw, 12px);
    padding: clamp(12px, 2vw, 20px) clamp(6px, 2vw, 14px);
    box-sizing: border-box;
`;

export const Container_Modal = styled.div`
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
`;

export const Container_Content_W = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        !["direction","type","align","justify","width","color","radius","gap","padding","scroll"].includes(prop),
})`
    display: flex;
    flex-direction: ${({ direction }) => direction || "row"};
    ${({ type }) => type === "1" ? "flex-wrap: wrap;" : ""}
    align-items: ${({ align, direction }) => direction === "column" ? (align === "1" ? "flex-start" : align === "2" ? "flex-end" : align === "3"? "stretch" : align === "4"? "baseline" : "center") : "center" };
    justify-content: ${({ justify }) => justify === "1" ? "flex-start" : justify === "2" ? "flex-end" : justify === "3"? "space-between" : justify === "4"? "space-around" : justify === "5"? "space-evenly" : "center"};
    width: ${({ width }) => width || "100%"};
    height: fit-content;
    background-color: ${({ color }) => color || 'transparent'};
    border-radius: ${({ radius }) => radius || "clamp(16px, 2vw, 24px)"};
    gap: ${({ gap }) => gap || "clamp(4px, 2vw, 12px)"};
    padding: ${({ padding }) => padding || "clamp(8px, 2vw, 16px)"}; 
    box-sizing: border-box;
    ${({ scroll }) => scroll === "active" ? `
        overflow-y: auto;
        max-height: 100%;` : ""} 

    &::-webkit-scrollbar {
        width: clamp(2px, 2vw, 10px);
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.25);
        border-radius: clamp(2px, 2vw, 10px);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: rgba(255,255,255,0.45);
    }
`;

export const Container_Content_H = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        !["direction","type","align","justify","height","color","radius","gap","padding","scroll"].includes(prop),
})`
    display: flex;
    flex-direction: ${({ direction }) => direction || "row"};
    ${({ type }) => type === "1" ? "flex-wrap: wrap;" : ""}
    align-items: ${({ align }) => align === "1" ? "flex-start" : align === "2" ? "flex-end" : align === "3"? "stretch" : align === "4"? "baseline" : "center" };
    justify-content: ${({ justify, direction }) => direction === "column" ? (justify === "1" ? "flex-start" : justify === "2" ? "flex-end" : justify === "3"? "space-between" : justify === "4"? "space-around" : justify === "5"? "space-evenly" : "center") : "center"};
    width: fit-content;
    height: ${({ height }) => height || "100%"};
    background-color: ${({ color }) => color || 'transparent'};
    border-radius: ${({ radius }) => radius || "clamp(16px, 2vw, 24px)"};
    gap: ${({ gap }) => gap || "clamp(4px, 2vw, 12px)"};
    padding: ${({ padding }) => padding || "clamp(8px, 2vw, 16px)"}; 
    box-sizing: border-box;
    ${({ scroll }) => scroll === "active" ? `
        overflow-y: auto;
        max-height: 100%;` : ""} 

    &::-webkit-scrollbar {
        width: clamp(2px, 2vw, 10px);
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.25);
        border-radius: clamp(2px, 2vw, 10px);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: rgba(255,255,255,0.45);
    }
`;

export const Container_Content_WH = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        !["direction","type","align","justify","width","height","color","radius","gap","padding"].includes(prop),
})`
    display: flex;
    flex-direction: ${({ direction }) => direction || "row"};
    ${({ type }) => type === "1" ? "flex-wrap: wrap;" : ""}
    align-items: ${({ align }) => align === "1" ? "flex-start" : align === "2" ? "flex-end" : align === "3"? "stretch" : align === "4"? "baseline" : "center"};
    justify-content: ${({ justify }) => justify === "1" ? "flex-start" : justify === "2" ? "flex-end" : justify === "3"? "space-between" : justify === "4"? "space-around" : justify === "5"? "space-evenly" : "center"};
    width: ${({ width }) => width || "100%"};
    height: ${({ height }) => height || "100%"};
    background-color: ${({ color }) => color || 'transparent'};
    border-radius: ${({ radius }) => radius || "clamp(16px, 2vw, 24px)"};
    gap: ${({ gap }) => gap || "clamp(4px, 2vw, 12px)"};
    padding: ${({ padding }) => padding || "clamp(8px, 2vw, 16px)"};
    box-sizing: border-box;
`;

export const Container_Circular = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        !["size","color","padding"].includes(prop),
})`
    width: ${({ size }) => size || "clamp(40px, 5vw, 70px)"};
    height: ${({ size }) => size || "clamp(40px, 5vw, 70px)"};
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: ${({ color }) => color || "transparent"};
    padding: ${({ padding }) => padding || "clamp(12px, 2vw, 20px)"};
    box-sizing: border-box;
`;