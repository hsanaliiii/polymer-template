#!/bin/bash
# mix.sh VOICE BGM SFX DUR OUT  — format seragam + apad pada suara supaya sidechain tidak putus
F="aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo"
ffmpeg -y -v error -i "$1" -i "$2" -i "$3" -filter_complex "[0]loudnorm=I=-16:TP=-1.5,$F,apad=whole_dur=$4,asplit[v][sc];[1]$F,volume=-13.7dB[b];[b][sc]sidechaincompress=threshold=0.05:ratio=6[bd];[2]$F,volume=-10dB[s];[v][bd][s]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5,$F,atrim=0:$4" -ar 48000 "$5"
