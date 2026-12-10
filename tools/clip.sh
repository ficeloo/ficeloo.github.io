#!/usr/bin/env bash
# Transforme une animation (GIF, WebP animé, vidéo, suite d'images…) en « clip » pour le site :
#   <sortie>.mp4 : vidéo H.264 muette, lue en boucle par un <video> (5 à 8 fois plus légère qu'un GIF ou un WebP animé)
#   <sortie>.png : sa première image, le poster (affiché avant la lecture et dans les vignettes)
# Dans src/data/projects.ts : { video: monClip, poster: monPoster } (voir Clip dans src/domain/project.ts).
#
# Usage : tools/clip.sh <entrée> <sortie sans extension> [filtre ffmpeg, ex. crop=854:480:86:201]
# Les durées de chaque image de l'entrée sont gardées (un WebP aux délais variables reste juste).
set -euo pipefail

in=$1
out=$2
vf=${3:-}

# H.264 en 4:2:0 exige des dimensions paires : une colonne ou une ligne noire est ajoutée si besoin
ffmpeg -loglevel error -y -i "$in" -an -fps_mode passthrough \
	-vf "${vf:+$vf,}pad=ceil(iw/2)*2:ceil(ih/2)*2,format=yuv420p" \
	-c:v libx264 -preset veryslow -crf 23 -movflags +faststart "$out.mp4"
ffmpeg -loglevel error -y -i "$in" -vf "${vf:-null}" -frames:v 1 "$out.png"

echo "$out.mp4 : $(( $(stat -c%s "$out.mp4") / 1024 )) Ko · poster $out.png"
