# 把项目推到 GitHub（照着做即可）

## 为什么要 Token，不能用密码？

GitHub 从 2021 年起就**禁止用账号密码推送代码**，必须用「个人访问令牌（Token）」代替密码。
所以不是项目的问题，是 GitHub 的规定——谁都一样。

---

## 第一步：拿到 Token（一次性，约 2 分钟）

1. 浏览器打开：https://github.com/settings/tokens
2. 点右上角 **Generate new token** → 选 **Generate new token (classic)**
3. 按下面填：
   - **Note（备注）**：随便写，比如 `ios-build`
   - **Expiration（有效期）**：选 `No expiration`（永不过期，省得以后再弄）
   - **勾选权限**：只勾 **`repo`** 这一项（展开后把里面全勾上即可）
4. 拉到最底部点 **Generate token**
5. **立刻复制那串以 `ghp_` 开头的字符**（页面刷新后就看不到了）

---

## 第二步：推送（复制粘贴命令）

1. 先下载本仓库打包好的 `julebu-repo-ready.tar.gz`，在你电脑上解压并进入：
   ```bash
   tar xzf julebu-repo-ready.tar.gz
   cd julebu-clone
   ```

2. 在 GitHub 网页**新建一个空仓库**（名字比如 `julebu-ios`，其余都不填、不勾任何选项）。

3. 依次执行下面命令（把 `你的用户名` 和 `仓库名` 换成你自己的）：

   ```bash
   git remote add origin https://github.com/你的用户名/仓库名.git
   git branch -M main
   git push -u origin main
   ```

4. 弹出登录框时：
   - **Username**：填你的 GitHub 手机号/邮箱 `18580217532`
   - **Password**：**粘贴第一步拿到的 `ghp_...` Token**（不是你的登录密码！）

推送完成后，代码就上去了。

---

## 第三步：云端生成 IPA

1. 打开你的仓库页面 → 点顶部 **Actions** 标签
2. 左侧选 **Build iOS IPA** → 点右边 **Run workflow** → 再点绿色 **Run workflow** 按钮
3. 等 5～10 分钟，跑完后点进这次任务，页面最下方 **Artifacts** 处下载 `句乐派-IPA`
4. 解压得到 `.ipa`，用爱思助手/AltStore 安装到手机

以后每次改了代码，只要 `git push` 一下，再手动点一次 Run workflow 就会重新生成 IPA。
