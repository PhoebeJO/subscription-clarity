"""Draw the extension icons (green tile with a white receipt) without any image library."""
import pathlib
import struct
import zlib

GREEN = (0, 168, 107)
WHITE = (255, 255, 255)
PINK = (224, 36, 94)


def pixel(x, y, n):
    u, v = (x + 0.5) / n, (y + 0.5) / n
    r = 0.2  # corner radius of the tile
    cx, cy = min(max(u, r), 1 - r), min(max(v, r), 1 - r)
    if (u - cx) ** 2 + (v - cy) ** 2 > r * r:
        return (0, 0, 0, 0)
    col = GREEN
    if 0.26 < u < 0.74 and 0.18 < v < 0.82:  # receipt
        col = WHITE
        for ly in (0.32, 0.46, 0.60):
            if ly < v < ly + 0.07 and 0.34 < u < (0.66 if ly < 0.6 else 0.52):
                col = GREEN
        if (u - 0.62) ** 2 + (v - 0.70) ** 2 < 0.07 ** 2:  # warning dot
            col = PINK
    return (*col, 255)


def png(n):
    raw = b"".join(b"\x00" + b"".join(bytes(pixel(x, y, n)) for x in range(n)) for y in range(n))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", n, n, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")


out = pathlib.Path(__file__).resolve().parent / "icons"
out.mkdir(exist_ok=True)
for n in (16, 48, 128):
    (out / f"{n}.png").write_bytes(png(n))
print("icons written")
