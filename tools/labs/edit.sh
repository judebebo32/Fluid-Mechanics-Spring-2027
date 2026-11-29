#!/bin/bash
# usage: edit.sh in.mp4 out.mp4 start end "Kicker" "Title" "Subtitle"
set -e
IN=$1; OUT=$2; SS=$3; TO=$4; K=$5; T=$6; S=$7
F=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
R=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf
W=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 -i "$IN" | head -1)
# autorotated dims
read VW VH < <(ffmpeg -i "$IN" -frames:v 1 -f rawvideo -pix_fmt gray -y /dev/null 2>&1 | grep -oE "Stream.*Video.* ([0-9]{3,4})x([0-9]{3,4})" | tail -1 | grep -oE "[0-9]{3,4}x[0-9]{3,4}" | tr x ' ')
D=$(python3 -c "print($TO-$SS)")
ffmpeg -v error -y -f lavfi -i "color=c=0x1C335C:s=${VW}x${VH}:d=2.5:r=30" -f lavfi -i anullsrc=r=44100:cl=stereo -t 2.5 \
 -vf "drawbox=x=40:y=ih/2-6:w=iw-80:h=4:color=0xD97321:t=fill,drawtext=fontfile=$F:text='$K':fontcolor=0xD97321:fontsize=h/40:x=40:y=h/2-h/12,drawtext=fontfile=$F:text='$T':fontcolor=white:fontsize=h/22:x=40:y=h/2+h/30,drawtext=fontfile=$R:text='$S':fontcolor=0xDDE3EE:fontsize=h/36:x=40:y=h/2+h/30+h/16,fade=t=in:d=0.4,fade=t=out:st=2.1:d=0.4" \
 -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest /tmp/card.mp4
ffmpeg -v error -y -ss $SS -to $TO -i "$IN" \
 -vf "scale=${VW}:${VH},fps=30,fade=t=in:d=0.3,fade=t=out:st=$(python3 -c "print($D-0.4)"):d=0.4" \
 -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.2,afade=t=out:st=$(python3 -c "print($D-0.4)"):d=0.4,aresample=44100" -ac 2 \
 -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -c:a aac -b:a 128k /tmp/body.mp4
ffmpeg -v error -y -i /tmp/card.mp4 -i /tmp/body.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$OUT"
echo "$OUT ${VW}x${VH} $(du -h "$OUT"|cut -f1)"
