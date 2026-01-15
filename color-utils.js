export class ColorUtils {
    /**
     * Converts HSL to Hex
     * @param {number} h Hue (0-360)
     * @param {number} s Saturation (0-100)
     * @param {number} l Lightness (0-100)
     * @returns {string} Hex code
     */
    static hslToHex(h, s, l) {
        l /= 100;
        const a = s * Math.min(l, 1 - l) / 100;
        const f = n => {
            const k = (n + h / 30) % 12;
            const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
            return Math.round(255 * color).toString(16).padStart(2, '0');
        };
        return `#${f(0)}${f(8)}${f(4)}`;
    }

    /**
     * Converts HSL to RGB object
     * @param {number} h
     * @param {number} s
     * @param {number} l
     * @returns {object} {r, g, b}
     */
    static hslToRgb(h, s, l) {
        l /= 100;
        const a = s * Math.min(l, 1 - l) / 100;
        const f = n => {
            const k = (n + h / 30) % 12;
            const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
            return Math.round(255 * color);
        };
        return { r: f(0), g: f(8), b: f(4) };
    }

    static rgbToHex(r, g, b) {
        return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
    }

    /**
     * Calculates luminance of a color
     * @param {number} r
     * @param {number} g
     * @param {number} b
     */
    static getLuminance(r, g, b) {
        const a = [r, g, b].map(v => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    }

    /**
     * Returns either black or white depending on contrast ratio
     * @param {number} h
     * @param {number} s
     * @param {number} l
     */
    static getContrastColor(h, s, l) {
        const rgb = this.hslToRgb(h, s, l);
        const lum = this.getLuminance(rgb.r, rgb.g, rgb.b);
        // White luminance is 1, Black is 0
        // Contrast ratio = (L1 + 0.05) / (L2 + 0.05)
        const whiteContrast = (1 + 0.05) / (lum + 0.05);
        const blackContrast = (lum + 0.05) / (0 + 0.05);

        return whiteContrast > blackContrast ? '#FFFFFF' : '#000000';
    }

    /**
     * Generates a random integer between min and max
     */
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}
