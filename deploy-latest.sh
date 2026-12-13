#!/usr/bin/env bash
set -Eeuo pipefail
store_dir=/opt/commerce/selectlaptop.ir
if [[ ${1:-} != --on-server && ! -f $store_dir/store.env ]]; then
  exec ssh -o BatchMode=yes root@87.107.2.14 'bash -s -- --on-server' < "$0"
fi
cd "$store_dir"
grep -Fxq 'STORE_PROJECT_NAME=selectlaptop' store.env
grep -Fxq 'SHOP_DOMAIN=selectlaptop.ir' store.env
exec 9>.store/install.lock
flock 9
cmp -s .store/active store.lock.env || { echo 'Resolve the pending store release first.' >&2; exit 1; }
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
git clone -q --depth 1 --branch main https://github.com/amanc1361/laptopstore.git "$work/src"
revision=$(git -C "$work/src" rev-parse HEAD)
tag=selectlaptop/storefront:$revision
docker build --build-arg NODE_IMAGE=ghcr.io/amanc1361/commerce-platform-admin:v1.1.1 --label "org.opencontainers.image.revision=$revision" -t "$tag" "$work/src"
image=$(docker image inspect -f '{{.Id}}' "$tag")
compose() {
  docker compose --env-file store.env --env-file .env.db --env-file "$1" -f compose.yaml -f compose.storefront.yaml "${@:2}"
}
verify() {
  compose "$1" exec -T storefront node -e '
    (async () => {
      const manifest = await (await fetch("http://localhost:3000/api/commerce/manifest")).json();
      if (manifest.manifest.id !== "select-laptop") process.exit(1);
      const api = await fetch(process.env.COMMERCE_API_ORIGIN + "/api/v1/store-profile");
      if (!api.ok) process.exit(1);
    })().catch(() => process.exit(1))' &&
  curl -fsS --max-time 12 --resolve selectlaptop.ir:443:127.0.0.1 https://selectlaptop.ir/shop -o /dev/null
}
sed "s|^STOREFRONT_IMAGE=.*|STOREFRONT_IMAGE=$image|" store.lock.env > "$work/candidate"
grep -Fxq "STOREFRONT_IMAGE=$image" "$work/candidate"
if ! compose "$work/candidate" up --no-deps -d --wait storefront || ! verify "$work/candidate"; then
  compose store.lock.env up --no-deps -d --wait storefront
  verify store.lock.env
  echo 'Candidate failed. Previous storefront restored.' >&2
  exit 1
fi
if ! cmp -s store.lock.env "$work/candidate"; then
  cp store.lock.env .store/previous
  install -m 600 "$work/candidate" .store/lock.new
  mv .store/lock.new store.lock.env
  cp store.lock.env .store/active.new
  mv .store/active.new .store/active
fi
printf 'Deployed %s\n' "$revision"
