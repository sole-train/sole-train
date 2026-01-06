const sharp = require('sharp');
const path = require('path');

const inputPath = path.resolve('public/assets/header_logo_wide.png');
const outputPath = path.resolve('public/assets/header_logo_typography.png');

async function processLogo() {
    try {
        console.log(`Processing ${inputPath}...`);

        // 1. Load image
        // 2. Trim (autocrop) based on transparency (if any) or white background
        // Since sharp 'trim' works on transparency or specific color 'background'

        // Convert white to transparency is tricky in simple sharp without raw manipulation
        // But we can try a simple thresholding if needed, OR just trim if the image already has some transparency.
        // However, the user image is likely white background.

        // Let's assume we need to make white transparent first.
        // Sharp doesn't have a direct "make color transparent" without pixel manipulation.
        // We can use 'bandbool' or similar, but maybe just a simple trim is enough if it's already PNG with alpha?
        // User uploaded a PNG. Let's assume it might have alpha. If not, we might need a more complex script.

        // Actually, let's use a composite approach:
        // Create a mask from the luminance (white = bright, black = dark).
        // Invert mask so text (black) becomes white (opaque) and white bg becomes black (transparent).

        // Better approach for black text on white bg:
        // Linear color space -> make alpha channel = inverted luminance.

        await sharp(inputPath)
            .ensureAlpha()
            // Create a boolean mask where the background is transparent
            // For a black logo on white background:
            // We want black pixels to be opaque (alpha 255) and white pixels to be transparent (alpha 0).
            // .toColorspace('b-w') might help.

            // Let's try a simple approach first:
            // If the image is black text on white, the 'negate' of the image can serve as the Alpha channel (if we consider white=255 as opaque and black=0 as transparent).
            // Wait, we want text (black, 0) to be OPAQUE (255).
            // Background (white, 255) to be TRANSPARENT (0).
            // So Alpha = Inverted Luminance.

            .joinChannel(
                await sharp(inputPath)
                    .grayscale()
                    .negate()
                    .toBuffer()
            )
            .toFormat('png')
            .toFile('temp_alpha.png');

        // Now 'temp_alpha.png' has the original RGB + our new Alpha.
        // But we just appended an alpha channel. If it had one, we now have 2? 
        // Sharp handles 3 channel -> 4 channel.

        // Now crop it (trim) to remove the transparent space
        await sharp('temp_alpha.png')
            .trim() // Trims based on transparency
            .toFile(outputPath);

        console.log('Done!');
    } catch (err) {
        console.error(err);
    }
}

processLogo();
