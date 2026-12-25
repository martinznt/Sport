#!/usr/bin/env bash
# Installe le navigateur de test sur une machine de GitHub : ci-navigateur.sh <chromium|firefox|webkit> [secondes par essai]
# 25/12 : un miroir lent laissait « apt-get » figé ; il survivait à l'essai coupé, gardait son verrou, et les essais suivants
# échouaient tous. Maintenant : un téléchargement figé 30 s est repris, et l'apt-get resté seul est arrêté avant de recommencer.
set -u
moteur="$1"; duree="${2:-400}"
printf '%s\n' 'DPkg::Lock::Timeout "240";' 'Acquire::Retries "5";' 'Acquire::http::Timeout "30";' 'Acquire::https::Timeout "30";' \
  | sudo tee /etc/apt/apt.conf.d/99-attendre-verrou > /dev/null
for i in 1 2 3; do
  if timeout -k 15 "$duree" npx --no-install playwright install --with-deps "$moteur"; then exit 0; fi
  echo "::warning title=Navigateur de test::installation interrompue ou en échec (essai $i/3)"
  sudo pkill -x apt-get || true
  sleep 10
  sudo pkill -9 -x apt-get || true
  sudo dpkg --configure -a || true
done
exit 1
