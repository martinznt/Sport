"""Fabrique public/courbes.svg : un motif de courbes de niveau (carte de montagne) qui se répète sans couture.
Dessin calculé ici, sans image extérieure ni IA. Relancer : python3 scripts/courbes.py"""
import math, random
N, T = 96, 640                      # points de la grille, taille du motif
random.seed(25)
waves = [(random.randint(-3, 3), random.randint(-3, 3), random.random() * 6.283, 1.0) for _ in range(9)]
waves = [(a, b, p, 1 / (1 + math.hypot(a, b))) for a, b, p, _ in waves if a or b]
f = [[sum(w * math.sin(2 * math.pi * (a * x + b * y) / N + p) for a, b, p, w in waves) for x in range(N)] for y in range(N)]
lo, hi = min(map(min, f)), max(map(max, f))
s = T / N
def lines(level):
    seg = {}
    def put(p, q): seg.setdefault(p, []).append(q); seg.setdefault(q, []).append(p)
    for y in range(N):
        for x in range(N):
            c = [f[y][x], f[y][(x + 1) % N], f[(y + 1) % N][(x + 1) % N], f[(y + 1) % N][x]]
            pts = [(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)]; e = []
            for i in range(4):
                a, b = c[i], c[(i + 1) % 4]
                if (a < level) != (b < level):
                    t = (level - a) / (b - a); (x0, y0), (x1, y1) = pts[i], pts[(i + 1) % 4]
                    e.append((round((x0 + t * (x1 - x0)) * s, 1), round((y0 + t * (y1 - y0)) * s, 1)))
            for i in range(0, len(e) - 1, 2): put(e[i], e[i + 1])
    out = []
    while seg:
        ends = [p for p, q in seg.items() if len(q) == 1]
        p = ends[0] if ends else next(iter(seg)); path = [p]
        while seg.get(p):
            q = seg[p].pop(); seg[q].remove(p)
            for k in (p, q):
                if k in seg and not seg[k]: del seg[k]
            path.append(q); p = q
        out.append(path)
    return out
d = []
for k in range(1, 12):
    for path in lines(lo + (hi - lo) * k / 12):
        if len(path) < 6: continue
        keep = path[:1] + path[1:-1:3] + path[-1:]
        r = [(round(x), round(y)) for x, y in keep]
        # courbe douce : passe par le milieu de chaque segment
        c = f'M{r[0][0]} {r[0][1]}'
        for i in range(1, len(r) - 1):
            c += f'Q{r[i][0]} {r[i][1]} {(r[i][0] + r[i + 1][0]) // 2} {(r[i][1] + r[i + 1][1]) // 2}'
        d.append(c + f'L{r[-1][0]} {r[-1][1]}')
open('public/courbes.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{T}" height="{T}" viewBox="0 0 {T} {T}"><path fill="none" stroke="#000" stroke-width="1.3" d="{"".join(d)}"/></svg>\n')
