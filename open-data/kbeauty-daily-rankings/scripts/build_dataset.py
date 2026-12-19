#!/usr/bin/env python3
"""Build today's K-Beauty Daily Rankings CSV from the public RosyBloom Studio feed.

Source : https://mcp.rosybloomstudio.com/widget/kbeauty.json  (public, CORS *, no key)
Output : ../data/YYYY-MM-DD.csv  and  ../data/latest.csv
Requires: Python 3.8+ (stdlib only)

Usage: python3 scripts/build_dataset.py
"""
from __future__ import annotations

import csv
import json
import os
import sys
import time
import urllib.request
from datetime import datetime, timedelta, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, "..", "data"))
API = "https://mcp.rosybloomstudio.com/widget/kbeauty.json"
CATS = ["all", "skincare", "cleansing", "mask", "suncare", "base_makeup", "eye_makeup", "lip_makeup",
        "body", "hair", "nail", "perfume", "other", "inner_beauty", "baby_kids", "men",
        "beauty_device", "beauty_tools"]
CHARTS = ["bestseller", "trending"]
KST = timezone(timedelta(hours=9))
COLS = ["date", "chart", "category", "category_en", "rank", "rank_change", "is_new", "brand", "brand_ko",
        "product", "product_ko", "price_krw", "price_usd", "discount_pct", "rating", "reviews", "size",
        "url", "updated_at_utc"]


def get(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": "rosybloom-kbeauty-open-data/1.0"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.loads(r.read().decode("utf-8"))


def main() -> int:
    os.makedirs(OUT, exist_ok=True)
    rows = []
    for chart in CHARTS:
        for cat in CATS:
            last = None
            for _ in range(3):
                try:
                    d = get(f"{API}?chart={chart}&cat={cat}&limit=20")
                    break
                except Exception as e:  # retry
                    last = e
                    time.sleep(2)
            else:
                print(f"FAIL {chart}/{cat}: {last}", file=sys.stderr)
                continue
            updated = d.get("updatedAt")
            date_kst = "unknown"
            if updated:
                try:
                    date_kst = datetime.fromisoformat(updated.replace("Z", "+00:00")).astimezone(KST).strftime("%Y-%m-%d")
                except Exception:
                    pass
            for it in d.get("items", []):
                rows.append({
                    "date": date_kst, "chart": chart, "category": cat, "category_en": d.get("categoryEn", ""),
                    "rank": it.get("rank"), "rank_change": it.get("rankChange", 0),
                    "is_new": "true" if it.get("isNew") else "false",
                    "brand": it.get("brand", ""), "brand_ko": it.get("brandKo", ""),
                    "product": it.get("product", ""), "product_ko": it.get("productKo", ""),
                    "price_krw": it.get("priceKrw", ""), "price_usd": it.get("priceUsd", ""),
                    "discount_pct": it.get("discountPct", ""), "rating": it.get("rating", ""),
                    "reviews": it.get("reviews", ""), "size": it.get("size", ""),
                    "url": it.get("url", ""), "updated_at_utc": updated or "",
                })
            time.sleep(0.15)
    if not rows:
        print("no rows", file=sys.stderr)
        return 1
    dates = sorted({r["date"] for r in rows if r["date"] != "unknown"})
    stamp = dates[-1] if dates else datetime.now(KST).strftime("%Y-%m-%d")
    for name in (f"{stamp}.csv", "latest.csv"):
        with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="") as fh:
            w = csv.DictWriter(fh, fieldnames=COLS)
            w.writeheader()
            w.writerows(rows)
    print(f"wrote {stamp}.csv + latest.csv: {len(rows)} rows")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
