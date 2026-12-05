#!/usr/bin/env bash
# ============================================================
#  句乐派 iOS 一键打包脚本（在 macOS 上运行）
#  产出：ios-build/句乐派.ipa （ad-hoc 无签名，可侧载）
#  用法：在 Mac 终端进入项目根目录，执行  bash ios-build/build-ipa.sh
# ============================================================
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
IOS_APP="$ROOT/ios/App"
OUTDIR="$ROOT/ios-build"
IPA_OUT="$OUTDIR/句乐派.ipa"
ARCHIVE="$OUTDIR/App.xcarchive"
TEAM_ID="${TEAM_ID:-}"   # 有 Apple 开发者账号可设置：export TEAM_ID=XXXXXXXXXX

echo "==> [1/6] 检查 macOS 构建环境"
if [[ "$(uname)" != "Darwin" ]]; then
  echo "错误：本脚本必须在 macOS 上运行（当前 $(uname)）。IPA 无法在 Linux/Windows 编译。"
  echo "可选方案：把整个项目传到 Mac，或用 GitHub Actions 云端构建（见 README-IOS.md）。"
  exit 1
fi
command -v xcodebuild >/dev/null || { echo "错误：未安装 Xcode / xcodebuild。请从 App Store 安装 Xcode 并运行一次。"; exit 1; }
command -v pod >/dev/null || echo "提示：未找到 CocoaPods，将尝试用 gem 安装。"

echo "==> [2/6] 安装前端依赖并重新构建 Web 资源"
if command -v pnpm >/dev/null; then pnpm install && pnpm build; else npm install && npm run build; fi
npx cap sync ios

echo "==> [3/6] 安装 CocoaPods 依赖"
if ! command -v pod >/dev/null; then
  gem install cocoapods --no-document
fi
cd "$IOS_APP"
pod install --repo-update

echo "==> [4/6] 归档（Release，ad-hoc 无签名）"
cd "$ROOT"
rm -rf "$ARCHIVE"
if [[ -n "$TEAM_ID" ]]; then
  xcodebuild -workspace "$IOS_APP/App.xcworkspace" -scheme App \
    -configuration Release -archivePath "$ARCHIVE" \
    -allowProvisioningUpdates DEVELOPMENT_TEAM="$TEAM_ID" archive
else
  # 无开发者账号：使用 ad-hoc 本地签名（Signing=AdHoc），无需团队 ID
  xcodebuild -workspace "$IOS_APP/App.xcworkspace" -scheme App \
    -configuration Release -archivePath "$ARCHIVE" \
    CODE_SIGN_STYLE=Automatic CODE_SIGNING_ALLOWED=YES \
    DEVELOPMENT_TEAM="" archive
fi

echo "==> [5/6] 导出 IPA"
# 若上面的 ad-hoc 归档因签名失败，改用无签名导出作为兜底
python3 - "$OUTDIR/ExportOptions.plist" "$TEAM_ID" <<'PY'
import sys, plistlib
p, team = sys.argv[1], sys.argv[2]
with open(p,'rb') as f: d = plistlib.load(f)
if team: d['teamID'] = team
with open(p,'wb') as f: plistlib.dump(d, f)
PY
rm -rf "$OUTDIR/IPA"
xcodebuild -exportArchive -archivePath "$ARCHIVE" \
  -exportOptionsPlist "$OUTDIR/ExportOptions.plist" \
  -exportPath "$OUTDIR/IPA" -allowProvisioningUpdates

echo "==> [6/6] 整理产物"
cp "$OUTDIR"/IPA/*.ipa "$IPA_OUT"
echo ""
echo "✅ 完成！IPA 已生成："
echo "   $IPA_OUT"
echo ""
echo "安装方式：AltStore / Sideloadly / 爱思助手 自签名安装，或拖入 Xcode Devices 安装到测试机。"
