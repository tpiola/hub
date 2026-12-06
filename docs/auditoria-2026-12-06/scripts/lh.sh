#!/bin/bash
# usage: lh.sh name url
export CHROME_PATH=/opt/pw-browsers/chromium-1248/chrome-linux64/chrome
out=/home/claude/rv-ops/auditoria
for mode in mobile desktop; do
  extra=""; [ $mode = desktop ] && extra="--preset=desktop"
  timeout 180 lighthouse "$2" --quiet --only-categories=performance,accessibility,best-practices,seo $extra --output=json --output-path=$out/$1-$mode.json --chrome-flags="--headless=new --no-sandbox --disable-dev-shm-usage" >/dev/null 2>&1
  python3 - "$out/$1-$mode.json" "$1" "$mode" <<'PY'
import json,sys
try: d=json.load(open(sys.argv[1]))
except Exception as e: print(sys.argv[2],sys.argv[3],"FALHOU",e); sys.exit()
c=d['categories']; a=d['audits']
s=lambda k: round((c[k]['score'] or 0)*100)
print(f"{sys.argv[2]} {sys.argv[3]}: P{s('performance')} A{s('accessibility')} BP{s('best-practices')} SEO{s('seo')} | LCP {a['largest-contentful-paint']['displayValue']} CLS {a['cumulative-layout-shift']['displayValue']} TBT {a['total-blocking-time']['displayValue']}")
PY
done
