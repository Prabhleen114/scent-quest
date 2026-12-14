# scent-quest

Interactive apothecary loadout builder for custom **Candles**, **Artisan Soaps**, and **Fine Perfumes**, calibrated to live in-stock SKUs from [ekorabazaar.in](https://ekorabazaar.in).

## Features
- **Craft Switcher (Candle / Soap / Perfume)**: Filters bases, scents, colorants, and finishing vessels to the selected formulation domain.
- **Safety Calibration**: Soap and Perfume automatically restrict fragrances and colorants to cosmetic-safe / skin-safe and mica grades, while excluding concrete/acrylic/non-cosmetic pigments.
- **Visual Base Hex Preview**: Live SVG preview dynamically blends the selected base color (such as `#7BC47F` for Aloe Vera Soap Base) and active colorant tint.
- **Shade Variants & Formula Codes**: Pack-size selector pills (`10g`, `25g`, etc.), `Save Blend`, `Retrieve Blend` via `SQ:...` codes, `Side Quest` 3-question matcher, and `prefers-reduced-motion` support.
- **Static Prototype**: Also available at `/prototype.html`.

## Getting Started

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run build
```
