# Deploying Portfolio

Target: Ubuntu 24.04 VPS (shared with other personal apps; its address stays out of this public repo), domain `matthieu-mnz.fr` served through the Cloudflare Tunnel `vps-main`.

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
    HostName <VPS_ADDRESS>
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

Populate `/opt/portfolio/.env.production` from `.env.production.example` (`WEB_PORT`, `NEXT_PUBLIC_SITE_URL`, and `LEGAL_ADDRESS` and `LEGAL_PHONE` for the legal notice). The last two are required: the build stops without them. Quote values that contain spaces.

## 3. Public hostname (Cloudflare Tunnel `vps-main`)

The VPS publishes its apps through the remotely-managed Cloudflare Tunnel `vps-main`; ports 80/443 and CloudPanel are not in the path, and Cloudflare terminates HTTPS.

1. In Cloudflare DNS for `matthieu-mnz.fr`, delete the legacy Vercel `@` record (`www.matthieu-mnz.fr` CNAME to the tunnel is already created).
2. In **Cloudflare Dashboard → Networking → Tunnels → `vps-main` → Public Hostname → Add a public hostname**:
   - **Domain:** `matthieu-mnz.fr` → **Service:** `HTTP` `127.0.0.1:3600`
   - **Subdomain:** `www`, **Domain:** `matthieu-mnz.fr` → **Service:** `HTTP` `127.0.0.1:3600`

Cloudflare automatically pushes the new tunnel configuration to `cloudflared` on the VPS and creates the `@` DNS record.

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
