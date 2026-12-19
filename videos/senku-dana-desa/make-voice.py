# Suara Ardi (id-ID-ArdiNeural) per kalimat, dengan timing per kata.  pip install edge-tts
#   RATE=-8% python3 make-voice.py naskah-voice.txt   -> parts/NN.mp3 dan parts/NN.json (waktu relatif terhadap kalimat itu)
# Di container cloud: set SSL_CERT_FILE ke CA proxy. Penggabungan dengan jeda dilakukan oleh build-voice.mjs.
import asyncio, json, os, sys, edge_tts
lines = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
os.makedirs('parts', exist_ok=True)
async def one(i, line):
    c = edge_tts.Communicate(line, 'id-ID-ArdiNeural', rate=os.environ.get('RATE', '+0%'), boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
    words = []
    with open(f'parts/{i:02d}.mp3', 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio': f.write(ch['data'])
            elif ch['type'] == 'WordBoundary': words.append({'text': ch['text'], 'start': ch['offset'] / 1e7, 'end': (ch['offset'] + ch['duration']) / 1e7})
    json.dump(words, open(f'parts/{i:02d}.json', 'w'), ensure_ascii=False)
async def main():
    for i, l in enumerate(lines):
        if os.path.exists(f'parts/{i:02d}.json'): continue
        for n in range(5):
            try: await one(i, l); break
            except Exception as e: print('ulang', i, e.__class__.__name__); await asyncio.sleep(4 * (n + 1))
    print(len(lines), 'kalimat')
asyncio.run(main())
