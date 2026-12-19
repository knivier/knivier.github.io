"""Run python3 tools/popcorn_logo.py to regenerate the Popcorn identity."""
from math import ceil
from pathlib import Path
from struct import pack
from zlib import compress, crc32

OUT = Path(__file__).resolve().parents[1] / "src/images"
MINT = "00ff9d"
# Cubic curves form the popped crown. Three cutouts form a cube.
# The mint gap between its faces is an upward boot arrow.
MARK = [
    ("M", 20, 112), ("L", 20, 54),
    ("C", 7, 39, 23, 16, 42, 25),
    ("C", 46, 6, 72, 6, 76, 25),
    ("C", 97, 17, 111, 42, 98, 56),
    ("C", 104, 75, 90, 91, 70, 91),
    ("L", 45, 91), ("L", 45, 112), ("Z",),
    ("M", 60, 27), ("L", 87, 41), ("L", 77, 46),
    ("L", 60, 37), ("L", 43, 46), ("L", 33, 41), ("Z",),
    ("M", 33, 50), ("L", 43, 55), ("L", 55, 49),
    ("L", 55, 79), ("L", 33, 67), ("Z",),
    ("M", 65, 49), ("L", 77, 55), ("L", 87, 50),
    ("L", 87, 67), ("L", 65, 79), ("Z",),
]


def edges():
    for op, *args in MARK:
        if op == "M":
            start = point = tuple(args)
        elif op == "C":
            a = point
            for i in range(1, 81):
                t = i / 80
                u = 1 - t
                end = tuple(u**3*a[k] + 3*u*u*t*args[k] + 3*u*t*t*args[k+2]
                            + t**3*args[k+4] for k in (0, 1))
                yield point, end
                point = end
        else:
            end = start if op == "Z" else tuple(args)
            yield point, end
            point = end


def chunk(kind, data):
    return pack(">I", len(data)) + kind + data + pack(">I", crc32(kind + data))


def png(size, padding, dark=False):
    # Integrate horizontal spans over eight subrows for antialiased edges.
    scale = size / (120 + padding * 2)
    spans = [[] for _ in range(size * 8)]
    for a, b in edges():
        (x, y), (ex, ey) = sorted((a, b), key=lambda p: p[1])
        for row in range(ceil((y+padding)*scale*8-.5), ceil((ey+padding)*scale*8-.5)):
            t = ((row+.5)/8/scale-padding-y)/(ey-y)
            spans[row].append((x + t*(ex-x) + padding)*scale)
    raw = bytearray()
    color = bytes.fromhex(MINT)
    for row in range(size):
        coverage = [0.] * size
        for sub in spans[row*8:row*8+8]:
            sub.sort()
            assert len(sub) % 2 == 0
            for left, right in zip(sub[::2], sub[1::2]):
                for col in range(int(left), ceil(right)):
                    coverage[col] += min(right, col+1) - max(left, col)
        raw.append(0)
        for amount in coverage:
            alpha = round(amount * 255 / 8)
            if dark:
                raw.extend((c*alpha + 10*(255-alpha)) // 255 for c in color)
                raw.append(255)
            else:
                raw.extend(color if alpha else bytes(3))
                raw.append(alpha)
    header = pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
            + chunk(b"IDAT", compress(raw, 9)) + chunk(b"IEND", b""))


if __name__ == "__main__":
    path = " ".join(" ".join(map(str, command)) for command in MARK)
    (OUT / "popcorn.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">\n'
        '  <title>Popcorn</title>\n'
        f'  <path fill="#{MINT}" fill-rule="evenodd" d="{path}"/>\n</svg>\n')
    (OUT / "popcorn.png").write_bytes(png(1024, 0))
    (OUT / "popcorn-icon.png").write_bytes(png(64, 0, dark=True))
