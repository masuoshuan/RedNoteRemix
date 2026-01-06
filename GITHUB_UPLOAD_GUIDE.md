# GitHub 上传指南

## 当前状态

✅ 项目已完成开发
✅ 所有文件已提交到本地 Git 仓库
✅ 远程仓库已配置：`https://github.com/masuoshuan/RedNoteRemix.git`
⏳ 需要推送到 GitHub

## 方法 1：使用 GitHub Personal Access Token（推荐）

### 步骤 1：创建 Personal Access Token

1. 访问 GitHub Settings：https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 填写信息：
   - Note: `RedNoteRemix Upload`
   - Expiration: 选择过期时间（建议 90 days）
   - 勾选权限：
     - ✅ `repo` (完整的仓库访问权限)
4. 点击 "Generate token"
5. **重要**：复制生成的 token（格式类似：`ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`）

### 步骤 2：在 GitHub 上创建仓库（如果还没有）

1. 访问：https://github.com/new
2. 填写信息：
   - Repository name: `RedNoteRemix`
   - Description: `一个 Chrome 浏览器扩展插件，帮助创作者在浏览小红书网页版时，一键提取爆款笔记的写作结构和风格，生成高质量的种草文案`
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
3. 点击 "Create repository"

### 步骤 3：推送代码

在终端中执行：

```bash
cd ~/mywork/RedNoteRemix/rednote-remix
git push -u origin main
```

当提示输入用户名和密码时：
- Username: `masuoshuan`
- Password: **粘贴你的 Personal Access Token**（不是 GitHub 密码！）

## 方法 2：使用 GitHub CLI（gh）

如果你安装了 GitHub CLI：

```bash
# 登录
gh auth login

# 推送
cd ~/mywork/RedNoteRemix/rednote-remix
git push -u origin main
```

## 方法 3：使用 GitHub Desktop

1. 下载并安装 GitHub Desktop：https://desktop.github.com/
2. 打开 GitHub Desktop
3. 登录你的 GitHub 账号
4. File → Add Local Repository
5. 选择路径：`~/mywork/RedNoteRemix/rednote-remix`
6. 点击 "Publish repository"
7. 选择 Public 或 Private
8. 点击 "Publish Repository"

## 方法 4：配置 SSH Key（长期方案）

### 生成 SSH Key

```bash
# 生成新的 SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# 按 Enter 使用默认路径
# 可以设置密码或直接按 Enter

# 启动 ssh-agent
eval "$(ssh-agent -s)"

# 添加 SSH key
ssh-add ~/.ssh/id_ed25519

# 复制公钥到剪贴板
cat ~/.ssh/id_ed25519.pub
```

### 添加 SSH Key 到 GitHub

1. 访问：https://github.com/settings/keys
2. 点击 "New SSH key"
3. Title: `MacBook Pro` (或其他描述)
4. Key: 粘贴刚才复制的公钥内容
5. 点击 "Add SSH key"

### 更改远程 URL 并推送

```bash
cd ~/mywork/RedNoteRemix/rednote-remix
git remote set-url origin git@github.com:masuoshuan/RedNoteRemix.git
git push -u origin main
```

## 验证上传成功

上传成功后，访问：
https://github.com/masuoshuan/RedNoteRemix

你应该能看到：
- ✅ README.md 显示项目介绍
- ✅ 所有源代码文件
- ✅ 文档文件（QUICK_START.md, TROUBLESHOOTING.md 等）
- ✅ 最新的 commit 信息

## 常见问题

### Q: 提示 "repository not found"
A: 确保你已经在 GitHub 上创建了仓库，仓库名称为 `RedNoteRemix`

### Q: 提示 "authentication failed"
A: 
- 如果使用 HTTPS：确保使用 Personal Access Token 而不是密码
- 如果使用 SSH：确保 SSH key 已正确添加到 GitHub

### Q: 网络连接问题
A: 
- 检查网络连接
- 尝试使用 VPN
- 使用 GitHub Desktop 作为替代方案

### Q: 推送速度很慢
A: 
- 这是正常的，项目包含 node_modules 和 build 文件
- 可以考虑添加 .gitignore 排除这些文件

## 后续操作

上传成功后，你可以：

1. **添加 .gitignore**（推荐）：
```bash
echo "node_modules/" >> .gitignore
echo "build/" >> .gitignore
echo ".plasmo/" >> .gitignore
echo "*.log" >> .gitignore
git add .gitignore
git commit -m "chore: Add .gitignore"
git push
```

2. **添加 GitHub Topics**：
   - 访问仓库页面
   - 点击设置图标（齿轮）
   - 添加 topics：`chrome-extension`, `xiaohongshu`, `ai`, `plasmo`, `react`, `typescript`

3. **启用 GitHub Pages**（可选）：
   - Settings → Pages
   - 可以用来展示项目文档

4. **添加 License**：
   - 在仓库页面点击 "Add file" → "Create new file"
   - 文件名：`LICENSE`
   - 选择 MIT License 模板

## 需要帮助？

如果遇到问题，可以：
1. 查看 GitHub 文档：https://docs.github.com/
2. 检查错误信息并搜索解决方案
3. 使用 GitHub Desktop 作为图形化替代方案

