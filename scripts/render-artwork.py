"""Render FPE artwork: the atmosphere hero, six monochrome material studies, thumbnails and monograms.

Original procedural artwork. Requires NumPy and Pillow; not part of the npm build.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
ASSETS = Path(__file__).resolve().parent.parent / 'assets'
OUT = ASSETS / 'brand' / 'fpe-atmosphere.webp'
STUDY_DIR = ASSETS / 'materials' / 'monochrome'
WIDTH, HEIGHT, SUPERSAMPLE = (2400, 1350, 1.25)
CAMERA_X, CAMERA_Y, CAMERA_DISTANCE, FIELD = (0.53, -0.01, 4.35, 0.76)


def normalize(v):
    return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-09)


def rotation(angle, axis):
    c, s = (np.cos(angle), np.sin(angle))
    i, j = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[axis]
    m = np.eye(3, dtype=np.float32)
    m[i, i] = m[j, j] = c
    m[i, j], m[j, i] = (-s, s)
    return m
ORIENTATION = (rotation(0.75, 'x') @ rotation(1.3, 'y') @ rotation(-0.5, 'z')).astype(np.float32)


def distance(p, radius=1.25, width=0.62, thickness=0.07, twist=1.5, wobble=0.28):
    q = p @ ORIENTATION
    x, y, z = (q[..., 0], q[..., 1], q[..., 2])
    theta = np.arctan2(z, x)
    radial = np.sqrt(x * x + z * z) - radius - wobble * np.sin(2 * theta + 1) * 0.6
    height = y - wobble * np.sin(3 * theta) * 0.7
    angle = theta * twist + 0.6
    c, s = (np.cos(angle), np.sin(angle))
    u, v = (c * radial + s * height, -s * radial + c * height)
    du = np.abs(u) - width * (0.72 + 0.28 * np.sin(theta + 2)) + thickness
    dv = np.abs(v) - thickness * 0.4
    outside = np.sqrt(np.maximum(du, 0) ** 2 + np.maximum(dv, 0) ** 2)
    return (outside + np.minimum(np.maximum(du, dv), 0) - thickness) * 0.55


def trace(width, height):
    ys, xs = np.mgrid[0:height, 0:width].astype(np.float32)
    u, v = ((xs - width * 0.5) / height, (height * 0.5 - ys) / height)
    origin = np.array([0, 0, CAMERA_DISTANCE], np.float32)
    rays = normalize(np.stack([(u - CAMERA_X) * FIELD, (v - CAMERA_Y) * FIELD, -np.ones_like(u)], -1)).astype(np.float32).reshape(-1, 3)
    travelled = np.full(width * height, CAMERA_DISTANCE - 2.6, np.float32)
    hit = np.zeros(width * height, bool)
    active = np.arange(width * height)
    for _ in range(260):
        step = distance(origin + rays[active] * travelled[active, None])
        travelled[active] += step
        done = step < 0.001
        hit[active[done]] = True
        active = active[~done & (travelled[active] < CAMERA_DISTANCE + 3)]
        if not active.size:
            break
    return (origin, rays, travelled, hit)


def shade(origin, rays, travelled, hit):
    direction = rays[hit]
    point = origin + direction * travelled[hit, None]
    normal = np.zeros_like(point)
    for k in ((1, -1, -1), (-1, -1, 1), (-1, 1, -1), (1, 1, 1)):
        k = np.array(k, np.float32)
        normal += k * distance(point + 0.003 * k)[:, None]
    normal = normalize(normal)
    normal = np.where((np.sum(normal * direction, -1) > 0)[:, None], -normal, normal)
    occlusion = np.ones(len(point), np.float32)
    for i, h in enumerate((0.05, 0.12, 0.25, 0.45)):
        occlusion -= np.clip(h - distance(point + normal * h), 0, None) * (1.1 / (i + 1))
    occlusion = np.clip(occlusion, 0, 1)
    key = normalize(np.array([-0.75, 0.55, 0.45], np.float32))
    rim = normalize(np.array([0.8, 0.15, -0.35], np.float32))
    shadow = np.ones(len(point), np.float32)
    reach = np.full(len(point), 0.04, np.float32)
    for _ in range(56):
        d = distance(point + key * reach[:, None])
        shadow = np.minimum(shadow, np.clip(9 * d / reach, 0, 1))
        reach += np.clip(d, 0.02, 0.2)
    diffuse = np.clip(normal @ key, 0, 1) * shadow
    mirror = direction - 2 * np.sum(direction * normal, -1)[:, None] * normal
    specular = np.clip(mirror @ key, 0, 1) ** 14 * shadow
    softbox = np.exp(-((mirror[:, 1] - 0.55) / 0.22) ** 2) * np.clip(mirror[:, 0] * -0.5 + 0.6, 0, 1)
    fresnel = (1 - np.clip(-np.sum(normal * direction, -1), 0, 1)) ** 3
    backlight = np.clip(normal @ rim, 0, 1) ** 1.5
    light = 0.006 + 0.62 * diffuse ** 1.35 + 0.22 * specular + 0.1 * softbox * occlusion + 0.5 * fresnel * backlight + 0.05 * fresnel + 0.028 * np.clip(normal[:, 1] * 0.5 + 0.5, 0, 1) * occlusion
    light *= 0.35 + 0.65 * occlusion
    light *= 1 - 0.55 * np.clip((travelled[hit] - (CAMERA_DISTANCE - 1.3)) / 2.8, 0, 1)
    return light


def box(a, r, axis):
    pad = [(0, 0), (0, 0)]
    pad[axis] = (r + 1, r)
    total = np.cumsum(np.pad(a, pad, mode='edge'), axis=axis, dtype=np.float64)
    n = 2 * r + 1
    high, low = ([slice(None)] * 2, [slice(None)] * 2)
    high[axis], low[axis] = (slice(n, None), slice(0, -n))
    return ((total[tuple(high)] - total[tuple(low)]) / n).astype(np.float32)


def blur(a, sigma):
    r = int(round((np.sqrt(4 * sigma * sigma + 1) - 1) / 2))
    if r < 1:
        for axis in (0, 1):
            a = 0.18 * np.roll(a, 1, axis) + 0.64 * a + 0.18 * np.roll(a, -1, axis)
        return a
    for _ in range(3):
        a = box(box(a, r, 0), r, 1)
    return a


def develop(light, travelled, hit, width, height):
    ys, xs = np.mgrid[0:height, 0:width].astype(np.float32)
    glow = np.exp(-(((xs / width - 0.74) / 0.36) ** 2 + ((ys / height - 0.42) / 0.55) ** 2))
    image = 0.0035 + 0.012 * glow
    image[hit] = light * 1.35
    depth = np.full((height, width), CAMERA_DISTANCE + 3, np.float32)
    depth[hit] = travelled.reshape(height, width)[hit]
    focus = np.percentile(depth[hit], 18)
    scale = width / 1600
    confusion = np.where(hit, np.clip(np.abs(depth - focus) - 0.25, 0, 1.6) * 0.45, 0.54).astype(np.float32)
    confusion = blur(confusion, 6 * scale)
    levels = np.stack([image] + [blur(image, r * scale) for r in (4, 10, 22)])
    position = np.clip(confusion * 2.4, 0, 2.999)
    index = position.astype(int)
    mix = position - index
    near = np.take_along_axis(levels, index[None], 0)[0]
    far = np.take_along_axis(levels, (index + 1)[None], 0)[0]
    image = near * (1 - mix) + far * mix
    image = image + 0.55 * blur(np.clip(image - 0.28, 0, None), 38 * scale) + 0.12 * blur(image, 110 * scale)
    image = np.clip(image / (1 + image * 0.3), 0, 1) ** 0.5
    vignette = 1 - 0.28 * (((xs / width - 0.55) * 1.5) ** 2 + ((ys / height - 0.5) * 1.7) ** 2)
    return (image * np.clip(vignette, 0.4, 1)).astype(np.float32)


def grain(image, seed=7, amount=0.03):
    rng = np.random.default_rng(seed)
    noise = blur(rng.standard_normal(image.shape).astype(np.float32), 0.55) * 1.35
    lum = np.clip(image, 0, 1)
    image = np.clip(image + noise * amount * (0.35 + 2.2 * lum * (1 - lum)), 0, 1)
    tinted = np.stack([image * 0.992, image * 0.996, np.clip(image * 1.012, 0, 1)], -1)
    tinted = tinted + (rng.random(image.shape + (1,)) - 0.5) / 255
    return Image.fromarray((np.clip(tinted, 0, 1) * 255 + 0.5).astype(np.uint8))


def h3(i):
    n = i[..., 0] * 374761393 + i[..., 1] * 668265263 + i[..., 2] * 2147483647 & 2147483647
    n = (n ^ n >> 13) * 1274126177 & 2147483647
    return ((n ^ n >> 16) & 65535).astype(np.float32) / 65535


def noise(p):
    i = np.floor(p).astype(np.int64)
    f = (p - i).astype(np.float32)
    f = f * f * (3 - 2 * f)
    r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (f[..., 0] if dx else 1 - f[..., 0]) * (f[..., 1] if dy else 1 - f[..., 1]) * (f[..., 2] if dz else 1 - f[..., 2])
                r = r + w * h3(i + np.array([dx, dy, dz]))
    return r


def fbm(p, o=4):
    a, s, r = (0.5, 1.0, 0)
    for _ in range(o):
        r = r + a * noise(p * s)
        a *= 0.5
        s *= 2.03
    return r


def turn(x, y, z):
    return (rotation(x, 'x') @ rotation(y, 'y') @ rotation(z, 'z')).astype(np.float32)


def braid(p, m=turn(1.0, 0.3, 0.25)):
    q = p @ m
    x, y, z = (q[..., 0], q[..., 1], q[..., 2])
    th = np.arctan2(z, x)
    r = np.sqrt(x * x + z * z) - 1.15
    a = th * 1.5
    c, s = (np.cos(a), np.sin(a))
    u, v = (c * r + s * y, -s * r + c * y)
    return (np.sqrt((np.abs(u) - 0.34) ** 2 + v * v) - 0.21) * 0.6


def liquid(p, m=turn(0.5, 0.7, 0)):
    q = p @ m
    x, y, z = (q[..., 0], q[..., 1], q[..., 2])
    r = np.sqrt(x * x + (y * 1.15) ** 2 + z * z)
    w = 0.19 * np.sin(2.6 * x + 1.7 * np.sin(1.9 * y)) + 0.15 * np.sin(3.1 * y + 1.3 * z + 1) + 0.12 * np.sin(2.4 * z + 2.2 * x + 2)
    return (r - 1.2 - w) * 0.45


def silk(p):
    x, y, z = (p[..., 0], p[..., 1], p[..., 2])
    a = x * 0.82 + y * 0.57
    b = -x * 0.57 + y * 0.82
    wx = a + 0.42 * np.sin(b * 1.25 + a * 0.5) + 0.12 * np.sin(b * 2.9 - a)
    h = 0.3 * np.sin(wx * 3.0) * (0.55 + 0.45 * np.sin(b * 0.9 + 1.3)) + 0.085 * np.sin(wx * 6.6 + b * 1.4) * (0.5 + 0.5 * np.sin(a * 1.2)) + 0.22 * np.sin(a * 0.9 + b * 0.4)
    return (z - h) * 0.3


def glass(p, m=turn(1.15, -0.25, 0.35)):
    q = p @ m
    x, y, z = (q[..., 0], q[..., 1], q[..., 2])
    th = np.arctan2(z, x)
    r = np.sqrt(x * x + z * z) - 1.2
    a = th * 0.5 * 1.0 + th
    c, s = (np.cos(a), np.sin(a))
    u, v = (c * r + s * y, -s * r + c * y)
    du, dv = (np.abs(u) - 0.3, np.abs(v) - 0.3)
    return (np.sqrt(np.maximum(du, 0) ** 2 + np.maximum(dv, 0) ** 2) + np.minimum(np.maximum(du, dv), 0) - 0.14) * 0.55


def column(p, m=turn(0.15, 0.5, -0.55)):
    q = p @ m
    x, y, z = (q[..., 0], q[..., 1], q[..., 2])
    a = y * 1.35 + 0.25 * np.sin(y * 2.1)
    c, s = (np.cos(a), np.sin(a))
    u, v = (c * x + s * z, -s * x + c * z)
    k = 0.62 + 0.16 * np.sin(y * 1.7 + 1)
    du, dv, dy = (np.abs(u) - k, np.abs(v) - k * 0.5, np.abs(y) - 2.4)
    d = np.sqrt(np.maximum(du, 0) ** 2 + np.maximum(dv, 0) ** 2 + np.maximum(dy, 0) ** 2) + np.minimum(np.maximum(np.maximum(du, dv), dy), 0) - 0.05
    return d * 0.45


def stone(p, m=turn(0.3, 0.9, 0.2)):
    q = p @ m
    r = np.linalg.norm(q * np.array([1, 1.12, 1.05], np.float32), axis=-1)
    d = r - 1.22 - 0.55 * (fbm(q * 1.15 + 3.1, 3) - 0.45)
    near = d < 0.25
    if near.any():
        d = d.copy()
        d[near] -= 0.07 * (fbm(q[near] * 6, 3) - 0.5) + 0.028 * np.clip(noise(q[near] * 17) - 0.62, 0, 1) * -3
    return d * 0.5


def env(R):
    x, y, z = (R[:, 0], R[:, 1], R[:, 2])

    def lamp(d, sh):
        d = normalize(np.array(d, np.float32))
        return np.clip(R @ d, 0, 1) ** sh
    soft = np.clip(1 - np.abs((y - 0.55) / 0.28), 0, 1) ** 0.6 * np.clip(0.6 - x * 0.6, 0, 1)
    strip = np.exp(-((x - 0.82) / 0.07) ** 2) * np.clip(1 - np.abs(y) * 1.1, 0, 1)
    sky = 0.02 + 0.1 * np.clip(y * 0.5 + 0.5, 0, 1) ** 2
    floor = 0.16 * np.exp(-((y + 0.55) / 0.12) ** 2)
    return sky + 1.05 * soft + 0.8 * strip + floor + 0.55 * lamp((-0.5, 0.2, 0.85), 40) + 0.35 * lamp((0.1, -0.3, 0.95), 90)


def occl(f, P, N):
    ao = np.ones(len(P), np.float32)
    for i, h in enumerate((0.05, 0.12, 0.25, 0.45)):
        ao -= np.clip(h * 0.9 - f(P + N * h), 0, None) * (1.1 / (i + 1))
    return np.clip(ao, 0, 1)


def shadow(f, P, L, k=10):
    s = np.ones(len(P), np.float32)
    t = np.full(len(P), 0.05, np.float32)
    for _ in range(48):
        d = f(P + L * t[:, None])
        s = np.minimum(s, np.clip(k * d / t, 0, 1))
        t += np.clip(d, 0.015, 0.2)
    return s


def render_study(f, shade, W, H, dist=4.6, fov=0.74, cam=(0, 0), steps=320, near=2.6):
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    u, v = ((xs - W * 0.5) / H, (H * 0.5 - ys) / H)
    ro = np.array([0, 0, dist], np.float32)
    rd = normalize(np.stack([(u - cam[0]) * fov, (v - cam[1]) * fov, -np.ones_like(u)], -1)).astype(np.float32).reshape(-1, 3)
    t = np.full(W * H, dist - near, np.float32)
    hit = np.zeros(W * H, bool)
    idx = np.arange(W * H)
    for _ in range(steps):
        d = f(ro + rd[idx] * t[idx, None])
        t[idx] += d
        done = d < 0.0009
        hit[idx[done]] = True
        idx = idx[~done & (t[idx] < dist + 3)]
        if not idx.size:
            break
    D = rd[hit]
    P = ro + D * t[hit, None]
    N = np.zeros_like(P)
    for k in ((1, -1, -1), (-1, -1, 1), (-1, 1, -1), (1, 1, 1)):
        k = np.array(k, np.float32)
        N += k * f(P + 0.002 * k)[:, None]
    N = normalize(N)
    N = np.where((np.sum(N * D, -1) > 0)[:, None], -N, N)
    col = shade(f, P, N, D)
    ysn, xsn = (ys / H, xs / W)
    bg = 0.0045 + 0.02 * np.exp(-(((xsn - 0.5) / 0.45) ** 2 + ((ysn - 0.4) / 0.5) ** 2))
    img = bg.ravel().copy()
    img[hit] = col
    depth = np.full(W * H, dist + 3, np.float32)
    depth[hit] = t[hit]
    return (img.reshape(H, W).astype(np.float32), depth.reshape(H, W), hit.reshape(H, W))
KEY = normalize(np.array([-0.7, 0.6, 0.4], np.float32))


def fres(N, D, p=3):
    return (1 - np.clip(-np.sum(N * D, -1), 0, 1)) ** p


def mirror(N, D):
    return D - 2 * np.sum(D * N, -1)[:, None] * N


def porcelain(f, P, N, D):
    ao = occl(f, P, N)
    s = shadow(f, P, KEY, 8)
    diff = np.clip(N @ KEY * 0.8 + 0.2, 0, 1) * (0.25 + 0.75 * s)
    return (0.004 + 0.78 * diff ** 2.3 + 0.03 * (N[:, 1] * 0.5 + 0.5)) * (0.12 + 0.88 * ao ** 1.5) + 0.13 * env(mirror(N, D)) * ao * (0.3 + 0.7 * s) + 0.24 * fres(N, D, 4) * ao


def chrome(f, P, N, D):
    ao = occl(f, P, N)
    R = mirror(N, D)
    e = env(R)
    bands = 0.5 * np.exp(-((R[:, 1] + 0.06) / 0.035) ** 2) + 0.35 * np.exp(-((R[:, 1] - 0.2) / 0.02) ** 2) * np.clip(R[:, 0] + 0.4, 0, 1)
    return ((e + bands) ** 1.25 * 0.9 + 0.3 * fres(N, D, 4)) * (0.3 + 0.7 * ao)


def satin(f, P, N, D):
    ao = occl(f, P, N)
    L = normalize(np.array([-0.85, 0.35, 0.38], np.float32))
    s = shadow(f, P, L, 6)
    diff = np.clip(N @ L, 0, 1) * (0.3 + 0.7 * s)
    H = normalize(L - D)
    spec = np.clip(np.sum(N * H, -1), 0, 1) ** 22 * s
    return (0.004 + 0.55 * diff ** 1.8 + 0.75 * spec + 0.3 * fres(N, D, 4)) * (0.25 + 0.75 * ao)


def smoked(f, P, N, D):
    ao = occl(f, P, N)
    R = mirror(N, D)
    F = 0.05 + 0.95 * fres(N, D, 3)
    T = normalize(D + (D - N * np.sum(D * N, -1)[:, None]) * -0.35 - N * 0.25)
    thick = np.clip(-np.sum(N * D, -1), 0, 1)
    through = env(T) * 0.28 * (1 - 0.55 * thick)
    return env(R) * (0.1 + 0.9 * F) + through + 0.02 + 0.22 * fres(N, D, 2) * ao


def graphite(f, P, N, D):
    ao = occl(f, P, N)
    s = shadow(f, P, KEY, 10)
    T = normalize(np.cross(N, np.array([0.2, 1, 0.1], np.float32)))
    H = normalize(KEY - D)
    th = np.sum(T * H, -1)
    nh = np.clip(np.sum(N * H, -1), 0, 1)
    aniso = np.exp(-(th / 0.16) ** 2) * nh ** 6 * s
    brush = noise((P - T * np.sum(P * T, -1)[:, None] * 0.97) * 90)
    grain = 0.75 + 0.5 * noise(P * 140)
    return (0.006 + 0.1 * np.clip(N @ KEY, 0, 1) * (0.3 + 0.7 * s) + 0.55 * aniso * (0.55 + 0.9 * brush) + 0.14 * env(mirror(N, D)) * ao + 0.12 * fres(N, D)) * grain * (0.35 + 0.65 * ao)


def rock(f, P, N, D):
    ao = occl(f, P, N)
    L = normalize(np.array([-0.9, 0.45, 0.25], np.float32))
    s = shadow(f, P, L, 12)
    speck = 0.65 + 0.7 * fbm(P * 11, 3)
    fine = np.where(noise(P * 60) > 0.78, 1.45, 1.0)
    return (0.006 + 0.52 * np.clip(N @ L, 0, 1) ** 1.1 * (0.12 + 0.88 * s) + 0.03 * (N[:, 1] * 0.5 + 0.5) + 0.05 * fres(N, D)) * speck * fine * (0.25 + 0.75 * ao)


def wave(p, m=turn(0.62, 0.35, 0.25)):
    q = p @ m
    x, y, z = (q[..., 0], q[..., 1], q[..., 2])
    th = np.arctan2(z, x)
    r = np.sqrt(x * x + z * z) - 1.15 - 0.12 * np.sin(3 * th + 1)
    yy = y - 0.3 * np.sin(2 * th)
    a = th * 1.0 + 0.4 * np.sin(2 * th)
    c, s = (np.cos(a), np.sin(a))
    u, v = (c * r + s * yy, -s * r + c * yy)
    k = 0.46 + 0.16 * np.sin(3 * th + 0.5)
    return (np.sqrt((u / 1.0) ** 2 + (v * 2.1) ** 2) - k) * 0.3
STUDIES = {'porcelain': dict(f=braid, shade=porcelain, dist=4.3, fov=0.55, cam=(0.04, -0.03)), 'liquid-silver': dict(f=wave, shade=chrome, dist=4.5, fov=0.56), 'silk': dict(f=silk, shade=satin, dist=3.2, fov=0.74, near=1.3), 'smoked-glass': dict(f=glass, shade=smoked, dist=4.3, fov=0.57, cam=(0.08, 0)), 'graphite': dict(f=column, shade=graphite, dist=4.4, fov=0.56), 'pumice': dict(f=stone, shade=rock, dist=4.4, fov=0.5, cam=(0.14, -0.05), steps=200)}


def develop_study(img, depth, hit, dof=0.12, bloom=0.35):
    H, W = img.shape
    s = W / 1600
    if hit.all():
        focus = np.percentile(depth, 40)
    else:
        focus = np.percentile(depth[hit], 25)
    coc = np.where(hit, np.clip(np.abs(depth - focus) - 0.5, 0, 1.5) * dof, dof).astype(np.float32)
    coc = blur(coc, 5 * s)
    lv = np.stack([img] + [blur(img, r * s) for r in (2.5, 6, 14)])
    pos = np.clip(coc * 3, 0, 2.999)
    i = pos.astype(int)
    m = pos - i
    img = np.take_along_axis(lv, i[None], 0)[0] * (1 - m) + np.take_along_axis(lv, (i + 1)[None], 0)[0] * m
    img = img + bloom * blur(np.clip(img - 0.45, 0, None), 26 * s) + 0.05 * blur(img, 90 * s)
    img = img * 1.25
    img = np.clip(img / (1 + img * 0.3), 0, 1) ** 0.5
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    vig = 1 - 0.22 * (((xs / W - 0.5) * 1.6) ** 2 + ((ys / H - 0.5) * 1.6) ** 2)
    return (img * np.clip(vig, 0.5, 1)).astype(np.float32)


def monogram(image, covered):
    height, width = image.shape
    total = np.pad(np.cumsum(np.cumsum(covered.astype(np.float64), 0), 1), ((1, 0), (1, 0)))
    best = None
    for h in (720, 560, 440, 340, 260):
        w = int(h * 903 / 774)
        for y in range(0, height - h, 24):
            for x in range(0, width - w, 24):
                share = (total[y + h, x + w] - total[y, x + w] - total[y + h, x] + total[y, x]) / (w * h)
                score = share ** 3 * (0.25 + image[y:y + h:8, x:x + w:8].std()) * (h / 720) ** 0.3
                if best is None or score > best[0]:
                    best = (score, x, y, w, h)
    _, x, y, w, h = best
    crop = image[y:y + h, x:x + w]
    low, high = np.percentile(crop, (1, 99.5))
    crop = 0.2 + 0.78 * np.clip((crop - low) / (high - low + 1e-06), 0, 1)
    texture = Image.fromarray(crop.astype(np.float32), 'F').resize((903, 774), Image.BICUBIC)
    mask = Image.new('L', (903 * 4, 774 * 4), 0)
    draw = ImageDraw.Draw(mask)
    scale = 903 * 4 / 293
    outer = [(0, 0), (293, 0), (293, 148), (168, 148), (168, 205), (293, 205), (293, 250), (124, 250), (124, 148), (46, 148), (46, 102), (124, 102), (124, 45), (0, 45)]
    inner = [(168, 45), (249, 45), (249, 102), (168, 102)]
    draw.polygon([(px * scale, py * scale) for px, py in outer], fill=255)
    draw.polygon([(px * scale, py * scale) for px, py in inner], fill=0)
    art = grain(np.clip(np.asarray(texture), 0, 1), seed=11, amount=0.012).convert('RGBA')
    art.putalpha(mask.resize((903, 774), Image.LANCZOS))
    return art


def render_atmosphere():
    width, height = (int(WIDTH * SUPERSAMPLE), int(HEIGHT * SUPERSAMPLE))
    origin, rays, travelled, hit = trace(width, height)
    light = shade(origin, rays, travelled, hit)
    developed = develop(light, travelled, hit.reshape(height, width), width, height)
    resized = Image.fromarray(developed, 'F').resize((WIDTH, HEIGHT), Image.LANCZOS)
    grain(np.asarray(resized)).save(OUT, 'WEBP', quality=82, method=6)
    print(f'{OUT.name}: {OUT.stat().st_size} bytes')


def render_materials():
    STUDY_DIR.mkdir(parents=True, exist_ok=True)
    for name, settings in STUDIES.items():
        options = dict(settings)
        form, material = (options.pop('f'), options.pop('shade'))
        image, depth, hit = render_study(form, material, 2000, 1250, **options)
        developed = develop_study(image, depth, hit)
        resized = np.asarray(Image.fromarray(developed, 'F').resize((1600, 1000), Image.LANCZOS))
        covered = np.asarray(Image.fromarray(hit.astype(np.float32), 'F').resize((1600, 1000), Image.BILINEAR))
        art = grain(resized, amount=0.022)
        art.save(STUDY_DIR / f'{name}.webp', 'WEBP', quality=82, method=6)
        art.resize((240, 150), Image.LANCZOS).save(STUDY_DIR / f'{name}-thumbnail.webp', 'WEBP', quality=80, method=6)
        monogram(resized, covered).save(STUDY_DIR / f'fpe-{name}.png', optimize=True)
        print(name)


if __name__ == '__main__':
    render_atmosphere()
    render_materials()
