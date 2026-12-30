"""Draw the figures of the project articles into content/figures/, each in a wide and a narrow version.

Numbers come from the results of the two project repositories, which must sit next to this one.
Run: uv run --project ../shadows-of-time python scripts/figures.py [name ...]
"""
import json
import math
import sys
from html import escape
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent.parent
DRIFT, SHADOWS = HERE.parent / "drift-limit", HERE.parent / "shadows-of-time"
OUT = HERE / "content/figures"
INK, SOFT, LINE, PAPER, SHADE = "#161213", "#5e5357", "#cdc2be", "#f8f4ee", "#ebe3da"
PLUM, ORANGE, BLUE = "#9a3a6e", "#cf6a2c", "#2b78b0"


def results(repo, name):
    return json.loads((repo / "results" / f"{name}.json").read_text())


def n1(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


class Svg:
    def __init__(self, w, h):
        self.w, self.h, self.parts, self.size = w, h, [], 14 if w > 400 else 13

    def add(self, s):
        self.parts.append(s)

    def text(self, x, y, s, fill=INK, anchor="start", size=None, weight=None, rotate=None):
        for k, row in enumerate(str(s).split("\n")):
            sz = size or self.size
            yy = y + k * sz * 1.3
            turn = f' transform="rotate({rotate} {n1(x)} {n1(yy)})"' if rotate else ""
            self.add(f'<text x="{n1(x)}" y="{n1(yy)}" font-size="{sz}" fill="{fill}"' + (f' text-anchor="{anchor}"' if anchor != "start" else "")
                     + (f' font-weight="{weight}"' if weight else "") + turn + f">{escape(row)}</text>")

    def line(self, x1, y1, x2, y2, c=LINE, w=1, dash=None):
        self.add(f'<path d="M{n1(x1)} {n1(y1)}L{n1(x2)} {n1(y2)}" stroke="{c}" stroke-width="{w}" fill="none"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>")

    def path(self, xs, ys, c=INK, w=2, dash=None, fill="none", close=False, opacity=None):
        d, pen = "", "M"
        for x, y in zip(xs, ys):
            if not (math.isfinite(x) and math.isfinite(y)):
                pen = "M"
                continue
            d += f"{pen}{n1(x)} {n1(y)}"
            pen = "L"
        self.add(f'<path d="{d}{"Z" if close else ""}" fill="{fill}"' + (f' stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' if c else "")
                 + (f' stroke-dasharray="{dash}"' if dash else "") + (f' opacity="{opacity}"' if opacity else "") + "/>")

    def dot(self, x, y, r=4, fill=INK, stroke=None, w=1.5):
        self.add(f'<circle cx="{n1(x)}" cy="{n1(y)}" r="{n1(r)}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="{w}"' if stroke else "") + "/>")

    def rect(self, x, y, w, h, fill, r=0):
        self.add(f'<rect x="{n1(x)}" y="{n1(y)}" width="{n1(max(w, 0))}" height="{n1(h)}" fill="{fill}"' + (f' rx="{r}"' if r else "") + "/>")

    def arrow(self, x1, y1, x2, y2, c=INK, w=2, head=8):
        a = math.atan2(y2 - y1, x2 - x1)
        self.line(x1, y1, x2 - head * 0.7 * math.cos(a), y2 - head * 0.7 * math.sin(a), c, w)
        p = [(x2, y2)] + [(x2 - head * math.cos(a + s), y2 - head * math.sin(a + s)) for s in (0.42, -0.42)]
        self.path([q[0] for q in p], [q[1] for q in p], None, 0, fill=c, close=True)

    def out(self):
        return f'<svg viewBox="0 0 {self.w} {self.h}" aria-hidden="true">' + "".join(self.parts) + "</svg>\n"


class Axes:
    """A plain chart area. Every scale is a function from a value to a place."""

    def __init__(self, s, box, x, y, logx=False, logy=False):
        self.s, (self.l, self.t, self.r, self.b) = s, box
        fx, fy = (np.log10 if logx else np.asarray), (np.log10 if logy else np.asarray)
        self.x = lambda v: self.l + (fx(v) - fx(x[0])) / (fx(x[1]) - fx(x[0])) * (self.r - self.l)
        self.y = lambda v: self.b - (fy(v) - fy(y[0])) / (fy(y[1]) - fy(y[0])) * (self.b - self.t)

    def ticks(self, xs=(), ys=(), xlabel="", ylabel=""):
        s = self.s
        for v, name in ys:
            s.line(self.l, self.y(v), self.r, self.y(v), LINE, 0.8)
            s.text(self.l - 8, self.y(v) + 4.5, name, SOFT, "end", s.size - 1)
        s.line(self.l, self.b, self.r, self.b, INK, 1)
        for v, name in xs:
            s.line(self.x(v), self.b, self.x(v), self.b + 5, INK, 1)
            edge = self.x(v) + len(name) * 3.6 > s.w
            s.text(s.w if edge else self.x(v), self.b + 20, name, SOFT, "end" if edge else "middle", s.size - 1)
        if xlabel:
            s.text((self.l + self.r) / 2, self.b + 42, xlabel, INK, "middle")
        if ylabel:
            s.text(0, self.t - 16, ylabel, INK)

    def line(self, xs, ys, **k):
        self.s.path(self.x(np.asarray(xs, float)), self.y(np.asarray(ys, float)), **k)


def key(s, x, y, entries, gap=20):
    for k, (c, name) in enumerate(entries):
        s.rect(x, y + k * gap - 9, 14, 4, c, 2)
        s.text(x + 22, y + k * gap - 2, name)


# ---------- 001 The Drift Limit ----------

def dial(s, x, y, r, angle, c=PLUM, names=("0", "1")):
    """An arrow on a circle. 0 degrees points up."""
    s.add(f'<circle cx="{n1(x)}" cy="{n1(y)}" r="{n1(r)}" fill="none" stroke="{LINE}" stroke-width="1.5"/>')
    a = math.radians(angle)
    s.arrow(x, y, x + 0.92 * r * math.sin(a), y - 0.92 * r * math.cos(a), c, 3, 11)
    s.dot(x, y, 3.5, c)
    s.text(x, y - r - 8, names[0], INK, "middle", weight=600)
    s.text(x, y + r + 19, names[1], INK, "middle", weight=600)


def f001_qubit(wide):
    tilt = 2 * math.degrees(math.acos(math.sqrt(0.7)))
    if wide:
        s = Svg(720, 262)
        r = 52
        s.text(0, 16, "A bit", weight=600)
        dial(s, 62, 122, r, 0)
        dial(s, 188, 122, r, 180)
        s.text(125, 226, "Always one or the other", SOFT, "middle")
        s.text(284, 16, "A qubit", weight=600)
        dial(s, 346, 122, r, tilt)
        s.text(346, 226, "Any direction", SOFT, "middle")
        s.arrow(424, 122, 492, 122, SOFT, 1.5)
        s.text(458, 110, "read it", SOFT, "middle")
        s.text(520, 16, "What you get", weight=600)
        x, ys = 536, (84, 162)
    else:
        s = Svg(350, 470)
        r = 46
        s.text(0, 14, "A bit: always one or the other", weight=600)
        dial(s, 90, 100, r, 0)
        dial(s, 240, 100, r, 180)
        s.line(0, 196, 350, 196)
        s.text(0, 226, "A qubit: any direction", weight=600)
        dial(s, 60, 326, r, tilt)
        s.arrow(122, 326, 180, 326, SOFT, 1.5)
        s.text(150, 314, "read it", SOFT, "middle")
        x, ys = 206, (286, 366)
        s.text(0, 440, "Reading always gives a plain 0 or 1.", SOFT)
    for y, digit, words, share in ((ys[0], "0", "in 70 of 100\nreadings", 70), (ys[1], "1", "in 30 of 100\nreadings", 30)):
        s.dot(x, y, 20, SHADE)
        s.text(x, y + 6, digit, INK, "middle", 18, 600)
        s.text(x + 32, y - 3, words)
    return s


def f001_average(wide):
    s = Svg(720, 340) if wide else Svg(350, 330)
    n = 10_000
    rng = np.random.default_rng(8)
    x = np.where(rng.random(n) < 0.7, 1, -1)
    run = np.cumsum(x) / np.arange(1, n + 1)
    k = np.unique(np.round(np.geomspace(10, n, 260)).astype(int))
    ax = Axes(s, (44, 34, s.w - 6, s.h - 50), (10, n), (-0.3, 1.0), logx=True)
    half = 1.96 * math.sqrt(1 - 0.4**2) / np.sqrt(k)
    ax.ticks([(10, "10"), (100, "100"), (1000, "1,000"), (n, "10,000")], [(0, "0"), (0.4, "0.4"), (0.8, "0.8")], "shots averaged", "average so far")
    ax.line(np.r_[k, k[::-1]], np.r_[np.minimum(0.4 + half, 1), (0.4 - half)[::-1]], c=None, fill=SHADE, close=True)
    ax.line([10, n], [0.4, 0.4], c=INK, w=1, dash="4 4")
    ax.line(k, run[k - 1], c=PLUM, w=2.2)
    s.text(ax.x(1200), ax.y(0.4) - 24, "the true value, 0.4", INK, "middle")
    return s


def f001_drift(wide):
    s = Svg(720, 350) if wide else Svg(350, 340)
    n, rng = 10_000, np.random.default_rng(3)
    t = np.arange(n)
    m = 0.75 - 0.75 * t / n
    x = np.where(rng.random(n) < (1 + m) / 2, 1, -1)
    ax = Axes(s, (44, 34, s.w - (128 if wide else 74), s.h - 50), (0, n), (-0.2, 1.0))
    ax.ticks([(0, "0"), (5000, "5,000"), (n, "10,000")], [(0, "0"), (0.4, "0.4"), (0.8, "0.8")], "shots, first to last", "value")
    for a in range(0, n, 250):
        s.dot(ax.x(a + 125), ax.y(x[a:a + 250].mean()), 3, LINE)
    avg = x.mean()
    ax.line([0, n], [avg, avg], c=ORANGE, w=2.2, dash="7 5")
    ax.line(t[[0, -1]], m[[0, -1]], c=PLUM, w=3)
    s.dot(ax.x(n), ax.y(0), 6, PLUM, PAPER, 2)
    s.dot(ax.x(n), ax.y(avg), 6, ORANGE, PAPER, 2)
    s.arrow(ax.x(n) + 14, ax.y(avg) + 2, ax.x(n) + 14, ax.y(0) - 6, SOFT, 1.2, 7)
    s.text(ax.x(n) + 24, ax.y(avg / 2) - 4, "error:\n" + f"{avg:.2f}", INK)
    s.text(ax.x(2100), ax.y(0.78 if wide else 0.84), "the true value drifts", INK)
    s.text(ax.x(150), ax.y(avg) + 20, "average of all shots", INK)
    s.text(ax.x(n) + (8 if wide else 0), ax.y(0) + 22, "the value now" if wide else "now", INK, "start" if wide else "middle")
    return s


def f001_two_errors(wide):
    s = Svg(720, 350) if wide else Svg(350, 350)
    rho, n = 1e-6, np.geomspace(300, 100_000, 200)
    ax = Axes(s, (50, 34, s.w - 8, s.h - 50), (300, 100_000), (0, 0.07), logx=True)
    ax.ticks([(1000, "1,000"), (10_000, "10,000"), (100_000, "100,000")], [(0, "0"), (0.02, "0.02"), (0.04, "0.04"), (0.06, "0.06")], "shots averaged", "size of the error")
    keep = lambda y: np.where(y <= 0.07, y, np.nan)
    ax.line(n, keep(1 / np.sqrt(n)), c=BLUE, w=2.4)
    ax.line(n, keep(rho * n), c=ORANGE, w=2.4)
    ax.line(n, keep(1 / np.sqrt(n) + rho * n), c=INK, w=1.6, dash="6 5")
    s.dot(ax.x(1e4), ax.y(0.01), 6, INK, PAPER, 2)
    s.line(ax.x(1e4), ax.y(0.01), ax.x(1e4), ax.b, INK, 1, "3 4")
    if wide:
        s.text(ax.x(360), ax.y(0.026), "chance error\nshrinks", INK)
        s.text(ax.x(63_000), ax.y(0.041), "staleness\ngrows", INK)
        s.text(ax.x(7000), ax.y(0.036), "both together", SOFT, "middle")
    else:
        s.text(ax.x(330), ax.y(0.0145), "chance error\nshrinks", INK)
        s.text(ax.x(40_000), ax.y(0.066), "staleness\ngrows", INK, "end")
        s.text(ax.x(6300), ax.y(0.037), "both together", SOFT, "middle")
    return s


def f001_more_shots(wide):
    d = results(DRIFT, "more_shots")["rows"]
    s = Svg(720, 400) if wide else Svg(350, 440)
    n = np.array([r["shots"] for r in d])
    g = lambda k: np.array([r[k] for r in d])
    top = 82 if wide else 122
    ax = Axes(s, (50, top, s.w - 14, s.h - 50), (1000, 1e6), (0.008, 1), logx=True, logy=True)
    ax.line(np.r_[n, n[::-1]], np.r_[g("limit"), np.full(len(n), 0.008)], c=None, fill=SHADE, close=True)
    ax.ticks([(1000, "1,000"), (1e4, "10,000"), (1e5, "100,000"), (1e6, "1 million")] if wide else [(1000, "1,000"), (1e4, "10,000"), (1e5, "100,000"), (8.2e5, "1 million")],
             [(0.01, "0.01"), (0.03, "0.03"), (0.1, "0.1"), (0.3, "0.3"), (1, "1")], "shots taken")
    ax.line(n, g("usual_rmse"), c=ORANGE, w=2.4)
    ax.line(n, g("sharp_half_width"), c=PLUM, w=2.4)
    for a, b, c in zip(n, g("usual_rmse"), g("sharp_half_width")):
        s.dot(ax.x(a), ax.y(b), 4.5, ORANGE, PAPER)
        s.dot(ax.x(a), ax.y(c), 4.5, PLUM, PAPER)
    s.text(0, 14, "error in the value now")
    key(s, 0, 44, [(ORANGE, "average of every shot: its typical error"), (PLUM, "my sharp plan: the most it promises to be wrong" if wide else "my sharp plan: its promise")])
    s.text(ax.x(1e6) - 12, ax.y(0.59) + 1, "0.59", INK, "end", weight=600)
    s.text(ax.x(1e6), ax.y(0.0259) - 12, "0.026", INK, "end", weight=600)
    s.text(ax.x(1150), ax.y(0.0118 if wide else 0.0135), "no method can promise\nan error down here" if not wide else "no method can promise an error down here", SOFT, size=s.size - 1)
    return s


def f001_weights(wide):
    s = Svg(720, 230) if wide else Svg(350, 400)
    boxes = [(0, 40, 330, 180), (390, 40, 720, 180)] if wide else [(0, 40, 350, 160), (0, 235, 350, 355)]
    for (l, t, r, b), title, tri in zip(boxes, ("Ordinary average", "My plan"), (False, True)):
        s.text(l, t - 20, title, weight=600)
        for k in range(24):
            h = (max(0, (k - 7.5) / 16) if tri else 0.45) * (b - t)
            x = l + k * (r - l) / 24
            s.rect(x, b - max(h, 0), (r - l) / 24 - 3, max(h, 0), PLUM if tri else ORANGE, 1)
        s.line(l, b, r, b, INK, 1)
        s.text(l, b + 20, "oldest shots", SOFT)
        s.text(r, b + 20, "newest", SOFT, "end")
        s.text(l, t + 10, "ignored" if tri else "all trusted equally", INK) if not tri else s.text(l, b - 12, "ignored", INK)
    return s


def f001_order(wide):
    sys.path.insert(0, str(DRIFT / "src"))
    from driftlimit.core import _runs, _solve_levels, z_hoeffding
    rho, shots = np.array([2e-7, 1e-6, 4e-6]), 60_000
    lam = _solve_levels(np.ones(3), rho, shots, z_hoeffding(0.05))
    s = Svg(720, 400) if wide else Svg(350, 420)
    ax = Axes(s, (0, 40, s.w, s.h - 118), (-shots, 0), (0, lam.max() * 1.05))
    s.text(0, 14, "how much a shot is worth" + ("" if wide else " to the answer"))
    s.line(0, ax.b, s.w, ax.b, INK, 1)
    a = np.linspace(0, shots, 200)
    cols, names = (BLUE, PLUM, ORANGE), ("slow drift", "medium drift", "fast drift")
    y0 = ax.b + 18
    for i, first, stop in _runs(lam, rho, shots):
        y = lam[i] - rho[i] * a
        ax.line(-a, np.where(y >= 0, y, np.nan), c=cols[i], w=1.2, opacity=0.6)
        ax.line([-stop, -first], [lam[i] - rho[i] * stop, lam[i] - rho[i] * first], c=cols[i], w=4.5)
        l, r = ax.x(-stop), ax.x(-first)
        s.rect(l + 1, y0, r - l - 2, 30, cols[i], 3)
        s.text((l + r) / 2, y0 + 20, names[i] if r - l > 90 else names[i].split()[0], "#ffffff", "middle", weight=600, size=s.size - (0 if wide else 1))
    s.text(0, y0 + 52, "first shots", SOFT)
    s.text(s.w, y0 + 52, "last shots, just before the report" if wide else "last shots", SOFT, "end")
    return s


def f001_two_machines(wide):
    s = Svg(720, 330) if wide else Svg(350, 330)
    ax = Axes(s, (0, 34, s.w - (140 if wide else 84), s.h - 40), (-100, 0), (-1, 1))
    t = np.array([-100, -62, 0])
    s.rect(0, ax.t, ax.x(-62), ax.b - ax.t, SHADE)
    s.line(0, ax.y(0), ax.r, ax.y(0), LINE, 1)
    ax.line(t, [0.012, 0.012, 0.85], c=PLUM, w=3)
    ax.line(t, [-0.012, -0.012, -0.85], c=BLUE, w=3)
    s.text(ax.x(-81), ax.y(0) - 18, "exactly the same" if wide else "the same", INK, "middle")
    s.text(ax.x(-28 if wide else -30), ax.y(0.62 if wide else 0.70), "machine A", INK, "end")
    s.text(ax.x(-28 if wide else -30), ax.y(-0.62 if wide else -0.70) + 10, "machine B", INK, "end")
    s.arrow(ax.r + 14, ax.y(0), ax.r + 14, ax.y(0.85), SOFT, 1.3, 7)
    s.arrow(ax.r + 14, ax.y(0), ax.r + 14, ax.y(-0.85), SOFT, 1.3, 7)
    s.text(ax.r + 26, ax.y(0) - 4, "very different\nanswers now" if wide else "far apart\nnow")
    s.text(0, ax.b + 26, "earlier", SOFT)
    s.text(ax.r, ax.b + 26, "now", SOFT, "end")
    s.text(0, 14, "true value of each machine")
    return s


def f001_ramsey(wide):
    steps = [("1. Tip it over", 90, "The hand starts level."), ("2. Wait", 90 + 60, "It turns, very evenly."), ("3. Same wait, later", 90 + 100, "The rhythm has changed\na little: other place.")]
    s = Svg(720, 236) if wide else Svg(350, 520)
    for k, (title, ang, words) in enumerate(steps):
        if wide:
            x, y, r = 100 + k * 255, 108, 54
            s.text(x - 100, 14, title, weight=600)
            s.text(x, 204, words, SOFT, "middle")
        else:
            x, y, r = 62, 90 + k * 175, 48
            s.text(136, y - 24, title, weight=600)
            s.text(136, y, words, SOFT)
        dial(s, x, y, r, ang, PLUM if k < 2 else ORANGE, ("", ""))
        if k:
            a = np.radians(np.linspace(90, ang - 8, 40))
            s.path(x + 0.55 * r * np.sin(a), y - 0.55 * r * np.cos(a), SOFT, 1.3, "3 4")
        if k == 2:
            a = math.radians(150)
            s.line(x, y, x + 0.9 * r * math.sin(a), y - 0.9 * r * math.cos(a), PLUM, 2, "4 4")
    return s


def f001_real_drift(wide):
    w = results(DRIFT, "hardware_windows")
    s = Svg(720, 400) if wide else Svg(350, 430)
    top = 100
    ax = Axes(s, (36, top, s.w - 6, s.h - 50), (0, 8.2), (-1.05, 1.05))
    ax.ticks([(h, str(h)) for h in range(0, 9, 2)], [(-1, "-1"), (0, "0"), (1, "1")], "hours")
    s.text(0, 14, "average outcome of 100 rounds")
    key(s, 0, 40, [(BLUE, "waits 16 steps"), (PLUM, "waits 1,024 steps"), (ORANGE, "waits 8,192 steps")])
    for (n, m), c in zip(w["blocks"].items(), (BLUE, PLUM, ORANGE)):
        ax.line((np.arange(len(m)) + 0.5) * 100 * w["seconds_per_round"] / 3600, m, c=c, w=2.2)
    return s


def f001_real_error(wide):
    d, w = results(DRIFT, "hardware")["sum_drifting"], results(DRIFT, "hardware_windows")
    s = Svg(720, 390) if wide else Svg(350, 420)
    ax = Axes(s, (44, 72 if wide else 92, s.w - 14, s.h - 50), (10, 6000), (0, 0.55), logx=True)
    s.rect(ax.l, ax.y(d["noise_of_comparison"]), ax.r - ax.l, ax.b - ax.y(d["noise_of_comparison"]), SHADE)
    ax.ticks([(10, "10"), (100, "100"), (1000, "1,000"), (4882, "all")], [(0, "0"), (0.1, "0.1"), (0.2, "0.2"), (0.3, "0.3"), (0.4, "0.4"), (0.5, "0.5")], "latest rounds averaged")
    s.text(0, 14, "distance from what the qubit did next")
    key(s, 0, 42, [(ORANGE, "plain average of the latest rounds")] + ([] if wide else [(PLUM, "my plan")]))
    n, e = [r["rounds"] for r in w["rows"]], [r["rms"] for r in w["rows"]]
    ax.line(n, e, c=ORANGE, w=2.4)
    for a, b in zip(n, e):
        s.dot(ax.x(a), ax.y(b), 4.5, ORANGE, PAPER)
    x, y = ax.x(d["rounds_used"]), ax.y(d["rms"]["sharp plan"])
    s.path([x, x + 8, x, x - 8], [y - 8, y, y + 8, y], PAPER, 2, fill=PLUM, close=True)
    if wide:
        s.text(x + 14, y + 5, "my plan: 0.10")
    else:
        s.text(x + 13, y + 5, "0.10", weight=600)
    s.text(ax.x(96), ax.y(0.075), "best: 96 rounds", INK, "middle")
    s.text(ax.x(4882), ax.y(e[-1]) + 24, "0.44", INK, "end" if not wide else "middle", weight=600)
    s.text(ax.l + 8, ax.y(0.018), "noise of the comparison itself" if wide else "noise of the check itself", SOFT, size=s.size - 1)
    return s


def bars(s, rows, l, r, top, step, height, scale, fmt, name_above=False, labels_inside=False):
    for k, (name, v, c) in enumerate(rows):
        y = top + k * step
        s.text(0 if name_above else l - 12, y - 7 if name_above else y + height / 2 + 5, name, INK, "start" if name_above else "end")
        x0 = 0 if name_above else l
        w = v / scale * (r - x0)
        s.rect(x0, y, max(w, 1.5), height, c, 2)
        inside = labels_inside and w > 80
        s.text(x0 + w - 8 if inside else x0 + max(w, 1.5) + 8, y + height / 2 + 5, fmt(v), "#ffffff" if inside else INK, "end" if inside else "start", weight=600)


def f001_fails(wide):
    c = [r["coverage"] * 100 for r in results(DRIFT, "outside")["rows"]]
    rows = [("drift as fast as allowed", c[0], PLUM), ("twice as fast", c[1], ORANGE), ("5 times as fast", c[2], ORANGE), ("sudden jump of 0.1", c[5], ORANGE), ("sudden jump of 0.2", c[6], ORANGE)]
    if wide:
        s = Svg(720, 260)
        l, r, top, step, h = 200, 650, 40, 40, 20
        x95 = l + 0.95 * (r - l)
    else:
        s = Svg(350, 330)
        l, r, top, step, h = 0, 290, 58, 56, 20
        x95 = 0.95 * r
    s.line(x95, top - (12 if wide else 26), x95, top + step * 5 - (8 if wide else 30), INK, 1, "4 4")
    s.text(x95, top - (20 if wide else 34), "95% promised", INK, "middle" if wide else "end")
    bars(s, rows, l, r, top, step, h, 100, lambda v: f"{v:.1f}%", not wide, True)
    return s


def f001_runs(wide):
    t = [("Ramsey run\ndrifts a lot", 0.120, 0.395, 0.090), ("Run 1\ndrifts less", 0.124, 0.047, 0.105), ("Run 2\nstabilised", 0.135, 0.037, 0.075)]
    s = Svg(720, 330) if wide else Svg(350, 480)
    s.text(0, 14, "typical error (shorter is better)")
    key(s, 0, 42, [(PLUM, "my plan"), (ORANGE, "average everything"), (BLUE, "straight-line trend")])
    for k, (name, *v) in enumerate(t):
        if wide:
            y, l, r = 114 + k * 74, 130, 660
            s.text(0, y + 16, name)
        else:
            y, l, r = 142 + k * 118, 0, 300
            s.text(0, y - 10, name.replace("\n", ", "))
        for j, (val, c) in enumerate(zip(v, (PLUM, ORANGE, BLUE))):
            wd = val / 0.42 * (r - l)
            s.rect(l, y + j * 20, wd, 14, c, 2)
            s.text(l + wd + 7, y + j * 20 + 12, f"{val:.2f}", INK, size=s.size - 1, weight=600)
    return s


# ---------- 002 Shadows of Time ----------

def f002_eclipse(wide):
    s = Svg(720, 250) if wide else Svg(350, 230)
    f = 1 if wide else 0.49
    y = 112 if wide else 96
    sun, moon, earth = (72 * f, 62 * f), (452 * f, 13 * f + 1), (640 * f, 44 * f)
    s.path([sun[0], moon[0], earth[0] - 30 * f, earth[0] - 30 * f, moon[0], sun[0]], [y - sun[1], y - moon[1], y + 34 * f, y - 34 * f, y + moon[1], y + sun[1]], None, 0, fill=SHADE, close=True)
    s.path([moon[0], earth[0] - earth[1] + 1, moon[0]], [y - moon[1], y, y + moon[1]], None, 0, fill="#6d5a63", close=True)
    s.dot(sun[0], y, sun[1], "#e3a062")
    s.dot(earth[0], y, earth[1], "#7f9db5")
    s.dot(moon[0], y, moon[1], INK)
    s.dot(earth[0] - earth[1] + 1, y, 3.5, INK)
    b = 210 if wide else 158
    s.text(sun[0], b, "Sun", INK, "middle", weight=600)
    s.text(moon[0], b, "Moon", INK, "middle", weight=600)
    s.text(earth[0], b, "Earth", INK, "middle", weight=600)
    if wide:
        s.text(400, 30, "dark shadow: the Sun is fully covered", INK, "middle")
        s.line(505, 38, 545, y - 4, SOFT, 1)
        s.text(0, 244, "Not to scale. The real Sun is about 400 times wider than the Moon, and about 400 times farther away.", SOFT, size=13)
    else:
        s.text(180, 18, "dark shadow: fully covered", INK, "middle")
        s.line(240, 26, 262, y - 4, SOFT, 1)
        s.text(0, 188, "Not to scale. The real Sun is about 400\ntimes wider than the Moon, and about 400\ntimes farther away.", SOFT, size=12)
    return s


def f002_tilt(wide):
    s = Svg(720, 220) if wide else Svg(350, 352)
    cases = [("Most new moons", -44, "The shadow misses the Earth."), ("An eclipse", 0, "The three stand in one line.")]
    for k, (title, dy, words) in enumerate(cases):
        x0, y = (k * 380, 104) if wide else (0, 90 + k * 165)
        s.text(x0, y - 74, title, weight=600)
        s.line(x0 + 30, y, x0 + 320, y, LINE, 1, "3 4")
        s.dot(x0 + 26, y, 24, "#e3a062")
        m = (x0 + 215, y + dy)
        a = math.atan2(m[1] - y, m[0] - x0 - 26)
        ex = x0 + 330
        ty = m[1] + math.tan(a) * (ex - m[0])
        s.path([m[0], ex, m[0]], [m[1] - 7, ty, m[1] + 7], None, 0, fill="#6d5a63", close=True, opacity=0.75)
        s.dot(x0 + 300, y, 17, "#7f9db5")
        s.dot(*m, 7.5, INK)
        s.text(x0, y + 52, words, SOFT)
    if wide:
        s.text(0, 206, "Seen from the side. Not to scale; the tilt is drawn much larger than the real 5 degrees.", SOFT, size=13)
    else:
        s.text(0, 340, "Not to scale. The real tilt is 5 degrees.", SOFT, size=12)
    return s


def f002_cover(wide):
    s = Svg(720, 230) if wide else Svg(350, 190)
    r = 62 if wide else 42
    for k, m in enumerate((0.10, 0.50, 0.98)):
        x, y = (90 + k * 270, 92) if wide else (56 + k * 119, 74)
        rm = r * 1.03
        sep = r + rm - 2 * r * m
        cid = f"c{k}{'w' if wide else 'n'}"
        s.add(f'<clipPath id="{cid}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath>')
        s.dot(x, y, r, "#e3a062")
        a = math.radians(-35)
        s.add(f'<circle cx="{n1(x + sep * math.cos(a))}" cy="{n1(y + sep * math.sin(a))}" r="{n1(rm)}" fill="{INK}" clip-path="url(#{cid})"/>')
        s.text(x, y + r + 28, f"{m:.0%} covered", INK, "middle", weight=600)
        s.text(x, y + r + 48, ("hard to notice", "a clear bite", "Badami, 613")[k], SOFT, "middle")
    return s


def f002_months(wide):
    s = Svg(720, 320) if wide else Svg(350, 340)
    l, r = (0, 720) if wide else (0, 350)
    step = (r - l) / 4
    y = 66
    s.text(0, 14, "The Moon, half a month per step" if wide else "The Moon")
    for k in range(5):
        x = l + min(max(k * step, 17), r - l - 17)
        full = k % 2 == 1
        s.dot(x, y, 15, "#f3ddb8" if full else INK, SOFT, 1)
        s.text(x if 0 < k < 4 else (0 if k == 0 else r), y + 36, "full" if full else "new", SOFT, "middle" if 0 < k < 4 else ("start" if k == 0 else "end"))
    x = l + 2 * step
    s.line(x, y + 44, x, 296, PLUM, 1.5, "4 4")
    rows = [("Months end at the new moon", 150, [(0, 2, "Shravana", ORANGE), (2, 4, "Bhadrapada", BLUE)]),
            ("Months end at the full moon", 226, [(0, 1, "Shravana", ORANGE), (1, 3, "Bhadrapada", BLUE), (3, 4, "Ashvina" if wide else "", SOFT)])]
    for title, yy, blocks in rows:
        s.rect(0, yy - 26, len(title) * 7.6, 22, PAPER)
        s.text(0, yy - 10, title, weight=600)
        for a, b, name, c in blocks:
            s.rect(l + a * step + 1, yy, (b - a) * step - 2, 30, c, 3)
            s.text(l + (a + b) / 2 * step, yy + 20, name, "#ffffff", "middle", weight=600)
    s.text(x, 316, "the eclipse", INK, "middle")
    return s


def simplify(p, tol):
    """Fewer points on a line (Douglas and Peucker)."""
    if len(p) < 3:
        return p
    keep = np.zeros(len(p), bool)
    keep[[0, -1]] = True
    stack = [(0, len(p) - 1)]
    while stack:
        a, b = stack.pop()
        if b - a < 2:
            continue
        d, q = p[b] - p[a], p[a + 1:b] - p[a]
        L = np.hypot(*d)
        h = np.abs(d[0] * q[:, 1] - d[1] * q[:, 0]) / L if L > 1e-9 else np.hypot(q[:, 0], q[:, 1])
        k = int(h.argmax())
        if h[k] > tol:
            keep[a + 1 + k] = True
            stack += [(a, a + 1 + k), (a + 1 + k, b)]
    return p[keep]


_MAPS = {}


def geography():
    if not _MAPS:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        from shadows import paths
        r = results(SHADOWS, "ranking")
        _MAPS["land"] = paths.land()
        for name, c, lon, lat, levels in (("613", r["top"][0], np.arange(60, 100.1, 0.5), np.arange(0, 40.1, 0.5), [0.5, 0.75, 0.9]),
                                          ("612", r["top"][1], np.arange(-180, 180.1, 2.0), np.arange(-60, 80.1, 2.0), [0.01])):
            dt = r["local"][c["date"]][1]["delta_t"]
            size, _ = paths.magnitude_map(c["tt"], dt, lat, lon, 2.0)
            cs = plt.contour(lon, lat, size, levels=levels)
            _, pla, plo = paths.central_line(c["tt"], dt)
            _MAPS[name] = {"lines": list(zip(levels, cs.allsegs)), "path": np.c_[plo, pla]}
            plt.close()
    return _MAPS


def one_map(s, box, view, which, tol, min_size):
    g = geography()
    l, t, r, b = box
    lon0, lat0, lon1, lat1 = view
    X = lambda p: np.c_[l + (p[:, 0] - lon0) / (lon1 - lon0) * (r - l), b - (p[:, 1] - lat0) / (lat1 - lat0) * (b - t)]
    cid = f"m{which}{s.w}"
    s.add(f'<clipPath id="{cid}"><rect x="{l}" y="{t}" width="{r - l}" height="{b - t}"/></clipPath><g clip-path="url(#{cid})">')
    s.rect(l, t, r - l, b - t, "#eef0f0")
    d = ""
    for poly in g["land"]:
        if poly[:, 0].max() < lon0 or poly[:, 0].min() > lon1 or poly[:, 1].max() < lat0 or poly[:, 1].min() > lat1:
            continue
        near = np.c_[np.clip(poly[:, 0], lon0 - 3, lon1 + 3), np.clip(poly[:, 1], lat0 - 3, lat1 + 3)]
        q = X(near)
        if np.ptp(q[:, 0]) < min_size and np.ptp(q[:, 1]) < min_size:
            continue
        q = simplify(q, tol)
        if len(q) > 3:
            d += "M" + "L".join(f"{n1(a)} {n1(c)}" for a, c in q) + "Z"
    s.add(f'<path d="{d}" fill="#ddd2c4"/>')
    for level, segs in g[which]["lines"]:
        for seg in segs:
            q = simplify(X(np.asarray(seg)), 0.4)
            s.path(q[:, 0], q[:, 1], BLUE, 1.2)
    p = X(simplify(g[which]["path"], 0.05))
    s.path(p[:, 0], p[:, 1], INK, 4)
    s.add("</g>")
    city = X(np.array([[75.68, 15.92]]))[0]
    s.dot(*city, 5, ORANGE, "#ffffff", 1.5)
    return X, city


def f002_maps(wide):
    s = Svg(720, 440) if wide else Svg(350, 830)
    b1 = (0, 42, 345, 387) if wide else (0, 30, 350, 380)
    b2 = (375, 42, 720, 387) if wide else (0, 478, 350, 778)
    s.text(b1[0], b1[1] - 14, "23 July 613: over the king's city", weight=600)
    X, c = one_map(s, b1, (60, 0, 100, 40), "613", 0.5, 3)
    s.text(c[0] + 10, c[1] - 6, "Badami", INK, weight=600)
    at = lambda lon, lat: X(np.array([[lon, lat]], float))[0]
    for lon, name in ((91.5, "90%"), (91.5, "75%"), (91.5, "50%")):
        level = int(name[:-1]) / 100
        best = None
        for lv, segs in geography()["613"]["lines"]:
            if lv != level:
                continue
            for seg in segs:
                seg = np.asarray(seg)
                k = np.abs(seg[:, 0] - lon).argmin()
                if abs(seg[k, 0] - lon) < 0.6 and (best is None or seg[k, 1] > best):
                    best = seg[k, 1]
        x, y = at(lon, best)
        s.text(x + 3, y - 6, name, INK, size=s.size - 1)
    s.text(b2[0], b2[1] - 14, "2 August 612: far away, at night here", weight=600)
    X, c = one_map(s, b2, (-150, -40, 110, 80) if not wide else (-150, -40, 110, 84), "612", 0.6, 3)
    s.text(c[0], c[1] + 20, "Badami", INK, "middle", weight=600)
    s.text(b1[0], b1[3] + 24, "Black: the dark shadow. Blue: how much of\nthe Sun was covered." if wide else "Black: the dark shadow. Blue: how much\nof the Sun was covered.", SOFT, size=13 if wide else 12)
    s.text(b2[0], b2[3] + 24, "Black: the dark shadow. Blue: the edge of\nwhere anything could be seen." if wide else "Black: the dark shadow. Blue: the edge of\nwhere anything could be seen.", SOFT, size=13 if wide else 12)
    return s


def f002_nasa(wide):
    z = np.load(SHADOWS / "cache/validation_residuals.npz")
    y, t = z["de441_solar_year"], z["de441_solar_time_s"]
    s = Svg(720, 350) if wide else Svg(350, 350)
    ax = Axes(s, (50, 40, s.w - 8, s.h - 50), (-2000, 2100), (-200, 380))
    for a, b, lim in ((-2000, 500, 180), (500, 1600, 30), (1600, 2100, 5)):
        s.rect(ax.x(a), ax.y(lim), ax.x(b) - ax.x(a), ax.y(-lim) - ax.y(lim), SHADE)
    ax.ticks([(-2000, "2000 BCE"), (0, "1"), (2000, "2000 CE")] if wide else [(-1650, "2000 BCE"), (0, "1"), (1750, "2000 CE")], [(-180, "-180"), (0, "0"), (180, "180"), (360, "360")], "year of the eclipse", "seconds of difference from NASA")
    edges = np.arange(-2000, 2101, 50)
    mid, med = [], []
    for a, b in zip(edges, edges[1:]):
        m = (y >= a) & (y < b)
        if m.any():
            mid.append((a + b) / 2)
            med.append(np.median(t[m]))
    ax.line(mid, med, c=PLUM, w=3)
    x = ax.x(613)
    s.line(x, ax.y(0) - 8, x, ax.y(100), INK, 1)
    s.text(x, ax.y(100) - 8, "613", INK, "middle", weight=600)
    s.text(ax.x(-1450 if wide else -1350), ax.y(-120), "shaded: my limit", SOFT)
    s.text(ax.x(-1150 if wide else -700), ax.y(280 if wide else 300), "outside the limit:\na failed test", INK)
    return s


def f002_honest(wide):
    r = np.array(results(SHADOWS, "blind_test")["simulated"]["as assumed"]["reliability"])
    r = r[r[:, 2] >= 10]
    s = Svg(720, 400) if wide else Svg(350, 390)
    side = 310 if wide else 288
    l = 50
    ax = Axes(s, (l, 36, l + side, 36 + side), (0.2, 1), (0.2, 1))
    ax.ticks([(v, f"{v:.0%}") for v in (0.2, 0.4, 0.6, 0.8, 1)], [(v, f"{v:.0%}") for v in (0.2, 0.4, 0.6, 0.8, 1)], "how sure the engine said it was", "how often it was right")
    ax.line([0.2, 1], [0.2, 1], c=INK, w=1, dash="4 4")
    for a, b, n in r:
        s.dot(ax.x(a), ax.y(b), 3 + math.sqrt(n) * 0.75, PLUM, PAPER, 1.5)
    s.text(ax.x(0.44), ax.y(0.60), "perfectly honest", SOFT, "middle", rotate=-45, size=s.size - 1)
    if wide:
        s.text(410, 120, "Each circle is a group of invented records.\nA bigger circle means more records.\n\nOn the dashed line, \"80% sure\" is right\n80 times in 100.\n\nBelow the line: too sure of itself.\nAbove the line: not sure enough.", INK)
    return s


def f002_answer(wide):
    d = results(SHADOWS, "ranking")
    rows = [("23 July 613", d["top"][0]["posterior"], PLUM), ("2 August 612", d["top"][1]["posterior"], BLUE), ("no eclipse fits", d["none"], SOFT), ("the other 502", d["others"], SOFT)]
    s = Svg(720, 180) if wide else Svg(350, 230)
    bars(s, rows, 150, 660 if wide else 330, 10 if wide else 28, 42 if wide else 54, 22 if wide else 18, 0.62, lambda v: f"{v:.0%}", not wide)
    return s


def f002_hinge(wide):
    d = results(SHADOWS, "ranking")
    c = np.array(d["curves"]["invisible_solar"])
    c = c[c[:, 0] <= 0.5]
    s = Svg(720, 370) if wide else Svg(350, 390)
    ax = Axes(s, (44, 40, s.w - 8, s.h - 50), (0, 0.5), (0, 0.85))
    ax.ticks([(v, f"{v:.0%}") for v in (0, 0.1, 0.2, 0.3, 0.4, 0.5)], [(0, "0%"), (0.2, "20%"), (0.4, "40%"), (0.6, "60%"), (0.8, "80%")],
             "share of records that name an eclipse nobody there could see" if wide else "records naming an unseen eclipse", "probability")
    for k, col, w in ((3, SOFT, 1.6), (2, BLUE, 2.6), (1, PLUM, 2.6)):
        ax.line(c[:, 0], c[:, k], c=col, w=w)
    s.line(ax.x(0.14), ax.t, ax.x(0.14), ax.b, INK, 1, "4 4")
    s.text(ax.x(0.14) + 7, ax.t + 6, "used here: 14%", INK)
    cross = c[np.abs(c[:, 1] - c[:, 2]).argmin()]
    s.dot(ax.x(cross[0]), ax.y(cross[1]), 5.5, INK, PAPER, 2)
    s.text(ax.x(cross[0]), ax.y(cross[1]) - 42, "they swap at 29%", INK, "middle")
    s.text(ax.x(0.49), ax.y(0.165), "23 July 613", INK, "end", weight=600)
    s.text(ax.x(0.49), ax.y(0.62 if wide else 0.63), "2 August 612", INK, "end", weight=600)
    s.text(ax.x(0.49), ax.y(0.07), "no eclipse fits", SOFT, "end")
    return s


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    chosen = sys.argv[1:]
    for fn in [f for n, f in list(globals().items()) if n.startswith(("f001_", "f002_"))]:
        name = fn.__name__[1:].replace("_", "-")
        if chosen and name not in chosen:
            continue
        for wide in (True, False):
            text = fn(wide).out()
            (OUT / f"{name}.{'wide' if wide else 'narrow'}.svg").write_text(text)
            print(f"{name:20} {'wide' if wide else 'narrow':7} {len(text) / 1024:.1f} KB")
