# 部署指南

## 构建生产版本

### 1. 安装依赖

```bash
pnpm install
```

### 2. 构建扩展

```bash
pnpm build
```

构建产物位于 `build/chrome-mv3-prod/` 目录。

## 在 Chrome 中加载扩展

### 开发模式（推荐用于测试）

1. 启动开发服务器：
```bash
pnpm dev
```

2. 打开 Chrome 浏览器，访问 `chrome://extensions/`

3. 开启右上角的"开发者模式"

4. 点击"加载已解压的扩展程序"

5. 选择项目中的 `build/chrome-mv3-dev` 文件夹

6. 扩展已加载！访问小红书网页版测试

### 生产模式

1. 构建生产版本：
```bash
pnpm build
```

2. 打开 Chrome 浏览器，访问 `chrome://extensions/`

3. 开启右上角的"开发者模式"

4. 点击"加载已解压的扩展程序"

5. 选择项目中的 `build/chrome-mv3-prod` 文件夹

## 打包为 .crx 文件（可选）

### 使用 Plasmo 打包

```bash
pnpm package
```

这将生成一个 `.zip` 文件，可以上传到 Chrome Web Store。

### 手动打包

1. 在 `chrome://extensions/` 页面

2. 点击"打包扩展程序"

3. 选择 `build/chrome-mv3-prod` 作为扩展根目录

4. 点击"打包扩展程序"

5. 生成 `.crx` 文件和 `.pem` 密钥文件

## 发布到 Chrome Web Store

### 准备工作

1. 注册 [Chrome Web Store 开发者账号](https://chrome.google.com/webstore/devconsole/)
   - 需要支付一次性 $5 注册费

2. 准备以下资源：
   - 扩展图标（128x128, 48x48, 16x16）
   - 宣传图片（1280x800 或 640x400）
   - 截图（至少 1 张，最多 5 张）
   - 详细描述
   - 隐私政策（如果收集用户数据）

### 上传步骤

1. 登录 [Chrome Web Store 开发者控制台](https://chrome.google.com/webstore/devconsole/)

2. 点击"新增项"

3. 上传 `build/chrome-mv3-prod.zip` 文件（使用 `pnpm package` 生成）

4. 填写商店信息：
   - 名称：RedNote Remix
   - 简短描述：一键提取小红书爆款笔记风格，AI 生成高质量种草文案
   - 详细描述：（参考 README.md）
   - 类别：生产力工具
   - 语言：中文（简体）

5. 上传图标和截图

6. 填写隐私政策（如果需要）

7. 提交审核

### 审核时间

- 通常需要 1-3 个工作日
- 首次提交可能需要更长时间

## 更新扩展

### 开发环境

开发模式下，修改代码后会自动重新加载。

### 生产环境

1. 修改 `package.json` 中的版本号

2. 重新构建：
```bash
pnpm build
```

3. 在 `chrome://extensions/` 中点击"重新加载"按钮

### 发布更新

1. 更新版本号

2. 构建新版本

3. 在 Chrome Web Store 控制台上传新版本

4. 提交审核

## 验证清单

在部署前，请确保：

- [ ] 所有功能正常工作
- [ ] 没有控制台错误
- [ ] API Key 配置正常
- [ ] 内容抓取功能正常
- [ ] AI 生成功能正常
- [ ] 复制功能正常
- [ ] 样式隔离正常
- [ ] 性能表现良好
- [ ] 无内存泄漏
- [ ] 兼容不同屏幕尺寸
- [ ] 可访问性良好

## 监控和维护

### 错误监控

建议集成错误监控服务（如 Sentry）：

```typescript
// 在 contents/xiaohongshu.tsx 中添加
import * as Sentry from "@sentry/browser"

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: process.env.NODE_ENV
})
```

### 用户反馈

- 在 Chrome Web Store 页面查看用户评论
- 设置 GitHub Issues 收集反馈
- 提供支持邮箱

### 定期更新

- 修复已知 bug
- 适配小红书页面结构变化
- 添加新功能
- 更新依赖包

## 故障排除

### 扩展无法加载

- 检查 manifest.json 格式
- 检查权限配置
- 查看 Chrome 控制台错误

### 内容脚本未注入

- 检查 URL 匹配规则
- 检查页面加载时机
- 查看 content script 控制台

### API 调用失败

- 检查 API Key 配置
- 检查网络连接
- 检查 CORS 设置
- 检查 API 额度

## 安全注意事项

1. **API Key 安全**
   - 不要在代码中硬编码 API Key
   - 使用 Chrome Storage 安全存储
   - 提醒用户保护好自己的 API Key

2. **内容安全**
   - 对用户输入进行验证
   - 防止 XSS 攻击
   - 使用 Content Security Policy

3. **隐私保护**
   - 不收集用户个人信息
   - 不上传用户数据到服务器
   - API Key 仅存储在本地

## 许可证

MIT License - 详见 LICENSE 文件

## 支持

如有问题，请联系：
- GitHub Issues: [项目地址]
- Email: [支持邮箱]
