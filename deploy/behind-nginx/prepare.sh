#!/bin/sh
# Adjusts a fresh installation (written with --no-start) to sit behind nginx. Run once: sudo sh prepare.sh
# "rayno-install upgrade" only changes the version, so these edits stay.
set -eu
cd /opt/rayno

if grep -q 'auto_https off' Caddyfile; then
  echo "Already prepared."
  exit 0
fi

# Reachable from this server only; Docker would otherwise publish past the firewall.
sed -i 's/^HTTP_PORT=.*/HTTP_PORT=127.0.0.1:8080/; s/^HTTPS_PORT=.*/HTTPS_PORT=127.0.0.1:8443/' .env

# nginx and Caddy: two proxies in front of the API.
sed -i 's/^RAYNO_TRUST_PROXY=.*/RAYNO_TRUST_PROXY=2/' api.env

# nginx holds the certificates, so Caddy serves plain HTTP and believes the address nginx sends.
sed -i -E '/^[a-z0-9].*\{$/ { s/^/http:\/\//; s/, /, http:\/\//g }' Caddyfile
sed -i 's/not remote_ip /not client_ip /; s/{remote_host}/{client_ip}/' Caddyfile
printf '{\n\tauto_https off\n\tservers {\n\t\ttrusted_proxies static private_ranges\n\t}\n}\n\n' | cat - Caddyfile > Caddyfile.new
cat Caddyfile.new > Caddyfile
rm Caddyfile.new

# Caddy no longer has HTTPS, so the API must reach storage.<domain> through public DNS and nginx.
sed -i '/^    networks:$/,/^          - storage\./d' compose.yml

docker compose config --quiet
docker compose run --rm --no-deps caddy caddy validate --config /etc/caddy/Caddyfile
echo "Ready. Start with: docker compose up -d --wait"
