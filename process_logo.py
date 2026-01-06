from PIL import Image
import numpy as np
import sys

def process_logo(input_path, output_path):
    print(f"Processing {input_path}...")
    try:
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)

        # distinct r, g, b, a channels
        r, g, b, a = data.T

        # Define white threshold (e.g. pixels lighter than 240)
        # Replace white with transparent
        white_areas = (r > 240) & (g > 240) & (b > 240)
        data[..., 3][white_areas.T] = 0

        img_transparent = Image.fromarray(data)

        # Crop to bounding box (remove empty space)
        bbox = img_transparent.getbbox()
        if bbox:
            img_cropped = img_transparent.crop(bbox)
            img_cropped.save(output_path)
            print(f"Saved processed logo to {output_path}")
        else:
            print("Error: Image seems to be completely transparent/empty.")

    except Exception as e:
        print(f"Error processing image: {e}")

if __name__ == "__main__":
    # Input is the 'header_logo_wide.png' which we copied earlier from user upload
    process_logo("public/assets/header_logo_wide.png", "public/assets/header_logo_typography.png")
