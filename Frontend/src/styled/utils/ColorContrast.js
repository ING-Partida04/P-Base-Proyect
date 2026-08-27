export function getTextColor (color) {
    if (!color) return "#ffffff";

    const namedColors = {
        white: [255, 255, 255],
        black: [0, 0, 0],
    };

    let r, g, b;

    const lowerColor = color.toLowerCase();

    if (namedColors[lowerColor]) {

        [r, g, b] = namedColors[lowerColor];

    } else if (color.startsWith("#")) {

        const hex = color.replace("#", "");

        if (hex.length === 3) {
            r = parseInt(hex[0] + hex[0], 16);
            g = parseInt(hex[1] + hex[1], 16);
            b = parseInt(hex[2] + hex[2], 16);
        } else {
            r = parseInt(hex.substring(0, 2), 16);
            g = parseInt(hex.substring(2, 4), 16);
            b = parseInt(hex.substring(4, 6), 16);
        }

    } else if (color.startsWith("rgb")) {

        const values = color.match(/\d+/g);

        r = Number(values[0]);
        g = Number(values[1]);
        b = Number(values[2]);

    } else {

        return "#ffffff";
    }

    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 150
        ? "black"
        : "white";
}

export const adjustColor = (color, amount = 0.2) => {
    let r, g, b;

    if (!color) return color;

    if (!color.startsWith("#") && !color.startsWith("rgb")) {
        const element = document.createElement("div");

        element.style.color = color;

        if (!element.style.color) return color;

        document.body.appendChild(element);

        const computedColor = getComputedStyle(element).color;

        document.body.removeChild(element);

        const rgb = computedColor.match(/\d+/g);

        if (!rgb || rgb.length < 3) return color;

        [r, g, b] = rgb.map(Number);

    } else if (color.startsWith("#")) {

        let hex = color.replace("#", "");

        if (hex.length === 3) {
            hex = hex
                .split("")
                .map(char => char + char)
                .join("");
        }

        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);

    } else {

        const rgb = color.match(/\d+/g);

        if (!rgb || rgb.length < 3) return color;

        [r, g, b] = rgb.map(Number);
    }

    const brightness =
        (r * 299 + g * 587 + b * 114) / 1000;

    let newR;
    let newG;
    let newB;

    if (brightness > 128) {
        newR = r * (1 - amount);
        newG = g * (1 - amount);
        newB = b * (1 - amount);
    } else {
        newR = r + (255 - r) * amount;
        newG = g + (255 - g) * amount;
        newB = b + (255 - b) * amount;
    }

    return `rgb(
        ${Math.round(newR)},
        ${Math.round(newG)},
        ${Math.round(newB)}
    )`;
};