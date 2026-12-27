# Tekstur & gerak di dalam gambar: catatan untuk proyek berikutnya

Asal: contoh "flat vs bertekstur" dari sesi HyperFrames milik user yang sama (Des 2026). User menyukainya dan meminta teknik ini dipakai di proyek flat design BERIKUTNYA (video yang sudah jadi tidak diubah). Contohnya berbasis HTML/SVG + GSAP; di pipeline kanvas kita, teknik yang sama ditulis ulang seperti di bawah.

| Teknik (contoh HTML) | Versi kanvas di kit ini |
|---|---|
| Kertas: SVG feTurbulence fractalNoise (baseFrequency .9, 3 oktaf) di atas krem #efe4cc + lapisan serat anisotropik (baseFrequency .012 .05) | buat sekali ke buffer (noise berbenih), tempel multiply di atas latar; serat = noise yang diregangkan horizontal |
| Grain dibangkitkan ulang tiap 4 frame, multiply, opacity ~.35 + vinyet radial | `optFx` `grain` (tile deterministik) dengan hold = floor(frame/4); `vignette` |
| Huruf judul jatuh per huruf, back.out(2.2), rotasi ±14° | `tag`/`big` per huruf dengan `RS.E.back`, delay 0,04 dtk per huruf |
| Stiker ditempel elastic.out(1, 0.45) dari atas, rotasi −25° → −3° | ease elastis di `seg`, transform-origin di kaki sprite |
| Idle "napas": scaleY 1 + 0.018·sin(2π·0.7·t), sway rotasi 1,6°·sin(2π·0.35·t) | bungkus `fig` dengan scale/rotate dari kaki; jangan membengkokkan gambar user |
| Jitter stop-motion: hold = floor(frame/4), offset 1–2 px + rotasi kecil per hold | hash dari hold (sin(hold·12.9898 + k·78.233)·43758.5453 mod 1), bukan Math.random |
| Rough.js (seed tetap): lingkaran, panah, garis tangan digambar dengan dashoffset | gambar ulang garis bergoyang berbenih tetap + `setLineDash` beranimasi |
| Stabilo: rectangle fillStyle zigzag tanpa stroke, kuning #ffd34d | garis zigzag tebal semi-transparan di belakang teks |
| Stiker cutout: drop-shadow 0 berlapis putih ±4 px + bayangan lembut 10/14/10 #0006 | tepi putih: gambar sprite 8 arah ±4 px dengan filter putih, lalu bayangan lembut |
| Selotip kuning semi-transparan #f3e6a8cc, muncul back.out(3) | persegi miring semi-transparan + bayangan tipis |
| Font: Caveat (anotasi tangan), Special Elite (stempel arsip), Archivo Black (judul) | hanya bila user setuju; aturan lama: serif saja, tanpa label kode/mono. Special Elite bergaya mesin tik, jadi tanya dulu |
| Cutout otomatis BiRefNet_lite (Hugging Face, MIT; torch CPU, ~45 dtk/gambar) | cadangan saja; lembar pose user di latar putih sudah terpotong dengan `cutposes_hair.py` |

Aturan tetap berlaku: gambar user ditempel apa adanya, transisi senyap, efek 1–2 per adegan, kartu fakta tetap datar.

## Tambahan (susulan dari sesi yang sama)
| Teknik | Pemakaian di kit ini |
|---|---|
| Rough Notation (MIT): underline, box, circle, highlight, strike, crossed-off, bracket bergaya tangan | tulis ulang sebagai helper kanvas (garis bergoyang berbenih tetap + dash beranimasi) untuk melingkari nama, menyorot tahun, mencoret; animasi bawaannya berbasis waktu nyata, jadi jangan dipakai langsung |
| GSAP DrawSVG / MorphSVG / SplitText / Physics2D / Inertia (gratis) | padanannya: garis tergambar (`setLineDash`), morph bentuk (interpolasi titik poligon), judul per huruf, potongan kolase jatuh/terlempar dengan fisika tertutup (posisi = v·t + ½·g·t², deterministik) |
| Depth Anything V2 Small (Apache-2.0, CPU) via transformers `pipeline("depth-estimation")` | opsional untuk latar ilustrasi saja: peta kedalaman → paralaks "foto hidup", kabut menurut kedalaman. Jangan dipakai untuk membengkokkan gambar karakter user. Butuh torch CPU + host Hugging Face; cek dulu |
| Iconify (@iconify-json/game-icons, mdi, ph) | ikon penanda kolase (pedang, perisai, peta, mahkota). Cek lisensi per set; CC BY wajib kredit di deskripsi |
