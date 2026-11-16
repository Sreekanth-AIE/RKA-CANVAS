import os
import re
import json
from PIL import Image, ImageDraw, ImageFont

SOURCE_DIR = r"C:\Users\MeltingArk12\Desktop\RKA PROFILE\ppt_images"
DEST_BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "projects"))

FOLDER_TO_SLUG = {
    'KONDAPUR Woods': 'kondapur-woods',
    'KSE FARM HOUSE': 'kse-farm-house',
    'LIVING SPACES': 'living-spaces',
    'MR. A.V. REDDY’S RESIDENCE': 'av-reddy-residence',
    'MR. KARNATI SRINIVAS’S RESIDENCE': 'karnati-srinivas-residence',
    'MR. PRATAP REDDY’S RESIDENCE': 'pratap-reddy-residence',
    'MR. RAJESH & MRS.MRUDULA’S FARM HOUSE': 'rajesh-mrudula-farmhouse',
    'MR. VINAYAK & MRS.SATYA’S RESIDENCE': 'vinayak-satya-residence',
    'MR.APPAROA’S RESIDENCE': 'apparao-residence',
    'MR.NARENDAR REDDY’S RESIDENCE': 'narendar-reddy-residence',
    'New folder': 'stonecraft-woods-banjara',
    'PRANA': 'prana',
    'STONECRAFT experience centre': 'stonecraft-experience-centre',
    'STONECRAFT-Woods SHAMSHABAD': 'stonecraft-woods-shamshabad',
    'TWIN HOUSES FOR SRIMAN': 'twin-houses-sriman',
}

def natural_sort_key(s):
    return [int(text) if text.isdigit() else text.lower() for text in re.split(r'(\d+)', s)]

def create_placeholder_image(output_path, text="Visuals Under Development"):
    width, height = 1600, 1000
    img = Image.new('RGB', (width, height), color=(240, 240, 238))
    draw = ImageDraw.Draw(img)
    
    # Draw simple architectural framing lines
    draw.rectangle([60, 60, width - 60, height - 60], outline=(200, 200, 195), width=2)
    draw.line([60, 60, width - 60, height - 60], fill=(225, 225, 220), width=1)
    draw.line([60, height - 60, width - 60, 60], fill=(225, 225, 220), width=1)
    
    # Center text box
    draw.rectangle([width//2 - 250, height//2 - 40, width//2 + 250, height//2 + 40], fill=(255, 255, 255), outline=(180, 180, 175))
    draw.text((width//2, height//2), text, fill=(80, 80, 80), anchor="mm")
    
    # Save as webp and jpg
    img.save(output_path, 'WEBP', quality=85)
    jpg_path = os.path.splitext(output_path)[0] + '.jpg'
    img.save(jpg_path, 'JPEG', quality=85)
    return width, height

def process_all_images():
    os.makedirs(DEST_BASE, exist_ok=True)
    summary = {}
    
    for folder_name, slug in FOLDER_TO_SLUG.items():
        src_folder = os.path.join(SOURCE_DIR, folder_name)
        dest_folder = os.path.join(DEST_BASE, slug)
        os.makedirs(dest_folder, exist_ok=True)
        
        if not os.path.exists(src_folder):
            print(f"Warning: Source folder not found: {src_folder}")
            continue
            
        raw_files = [f for f in os.listdir(src_folder) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.tif', '.tiff'))]
        # Sort naturally
        raw_files.sort(key=natural_sort_key)
        
        # Deduplicate stems (e.g. if Picture1.jpg and Picture1.tif both exist)
        seen_stems = set()
        filtered_files = []
        for f in raw_files:
            stem = os.path.splitext(f)[0].lower()
            if stem not in seen_stems:
                seen_stems.add(stem)
                filtered_files.append(f)
        
        processed_list = []
        
        if not filtered_files:
            # Handle empty folder (Rajesh & Mrudula)
            dest_file = os.path.join(dest_folder, 'picture-1.webp')
            w, h = create_placeholder_image(dest_file, "Visuals in Development")
            processed_list.append({
                'filename': 'picture-1.webp',
                'fallback': 'picture-1.jpg',
                'width': w,
                'height': h,
                'aspectRatio': round(w / h, 3),
                'orientation': 'landscape'
            })
            print(f"[{slug}] Generated placeholder (0 source images)")
        else:
            for idx, filename in enumerate(filtered_files, start=1):
                src_path = os.path.join(src_folder, filename)
                dest_stem = f"picture-{idx}"
                dest_webp = os.path.join(dest_folder, f"{dest_stem}.webp")
                dest_jpg = os.path.join(dest_folder, f"{dest_stem}.jpg")
                
                try:
                    with Image.open(src_path) as img:
                        # Convert to RGB (handles RGBA, CMYK, P, etc.)
                        if img.mode in ('RGBA', 'LA', 'P'):
                            background = Image.new('RGB', img.size, (255, 255, 255))
                            if img.mode == 'P':
                                img = img.convert('RGBA')
                            background.paste(img, mask=img.split()[-1] if 'A' in img.mode else None)
                            img = background
                        elif img.mode != 'RGB':
                            img = img.convert('RGB')
                        
                        w, h = img.size
                        
                        # Max dimension scaling
                        MAX_W = 1920
                        MAX_H = 1440
                        if w > MAX_W or h > MAX_H:
                            scale = min(MAX_W / w, MAX_H / h)
                            new_w = int(w * scale)
                            new_h = int(h * scale)
                            img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
                            w, h = new_w, new_h
                        
                        # Save WebP
                        img.save(dest_webp, 'WEBP', quality=85, method=4)
                        # Save fallback JPG
                        img.save(dest_jpg, 'JPEG', quality=85, optimize=True)
                        
                        ratio = round(w / h, 3)
                        orientation = 'landscape' if ratio > 1.15 else ('portrait' if ratio < 0.85 else 'square')
                        
                        processed_list.append({
                            'filename': f"{dest_stem}.webp",
                            'fallback': f"{dest_stem}.jpg",
                            'width': w,
                            'height': h,
                            'aspectRatio': ratio,
                            'orientation': orientation
                        })
                except Exception as e:
                    print(f"Error processing {src_path}: {e}")
            
            print(f"[{slug}] Processed {len(processed_list)} images")
            
        summary[slug] = processed_list
        # Write project manifest inside folder
        with open(os.path.join(dest_folder, 'images.json'), 'w') as f:
            json.dump(processed_list, f, indent=2)
            
    print(f"\nDone! Processed {sum(len(v) for v in summary.values())} total assets across {len(summary)} projects.")

if __name__ == '__main__':
    process_all_images()
