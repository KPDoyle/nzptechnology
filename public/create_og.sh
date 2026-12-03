#!/bin/bash
# Create a simple OG image placeholder using ImageMagick if available
# Otherwise, document that manual creation is needed

if command -v convert &> /dev/null || command -v magick &> /dev/null; then
    convert -size 1200x630 xc:'#0a1628' \
        -fill '#3498db' -draw "rectangle 0,0 8,630" \
        -fill '#3498db' -draw "rectangle 0,0 1200,8" \
        -fill '#3498db' -draw "rectangle 0,622 1200,630" \
        -fill white -pointsize 64 -font Arial-Bold \
        -annotate +80+280 'Reimagining waste.' \
        -annotate +80+360 'Creating industrial value.' \
        -fill white -pointsize 32 -font Arial \
        -annotate +80+440 'From residual waste to valuable industrial molecules' \
        og.png
    echo "Created og.png using ImageMagick"
else
    echo "ImageMagick not found. Please create og.png (1200x630) manually or use the create-og-image.html tool."
    echo "Required: 1200x630 PNG with brand colors (#0a1628 background, #3498db accents, white text)"
fi
