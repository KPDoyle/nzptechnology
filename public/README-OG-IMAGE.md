# OG Image Creation

The social share image (og.png, 1200x630) needs to be created manually.

## Option 1: Use the HTML Canvas Tool
1. Open `../create-og-image.html` in a web browser
2. Click "Download OG Image"
3. Save the file as `public/og.png`

## Option 2: Use ImageMagick
If ImageMagick is installed:
```bash
cd public
./create_og.sh
```

## Option 3: Use Online Tool
Use Canva, Figma, or similar to create a 1200x630 PNG with:
- Background: #0a1628 (dark blue)
- Title: "Reimagining waste. Creating industrial value." (white, bold, ~64px)
- Subtitle: "From residual waste to valuable industrial molecules" (white, ~32px)
- Accent: #3498db (blue bars on edges)

## Temporary Placeholder
For now, the build will reference /og.png. Create this file before deploying.
