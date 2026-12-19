"""Render the Knivier. favicon and share icon."""
from pathlib import Path
from struct import pack
from zlib import compress, crc32

OUT = Path(__file__).resolve().parents[1] / 'src' / 'images'
SHAPES = [
    ('faf7f4', [(2,3),(4.5,3),(4.5,7.3),(8.3,3),(11.4,3),(7.2,7.5),
                (11.5,13),(8.4,13),(5.5,9.2),(4.5,10.3),(4.5,13),(2,13)]),
    ('ff8056', [(12,10.5),(14.5,10.5),(14.5,13),(12,13)]),
]


def chunk(tag, payload):
    return pack('>I',len(payload)) + tag + payload + pack('>I',crc32(tag+payload))


def avatar(size):
    samples, scale = 4, size / 16
    pixels = bytearray()
    bg = bytes.fromhex('101117')
    colors = [bytes.fromhex(color) for color, _ in SHAPES]
    for row in range(size):
        counts = [bytearray(size) for _ in SHAPES]
        for subrow in range(samples):
            y = ((row + (subrow+.5)/samples) - size/2)/scale + 8
            for i, (_, points) in enumerate(SHAPES):
                crossings = []
                for (x1,y1),(x2,y2) in zip(points,points[1:]+points[:1]):
                    if min(y1,y2) <= y < max(y1,y2):
                        x = x1 + (x2-x1)*(y-y1)/(y2-y1)
                        crossings.append(round(((x-8)*scale+size/2)*samples))
                crossings.sort()
                for left,right in zip(crossings[::2],crossings[1::2]):
                    for x in range(left,right):
                        counts[i][x//samples] += 1
        pixels.append(0)
        for amounts in zip(*counts):
            total = sum(amounts)
            if not total:
                pixels.extend(bg)
                continue
            for c in range(3):
                value = bg[c]*(samples**2-total)
                value += sum(color[c]*n for color,n in zip(colors,amounts))
                pixels.append(round(value/samples**2))
    header = pack('>IIBBBBB',size,size,8,2,0,0,0)
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR',header) +
            chunk(b'IDAT',compress(pixels,9)) + chunk(b'IEND',b''))


if __name__ == '__main__':
    (OUT/'knivier.png').write_bytes(avatar(1024))
    (OUT/'knivier-icon.png').write_bytes(avatar(64))
