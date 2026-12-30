#!/bin/zsh
# Read-only cutover check: fetches every sitemap URL (and a set of redirect /
# 404 probes) from www.mynutririse.com twice — pinned to Vercel and pinned to
# Cloudflare's edge — and compares what a visitor and a crawler would see.
# Pinning (curl --resolve) means it works whatever public DNS says, so it can
# test the production Worker BEFORE www is proxied, and Vercel AFTER.
#
#   zsh scripts/cloudflare/edge-parity.sh            # summary + differences
#   CF_EDGE=188.114.96.6 zsh …   # or CF_WORKERS_HOST=mynutririse-site.<sub>.workers.dev
#   VERCEL=216.198.79.1 zsh …    # override the Vercel pin (default: resolved)
#   REF=local zsh …   # compare the edge with the SAME build served locally
#                     # (`npx next start -p 3100`), instead of with Vercel.
#                     # Use this for the cutover: Vercel serves an older build.
#
# Exit 0 only when nothing differs. Changes nothing anywhere.

UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131 MyNutriRise-cutover-check"
HOST=www.mynutririse.com
# Any Cloudflare edge address serves the zone. Default: resolve the preview
# Worker's workers.dev host, given as CF_WORKERS_HOST (kept out of the repo).
CF_EDGE=${CF_EDGE:-$([[ -n $CF_WORKERS_HOST ]] && curl -s "https://dns.google/resolve?name=$CF_WORKERS_HOST&type=A" | python3 -I -c "import sys,json;print(json.load(sys.stdin)['Answer'][0]['data'])" 2>/dev/null)}
VERCEL=${VERCEL:-$(curl -s "https://dns.google/resolve?name=d06420e3dc9be2c7.vercel-dns-017.com&type=A" | python3 -I -c "import sys,json;print(json.load(sys.stdin)['Answer'][0]['data'])" 2>/dev/null)}
[[ -z $CF_EDGE || -z $VERCEL ]] && { echo "set CF_EDGE (a Cloudflare edge IP) or CF_WORKERS_HOST; could not resolve pin IPs"; exit 2; }
echo "Vercel pin: $VERCEL   Cloudflare edge pin: $CF_EDGE"

probe() { # $1 ip (or "local"), $2 path -> one normalised line
  local h b
  if [[ $1 == local ]]; then
    h=$(curl -s -m 25 -A "$UA" -D - -o /tmp/edge-parity-body.$$ "http://localhost:3100$2" | tr -d '\r' | sed 's#http://localhost:3100##')
  else
    h=$(curl -s -m 25 -A "$UA" --resolve $HOST:443:$1 -D - -o /tmp/edge-parity-body.$$ "https://$HOST$2" | tr -d '\r')
  fi
  b=$(cat /tmp/edge-parity-body.$$)
  print -r -- "$(print -r -- $h | awk 'NR==1{print $2}') \
loc=$(print -r -- $h | grep -i '^location:' | sed 's/^[^:]*: //;s#https://www.mynutririse.com##') \
xrobots=$(print -r -- $h | grep -i '^x-robots-tag:' | sed 's/^[^:]*: //') \
hsts=$([[ $1 == local ]] && echo n/a || print -r -- $h | grep -ic '^strict-transport-security: max-age=63072000') \
title=$(print -r -- $b | grep -o '<title>[^<]*' | head -1 | md5 -q | cut -c1-8) \
desc=$(print -r -- $b | grep -o '<meta name="description" content="[^"]*"' | head -1 | md5 -q | cut -c1-8) \
canon=$(print -r -- $b | grep -o '<link rel="canonical" href="[^"]*"' | head -1 | sed 's/.*href=//') \
robots=$(print -r -- $b | grep -o '<meta name="robots" content="[^"]*"' | tr '\n' ',')"
}

REFIP=$VERCEL; [[ $REF == local ]] && REFIP=local
[[ $REF == local ]] && echo "reference: local build at http://localhost:3100 (HSTS not compared: added by the host, checked on the edge below)"
paths=($( { [[ $REF == local ]] && curl -s -m 25 http://localhost:3100/sitemap.xml || curl -s -m 25 -A "$UA" --resolve $HOST:443:$VERCEL "https://$HOST/sitemap.xml"; } | grep -o '<loc>[^<]*' | sed 's#<loc>https://www.mynutririse.com##; s#^$#/#'))
paths+=(/en /en/about /about/ /ar/ /nope /ar/nope /de/muscle-gain-app "/embed/tools/bmi-calculator?lang=ar" /robots.txt /sitemap.xml)
echo "checking ${#paths} paths…"
diffs=0
for p in $paths; do
  a=$(probe $REFIP "${p:-/}"); c=$(probe $CF_EDGE "${p:-/}")
  [[ $REF == local ]] && c=$(print -r -- $c | sed 's/hsts=[0-9]/hsts=n\/a/')
  if [[ $a != $c ]]; then
    diffs=$((diffs+1)); echo "DIFF ${p:-/}"; echo "   vercel: $a"; echo "   edge:   $c"
  fi
done
rm -f /tmp/edge-parity-body.$$
[[ $REF == local ]] && echo "edge HSTS on /: $(curl -sI -m 20 -A "$UA" --resolve $HOST:443:$CF_EDGE https://$HOST/ | tr -d '\r' | grep -i '^strict-transport-security' || echo MISSING)"
echo "${#paths} paths, $diffs differences"
exit $(( diffs > 0 ))
