#!/bin/bash
set -euo pipefail
id eatwise >/dev/null 2>&1 || useradd --system --home-dir /srv/eatwise --shell /usr/sbin/nologin eatwise
mkdir -p /srv/eatwise/data /srv/eatwise/backup
chown -R eatwise:eatwise /srv/eatwise
chmod 750 /srv/eatwise /srv/eatwise/data
install -m644 /srv/eatwise/app/deploy/eatwise.service /etc/systemd/system/eatwise.service
install -m644 /srv/eatwise/app/deploy/eatwise.caddy /etc/caddy/eatwise.caddy
cp /etc/caddy/Caddyfile /srv/eatwise/backup/Caddyfile.before-eatwise
if ! grep -q '^import eatwise.caddy$' /etc/caddy/Caddyfile; then printf '\nimport eatwise.caddy\n' >> /etc/caddy/Caddyfile; fi
if ! caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1; then sed -i '/^import eatwise.caddy$/d' /etc/caddy/Caddyfile; exit 1; fi
systemctl daemon-reload
systemctl enable --now eatwise
systemctl reload caddy
