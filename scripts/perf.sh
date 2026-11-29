#!/usr/bin/env bash
# Usage: scripts/perf.sh <label>   (expects `pnpm start` serving on :3100)
set -euo pipefail
LABEL=${1:-run}
OUT=/tmp/perf/$LABEL
mkdir -p "$OUT"
export CHROME_PATH=${CHROME_PATH:-/usr/bin/chromium}
for page in / /team /about /services /work; do
  name=$(echo "$page" | tr '/' '_'); name=${name:-_}
  npx -y lighthouse@12 "http://localhost:3100$page" --quiet --only-categories=performance \
    --form-factor=mobile --throttling-method=simulate \
    --chrome-flags="--headless=new --no-sandbox --disable-gpu" \
    --output=json --output-path="$OUT/$name.json" >/dev/null 2>&1 || echo "fail $page"
  node -e '
    const r=require(process.argv[1]);const a=r.audits;
    console.log(process.argv[2].padEnd(10), "score", Math.round(r.categories.performance.score*100),
      "LCP", a["largest-contentful-paint"].displayValue, "TBT", a["total-blocking-time"].displayValue,
      "CLS", a["cumulative-layout-shift"].displayValue, "JS", Math.round((a["total-byte-weight"].numericValue)/1024)+"KB total");
  ' "$OUT/$name.json" "$page"
done
