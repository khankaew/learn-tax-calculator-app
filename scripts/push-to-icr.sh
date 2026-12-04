#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/05-docker-icr-push"

if [[ -z "${SN_ICR_NAMESPACE:-}" ]]; then
  echo "Set SN_ICR_NAMESPACE (IBM Skills Network lab) or export ICR_NAMESPACE." >&2
  exit 1
fi

IMAGE="us.icr.io/${SN_ICR_NAMESPACE}/tax-calculator"
{
  echo "\$ ibmcloud cr login"
  ibmcloud cr login
  echo "\$ docker tag tax-calculator ${IMAGE}"
  docker tag tax-calculator "${IMAGE}"
  echo "\$ docker push ${IMAGE}"
  docker push "${IMAGE}"
} 2>&1 | tee "$OUT"

echo "Saved: $OUT"