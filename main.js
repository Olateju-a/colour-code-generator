import { ColorUtils } from './color-utils.js';
// css imported in html

class ColorApp {
    constructor() {
        this.colorsContainer = document.getElementById('colors-container');
        this.generateBtn = document.getElementById('generate-btn');
        this.formatToggle = document.getElementById('format-toggle');
        this.currentFormat = 'hex'; // 'hex', 'rgb', 'hsl'
        this.currentHslColors = [];

        this.init();
    }

    init() {
        this.generateBtn.addEventListener('click', () => this.generatePalette());
        this.formatToggle.addEventListener('click', () => this.toggleFormat());

        // Initial generation
        this.generatePalette();

        // Handle Spacebar
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
                e.preventDefault();
                this.generatePalette();
            }
        });
    }

    generatePalette() {
        // Clear container
        this.colorsContainer.innerHTML = '';
        this.currentHslColors = [];

        // Pick a base hue
        const baseHue = ColorUtils.randomInt(0, 360);
        // We want monochromatic, so we vary lightness and saturation slightly
        // Let's generate 6 distinct lightness values to ensure variety

        const baseSaturation = ColorUtils.randomInt(25, 95); // Avoid too dull or too neon if desired

        // Generate 6 steps. We can just pick 6 lightness values.
        // To make it nice, let's span from dark to light or vice versa.
        // Let's create steps from 10% to 90%
        const steps = 6;
        for (let i = 0; i < steps; i++) {
            // Distribute lightness
            // e.g. 15, 29, 43, 57, 71, 85
            const lightness = Math.floor(15 + (i * (75 / (steps - 1))));

            // Add a tiny bit of random variation to saturation or hue for "natural" feel? 
            // Strictly monochromatic means same Hue. Let's keep strict hue, maybe slight sat variation.
            const saturation = Math.max(0, Math.min(100, baseSaturation + ColorUtils.randomInt(-5, 5)));

            this.currentHslColors.push({ h: baseHue, s: saturation, l: lightness });
        }

        // Render
        this.currentHslColors.forEach(color => {
            this.createColorCard(color);
        });
    }

    createColorCard(hsl) {
        const { h, s, l } = hsl;
        const card = document.createElement('div');
        card.className = 'color-card';

        // Calculate background
        const hex = ColorUtils.hslToHex(h, s, l);
        card.style.backgroundColor = hex;

        // Calculate text color for contrast
        const textColor = ColorUtils.getContrastColor(h, s, l);
        card.style.color = textColor;

        // Determine display string based on format
        let displayString = '';
        if (this.currentFormat === 'hex') {
            displayString = hex.toUpperCase();
        } else if (this.currentFormat === 'rgb') {
            const rgb = ColorUtils.hslToRgb(h, s, l);
            displayString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
        } else {
            displayString = `hsl(${h}, ${s}%, ${l}%)`;
        }

        const infoDiv = document.createElement('div');
        infoDiv.className = 'color-info';

        const codeSpan = document.createElement('span');
        codeSpan.className = 'color-code';
        codeSpan.textContent = displayString;

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
        `;
        copyBtn.title = "Copy Color";
        // Apply same contrast color to button
        copyBtn.style.borderColor = textColor;
        copyBtn.style.color = textColor;

        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(displayString).then(() => {
                this.showToast('Copied: ' + displayString);
            });
        });

        infoDiv.appendChild(codeSpan);
        infoDiv.appendChild(copyBtn);
        card.appendChild(infoDiv);

        this.colorsContainer.appendChild(card);

        // Animate in
        requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        });
    }

    toggleFormat() {
        const formats = ['hex', 'rgb', 'hsl'];
        const idx = formats.indexOf(this.currentFormat);
        this.currentFormat = formats[(idx + 1) % formats.length];
        this.formatToggle.textContent = `Format: ${this.currentFormat.toUpperCase()}`;

        // Re-render
        this.colorsContainer.innerHTML = '';
        this.currentHslColors.forEach(c => this.createColorCard(c));
    }

    showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = msg;
        document.body.appendChild(toast);

        // Trigger reflow
        toast.offsetHeight;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 2000);
    }
}

new ColorApp();
