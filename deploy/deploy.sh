#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=ubuntu@waywise.tech
KEY="$HOME/.ssh/waywise_ed25519"
ALIAS=$(python3 -c 'import socket; print(socket.gethostbyname("waywise.tech"))')
SSH=(ssh -i "$KEY" -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes -o "HostKeyAlias=$ALIAS" "$HOST")
export RSYNC_RSH="ssh -i $KEY -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes -o HostKeyAlias=$ALIAS"
node scripts/build.mjs
npm test
"${SSH[@]}" 'sudo mkdir -p /srv/eatwise/app /srv/eatwise/backup; if sudo test -f /srv/eatwise/app/deploy/server.mjs; then sudo tar -czf /srv/eatwise/backup/before-deploy.tgz --exclude=.env --exclude=data -C /srv/eatwise/app .; fi'
rsync -az --rsync-path='sudo rsync' --exclude='.git/' --exclude='.env' --exclude='data/' --exclude='node_modules/' ./ "$HOST:/srv/eatwise/app/"
"${SSH[@]}" 'sudo bash /srv/eatwise/app/deploy/setup.sh; sudo systemctl reset-failed eatwise; sudo systemctl restart eatwise; for n in $(seq 1 15); do curl -fsS http://127.0.0.1:8810/api/status && exit 0; sleep 1; done; exit 1'
