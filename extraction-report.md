# Alobisim Original Image Asset Extraction Report

## Sources Inspected
1. **GitHub Repository (`https://github.com/mmmmosavi68/alobisim-frontend`)**: Cloned directly and verified. All binary image assets in `public/images/products/` and `public/images/blog/` plus the vector brand mark (`LogoMark.tsx`) were extracted cleanly.
2. **Live Website (`https://alobisim.com/`)**: Inspected HTML and WordPress/WooCommerce REST endpoints (`wp-json/wp/v2/media`, `wp-json/wc/store/v1/products`, `wp-json/wc/store/v1/products/categories`) via web fetch. Direct binary downloads from the sandbox network to `alobisim.com:443` failed with `OpenSSL SSL_ERROR_SYSCALL` / connection timeout.

## Extraction Counts (Verified)
- **Downloaded & Verified Binary/Vector Assets**: 11
  - Product PNGs (`products/walkie-talkies/`, `products/accessories/`): 8 files (1248x832 and 831x1248)
  - Blog PNGs (`blog/`): 2 files (1248x832)
  - Brand Vector Logo (`logos/alobisim-mark.svg`): 1 file
- **Remote Live-Site Image URLs Cataloged (Not Binary-Downloaded Due to Sandbox TLS Block)**: 19
- **Note on `.htm` files in `public/images/blog/`**: `dmr-vs-analog.htm` and `mountain-expedition.htm` in the upstream repository are 703-byte HTML error stubs and were excluded as binary images.

## Multi-Angle 360° Asset Audit
- **Products with genuine multi-angle (>= 4 angle) sequences**: **0**
- Both `alobisim-frontend` (`store-data.json`) and `alobisim.com` (`wc/store/v1/products`) supply 1 studio photograph per hardware model (`imagePrimary`, with `imageSecondary` in `store-data.json` referencing a kit or sibling model).
- **Honest Rendering Decision**: No missing frames were fabricated or AI-generated. Our `InteractiveProduct` component supports genuine multi-angle Canvas scrubbing when `frames.length >= 4` is provided, and uses a calibrated, physically damped **Spatial 3D Stage** (perspective transforms, multi-plane depth rim, specular sweep, dynamic shadow, and independent RF wave Canvas effects) for single-angle authentic Alobisim hardware photography.
