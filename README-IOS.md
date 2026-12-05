# 句乐派 iOS App（IPA）打包说明

本项目已集成 **Capacitor 6**，把网页应用打包成 iOS 原生壳（WebView），App 内加载线上站点，直接复用已上线的全部后端能力（B 站视频导入、视频播放、本地语音评测、AI 讲解）。

> **重要前提**：IPA 的编译（`xcodebuild`）**只能在 macOS 上完成**，Linux / Windows 无法产出 `.ipa`。签名可以不管（用 ad-hoc 无签名），但"编译"这步必须有 Mac 或云端 macOS。

---

## 已经做好的准备工作（无需你再改）

| 项目 | 状态 |
|---|---|
| Capacitor 集成、iOS 原生工程 `ios/` | ✅ 已生成 |
| 品牌 App 图标（紫粉渐变 + 对话气泡 + 对勾） | ✅ 已生成 |
| App 名称「句乐派」、Bundle ID `com.julebu.sentencequest` | ✅ 已配置 |
| 麦克风权限（`NSMicrophoneUsageDescription`） | ✅ 已配置，口语录音可用 |
| 网络 ATS 放行 | ✅ 已配置 |
| `sharecode` 持久化（App 路由跳转后 API 不断线） | ✅ 已适配 |
| **App 版腾讯云 ASR 接入**（API 设置里启用后生效） | ✅ 已实现 |
| 网页版识别模式 | ✅ **完全不变**，仍走本地 faster-whisper |

---

## 方案 A：在 Mac 上一键打包（最直接）

1. 把整个 `julebu-clone` 项目拷到 Mac 上。
2. 安装 [Xcode](https://apps.apple.com/app/xcode/id497799835)（App Store，首次启动约几分钟）和 CocoaPods（`sudo gem install cocoapods`）。
3. 终端进入项目根目录，执行：

   ```bash
   bash ios-build/build-ipa.sh
   ```

4. 脚本自动完成：`pnpm build` → `cap sync ios` → `pod install` → 归档 → 导出，最终产出：

   ```
   ios-build/句乐派.ipa
   ```

5. 用 **AltStore / Sideloadly / 爱思助手** 自签名安装到 iPhone，或拖进 Xcode → Devices 安装到测试机。

---

## 方案 B：GitHub Actions 云端打包（没有 Mac 也能出 IPA）

利用 GitHub 免费提供的 macOS 机器在云端编译，本地不需要 Mac。

1. 在 GitHub 新建一个仓库，把项目代码推上去。
2. 进入仓库 → **Actions** → 找到 `Build iOS IPA` → 点击 **Run workflow**（或打一个 `ios-` 开头的 tag 推送）。
3. 等待几分钟，构建完成后在本次运行的 **Artifacts** 里下载 `句乐派-IPA`。
4. 同样用 AltStore / 爱思助手等自签名安装。

> workflow 文件已写好：`.github/workflows/build-ios.yml`，采用 ad-hoc 无签名导出，无需开发者账号。

---

## 关于签名（你说不用管）

脚本默认 **ad-hoc 本地签名 / 无签名导出**，不需要 Apple 开发者账号（$99/年）。产出的 IPA 可以：

- 用 AltStore / Sideloadly / 爱思助手自签名安装（免费，7 天后需重签）；
- 若你有开发者账号，设置 `export TEAM_ID=你的团队ID` 再跑脚本，可生成有效期更长的签名包。

---

## App 版腾讯云 ASR（可选）

App 内顶栏「API 设置」里填入腾讯云 ASR 凭证（SecretId / SecretKey / AppId），打开「在 App 版启用腾讯云识别」开关并保存：

- **网页版**：不受影响，始终用本地 faster-whisper 识别分析；
- **App 版**：录音后由服务端用你的凭证调用腾讯云一句话识别，再把结果走**同一套逐词绿红比对逻辑**，因此着色/评分与网页版一致。凭证只在服务端用于签名，不写入前端代码。

不填凭证也完全可用——App 版会自动回退到本地识别。

---

## 目录说明

```
ios-build/
├── build-ipa.sh            # Mac 上一键打包脚本
└── ExportOptions.plist     # IPA 导出配置（ad-hoc）
.github/workflows/
└── build-ios.yml           # GitHub Actions 云端构建
ios/                        # Capacitor 生成的 iOS 原生工程
capacitor.config.json       # Capacitor 配置（server.url 指向线上）
```
