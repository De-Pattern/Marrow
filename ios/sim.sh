#!/usr/bin/env bash
# The app started on a simulated iPhone: it opens a voice on its face, holds a key, sends a file and says every five seconds how things stand (-marrowTest). What it
# said and pictures go to build/ios/shots. A simulator shows that the app starts and that sound is worked out, not how fast a phone is or what it sounds like.
set -uo pipefail
cd "$(dirname "$0")/.."
OUT=build/ios SH=build/ios/shots ID=io.github.depattern.marrow; mkdir -p "$SH"
DEV="$(xcrun simctl list devices available -j | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const d=JSON.parse(s).devices,all=[];for(const k of Object.keys(d).sort())if(/iOS/.test(k))for(const v of d[k])if(/^iPhone/.test(v.name))all.push([k,v]);const p=all.filter(a=>/iPhone 1[5-9]( Pro)?$/.test(a[1].name)).pop()||all.pop();console.log(p?p[1].udid+' '+p[1].name+' '+p[0].split('.').pop():'')})")"
echo "simulator: $DEV" | tee "$SH/log.txt"; U="${DEV%% *}"; [ -n "$U" ] || { echo "no simulated iPhone here" | tee -a "$SH/log.txt"; exit 1; }
xcrun simctl boot "$U"; xcrun simctl bootstatus "$U" -b > /dev/null 2>&1
xcrun simctl install "$U" "$OUT/sim/Marrow.app" 2>&1 | tee -a "$SH/log.txt"
xcrun simctl launch "$U" "$ID" -marrowTest 2>&1 | tee -a "$SH/log.txt"
DATA=""; OK=1
for i in $(seq 1 24); do sleep 10
  [ -n "$DATA" ] || DATA="$(xcrun simctl get_app_container "$U" "$ID" data 2>/dev/null || true)"
  L="$DATA/Documents/marrow-log.txt"
  if [ "$i" = 1 ] || [ "$i" = 3 ]; then xcrun simctl io "$U" screenshot "$SH/at-$((i * 10))s.png" > /dev/null 2>&1; fi
  if [ -f "$L" ] && grep -q '"worker":"' "$L" && grep -qE '"loudest":(0\.0[2-9]|0\.[1-9]|1)' "$L" && grep -q '^kept ' "$L" && grep -q '^zoom asked 2.00, is 1.00' "$L"; then OK=0; sleep 3; break; fi
done
xcrun simctl io "$U" screenshot "$SH/end.png" > /dev/null 2>&1
[ -f "$L" ] && { grep -v '^test ' "$L" | head -60; grep '^test ' "$L" | tail -4; } | tee -a "$SH/log.txt"
ls -l "$DATA/Documents" 2>/dev/null | tee -a "$SH/log.txt"
[ "$OK" = 0 ] && echo "PASSED: a voice sounded in the app, a file from the page reached its documents and the page kept its size" | tee -a "$SH/log.txt" || echo "FAILED: no sound, no worker answer, no file or a page that grew within four minutes" | tee -a "$SH/log.txt"
exit "$OK"
