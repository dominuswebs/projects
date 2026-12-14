
# getting the .har file
# In Chrome DevTools:
# 1. Open the Network tab.
# 2. Enable Preserve log.
# 3. Reload the page.
# 4. Wait for all resources to load.
# 5. Next to "Disable cache" click "Export HAR" button
# 6. Save it in a folder and then run the script below


# read from .har file and pass the images to curl to download
jq -r '.log.entries[].request.url | select(test("\\.jpg"))' mangadex5.org.har |

while IFS= read -r url; do
    filename=$(basename "${url%%\\?*}")
    curl -L "$url" -o "$filename"
done





#!/bin/bash
# script to rename all images in a folder 
folder="./images"

i=126

while IFS= read -r file; do
    mv "$file" "$folder/$i.jpg"
    ((i++))
done < <(find $folder -maxdepth 1 -type f -iname "*.jpg" | sort)