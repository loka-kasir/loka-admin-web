#!/bin/zsh
# normal.sh <mentah.mp4> <hasil.mp4> — samakan volume ke -14 LUFS (dua langkah), H.264 + AAC, siap unggah.
F='loudnorm=I=-14:TP=-1.5:LRA=11'
J=$(ffmpeg -hide_banner -nostats -i "$1" -af "$F:print_format=json" -vn -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { print -r -- "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$1" -c:v libx264 -preset medium -crf 18 -vf "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p" -color_range tv -r 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -af "$F:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000,alimiter=limit=0.84:level=false" -c:a aac -b:a 192k -movflags +faststart "$2"
