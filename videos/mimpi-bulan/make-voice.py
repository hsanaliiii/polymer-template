# Membuat suara Ardi (id-ID-ArdiNeural) dengan timing per kata.  pip install edge-tts;  RATE=+16% python3 make-voice.py naskah-voice.txt
# Menulis ardi-long.mp3 dan ardi-words.json di folder ini. Di container cloud: set SSL_CERT_FILE ke CA proxy.
import asyncio, json, os, sys, edge_tts
lines = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
async def main():
    c = edge_tts.Communicate(' '.join(lines), 'id-ID-ArdiNeural', rate=os.environ.get('RATE', '+0%'), boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
    words = []
    with open('ardi-long.mp3', 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio': f.write(ch['data'])
            elif ch['type'] == 'WordBoundary': words.append({'text': ch['text'], 'start': ch['offset'] / 1e7, 'end': (ch['offset'] + ch['duration']) / 1e7})
    json.dump(words, open('ardi-words.json', 'w'), ensure_ascii=False, indent=0)
    print(len(words), words[-1])
asyncio.run(main())
