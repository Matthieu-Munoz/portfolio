# Deploying Portfolio

Target: Ubuntu 24.04 VPS `51.77.145.211` (shared with other personal apps), domain `matthieu-mnz.fr` served through the Cloudflare Tunnel `vps-main`.

## 1. Deploy user and SSH access (once)

Portfolio runs under a dedicated unprivileged user `portfolio-deploy`: no `sudo`, owns `/opt/portfolio`, and is in the `docker` group.

On your Mac:

```bash
ssh-keygen -t ed25519 -f ~/.ssh/portfolio_vps -C "portfolio-deploy" -N ""
cat ~/.ssh/portfolio_vps.pub
```

```sshconfig
# ~/.ssh/config
Host portfolio-vps
    HostName 51.77.145.211
    User portfolio-deploy
    IdentityFile ~/.ssh/portfolio_vps
    IdentitiesOnly yes
```

On the VPS, as a `sudo` user (`ubuntu`):

```bash
sudo adduser --disabled-password --gecos "Portfolio deploy" portfolio-deploy
sudo usermod -aG docker portfolio-deploy
sudo install -d -m 700 -o portfolio-deploy -g portfolio-deploy /home/portfolio-deploy/.ssh
echo 'PASTE_PUBLIC_KEY_HERE' | sudo tee /home/portfolio-deploy/.ssh/authorized_keys >/dev/null
sudo chown portfolio-deploy:portfolio-deploy /home/portfolio-deploy/.ssh/authorized_keys
sudo chmod 600 /home/portfolio-deploy/.ssh/authorized_keys
sudo install -d -o portfolio-deploy -g portfolio-deploy /opt/portfolio
```

## 2. App setup (once)

```bash
ssh portfolio-vps 'bash -s' < deploy/setup-vps.sh
```

Populate `/opt/portfolio/.env.production` with `WEB_PORT=3600` and the `NEXT_PUBLIC_*` keys (Mapbox, EmailJS, Fullpage).

## 3. Public hostname (Cloudflare Tunnel `vps-main`)

The VPS runs `cloudflared` locally using `/etc/cloudflared/config.yml` (`tunnel: vps-main`, ID `056fa8f2-c8ed-468e-bd7a-190f77724858`).

1. Ensure `/etc/cloudflared/config.yml` includes ingress entries above the catch-all `http_status:404`:

```yaml
- hostname: matthieu-mnz.fr
  service: http://127.0.0.1:3600
- hostname: www.matthieu-mnz.fr
  service: http://127.0.0.1:3600
```

Then reload `cloudflared`:

```bash
sudo systemctl restart cloudflared
```

2. In Cloudflare DNS for `matthieu-mnz.fr`:
   - Point `@` (`matthieu-mnz.fr`) and `www` (`www.matthieu-mnz.fr`) proxied `CNAME` records to `056fa8f2-c8ed-468e-bd7a-190f77724858.cfargotunnel.com` (replacing the legacy Vercel DNS records).

## 4. Deploy

```bash
git push origin main
./deploy/deploy.sh
```

Each deploy:

1. Verifies your working tree is clean and `HEAD` matches `origin/main`.
2. Tags the currently healthy `portfolio-web` container image as `portfolio-web:previous`.
3. Builds the new Next.js standalone image while the running container continues serving traffic.
4. Swaps the container and waits for `/api/health` to report `healthy`.

## 5. Rollback

To roll back a deploy immediately on the VPS from `/opt/portfolio`:

```bash
docker image inspect --format '{{range .Config.Env}}{{println .}}{{end}}' portfolio-web:previous | grep APP_VERSION
docker tag portfolio-web:previous portfolio-web:latest
docker compose -f compose.prod.yml --env-file .env.production up -d --no-build web
```
