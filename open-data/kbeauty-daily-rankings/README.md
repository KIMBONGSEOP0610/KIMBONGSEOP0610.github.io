# K-Beauty Daily Rankings — Open Dataset

Daily snapshots of **Hwahae** (화해) public ranking charts: **Best Sellers** and **Trending**
across **18 categories** — English + Korean brand and product names, KRW price with a USD
approximation, discount, rating, review count, review topics and rank movement.

- **Data page:** https://rosybloomstudio.com/open-data/kbeauty-daily-rankings/
- **Latest CSV:** https://rosybloomstudio.com/open-data/kbeauty-daily-rankings/data/latest.csv
- **Hugging Face:** https://huggingface.co/datasets/rosybloomstudio/kbeauty-daily-rankings
- **Embeddable widget:** https://rosybloomstudio.com/widget/
- **Paid API / Apify Actors / MCP:** https://rosybloomstudio.com/apis/
- **License:** CC BY 4.0 — attribution to *RosyBloom Studio* and *Hwahae* (source), link to https://rosybloomstudio.com/

> Unofficial. Not affiliated with or endorsed by Hwahae. Derived from Hwahae's publicly visible
> ranking pages (hwahae.co.kr), captured once a day from 06:00 KST. Prices and ranks change on
> the source site; data is informational, not advice.

## Files

| File | What |
|---|---|
| `data/YYYY-MM-DD.csv` | One daily snapshot (all charts, all categories) |
| `data/latest.csv` | Copy of the newest snapshot |
| `scripts/build_dataset.py` | Fetches the public JSON feed and rebuilds the CSV |

## Columns

| Column | Example | Notes |
|---|---|---|
| `date` | `2026-12-19` | Snapshot date in KST |
| `chart` | `bestseller` / `trending` | Hwahae chart |
| `category` | `all`, `skincare`, `suncare`, … | 18 categories |
| `category_en` | `All Categories` | English category label |
| `rank` | `1` | Rank within chart + category (top 20) |
| `rank_change` | `1`, `-2`, `0` | vs. the day's own `rank_delta` flag |
| `is_new` | `true` / `false` | New entry flag |
| `brand` / `brand_ko` | `AESTURA` / `에스트라` | English / Korean |
| `product` / `product_ko` | `ATOBARRIER365 Cream 80ml …` | English / Korean |
| `price_krw` | `69500` | List price shown on Hwahae |
| `price_usd` | `51.71` | Converted at the daily USD/KRW rate |
| `discount_pct` | `29` | Shown discount, if any |
| `rating` | `4.68` | Out of 5 |
| `reviews` | `19823` | Review count |
| `size` | `80ml x 3` | Volume / pack size |
| `url` | `https://www.hwahae.co.kr/goods/70740` | Source product page |
| `updated_at_utc` | `2026-12-19T08:33:58.868Z` | Snapshot time (UTC) |

## Quick start

```python
import pandas as pd

url = "https://rosybloomstudio.com/open-data/kbeauty-daily-rankings/data/latest.csv"
df = pd.read_csv(url)
print(df[(df.chart == "bestseller") & (df.category == "skincare")].head(10))
```

```bash
curl -sL https://rosybloomstudio.com/open-data/kbeauty-daily-rankings/data/latest.csv | head
```

```python
from datasets import load_dataset
ds = load_dataset("rosybloomstudio/kbeauty-daily-rankings")
```

## Citation

```
RosyBloom Studio (2026). K-Beauty Daily Rankings — Hwahae Best Sellers & Trending
(Open Dataset). https://rosybloomstudio.com/open-data/kbeauty-daily-rankings/ · CC BY 4.0
```
