#!/usr/bin/env bash
# Branding for the modified (GPL-3.0) build of Hiddify
set -euo pipefail

if [ "${1:-}" = "rename-apk" ]; then
  cd build/app/outputs/flutter-apk
  for f in app-*.apk; do
    mv "$f" "alijabaltamim-${f#app-}"
  done
  exit 0
fi

RES=android/app/src/main/res

sed -i 's/android:label="Hiddify"/android:label="Ali Jabal Tamim"/g' android/app/src/main/AndroidManifest.xml
sed -i 's/applicationId "app.hiddify.com"/applicationId "com.alijabaltamim.app"/' android/app/build.gradle
grep -q 'com.alijabaltamim.app' android/app/build.gradle

# In-app title
python3 - <<'PY'
import pathlib, re
count = 0
for p in pathlib.Path("assets/translations").rglob("*.json"):
    s = p.read_text(encoding="utf-8")
    s, n = re.subn(r'("appTitle"\s*:\s*)"[^"]*"', r'\1"Ali Jabal Tamim"', s)
    if n:
        p.write_text(s, encoding="utf-8")
        count += n
print("appTitle replaced:", count)
PY

# Launcher icon
sudo apt-get update -qq
sudo apt-get install -y -qq librsvg2-bin
rm -f $RES/mipmap-anydpi*/ic_launcher.xml $RES/mipmap-anydpi*/ic_launcher_round.xml
for pair in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do
  dir=$RES/mipmap-${pair%:*}
  size=${pair#*:}
  mkdir -p $dir
  rm -f $dir/ic_launcher.webp $dir/ic_launcher_round.webp
  rsvg-convert -w $size -h $size branding/icon.svg -o $dir/ic_launcher.png
  cp $dir/ic_launcher.png $dir/ic_launcher_round.png
done
