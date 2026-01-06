# 火山引擎配置指南

## 为什么选择火山引擎？

火山引擎（Volcengine）提供了多个高质量的 AI 模型，包括：
- **DeepSeek V3** 系列 - 强大的推理能力
- **豆包（Doubao）** 系列 - 字节跳动自研模型
- **Kimi** - 月之暗面的长文本模型

相比直接调用 OpenAI 或 DeepSeek，火山引擎的优势：
- ✅ 国内访问速度快，无需翻墙
- ✅ 价格更优惠
- ✅ 多模型选择
- ✅ 稳定可靠

## 配置步骤

### 1. 注册火山引擎账号

访问：https://console.volcengine.com/

### 2. 开通模型推理服务

1. 进入控制台
2. 搜索"模型推理"或"ARK"
3. 开通服务

### 3. 创建 API Key

1. 在模型推理控制台中
2. 找到"API 密钥"或"访问密钥"
3. 创建新的 API Key
4. 复制保存（格式类似：`e2e894dc-4ce5-4a7e-87d5-a7da2c12135a`）

### 4. 在扩展中配置

1. 打开 RedNote Remix 扩展
2. 点击设置图标 ⚙️
3. 选择"火山引擎 (Volcengine)"
4. 填写配置：

```
API 提供商: 火山引擎 (Volcengine)
Base URL: https://ark.cn-beijing.volces.com/api/v3
API Key: e2e894dc-4ce5-4a7e-87d5-a7da2c12135a
模型名称: deepseek-v3-2-251201
```

5. 点击"保存配置"

## 可用模型列表

### DeepSeek 系列

| 模型 ID | 模型名称 | 特点 |
|---------|---------|------|
| `deepseek-v3-2-251201` | DeepSeek V3.2 | 最新版本，推理能力强 |
| `deepseek-v3-1-terminus` | DeepSeek V3.1 Terminus | 优化版本 |
| `deepseek-v3-1-250821` | DeepSeek V3.1 | 稳定版本 |

### 豆包（Doubao）系列

| 模型 ID | 模型名称 | 特点 |
|---------|---------|------|
| `doubao-seed-1-8-251215` | 豆包 Seed 1.8 | 字节跳动自研，中文优化 |
| `doubao-seed-1-6-flash` | 豆包 Seed 1.6 Flash | 快速响应版本 |
| `doubao-seed-1-6-vision-250815` | 豆包 Vision | 支持图像理解 |

### Kimi 系列

| 模型 ID | 模型名称 | 特点 |
|---------|---------|------|
| `kimi-k2-250905` | Kimi K2 | 长文本处理能力强 |

## 推荐配置

### 方案 1：性能优先（推荐）

```
模型: deepseek-v3-2-251201
特点: 最新的 DeepSeek 模型，推理能力最强
适用: 对文案质量要求高的场景
```

### 方案 2：速度优先

```
模型: doubao-seed-1-6-flash
特点: 响应速度快
适用: 需要快速生成大量文案
```

### 方案 3：中文优化

```
模型: doubao-seed-1-8-251215
特点: 字节跳动自研，中文理解好
适用: 纯中文内容创作
```

### 方案 4：长文本

```
模型: kimi-k2-250905
特点: 支持超长上下文
适用: 参考笔记很长的情况
```

## 价格参考

火山引擎采用按量计费，具体价格请查看官方文档：
https://www.volcengine.com/docs/82379/1099320

一般来说：
- 输入：约 ¥0.001 - ¥0.01 / 1K tokens
- 输出：约 ¥0.002 - ¥0.02 / 1K tokens

**估算**：生成一篇小红书文案（约 500 字）成本约 ¥0.01 - ¥0.05

## 常见问题

### Q: Base URL 填什么？

A: 固定填写：`https://ark.cn-beijing.volces.com/api/v3`

### Q: API Key 格式是什么？

A: 格式类似：`e2e894dc-4ce5-4a7e-87d5-a7da2c12135a`（UUID 格式）

### Q: 如何选择模型？

A: 
- 新手推荐：`deepseek-v3-2-251201`（性能好）
- 追求速度：`doubao-seed-1-6-flash`
- 中文优化：`doubao-seed-1-8-251215`

### Q: 调用失败怎么办？

A: 检查：
1. API Key 是否正确
2. Base URL 是否正确
3. 模型 ID 是否正确
4. 账户余额是否充足
5. 网络连接是否正常

### Q: 和直接用 DeepSeek 有什么区别？

A: 
- 火山引擎：国内访问，速度快，价格优惠
- DeepSeek 官方：国际访问，可能需要翻墙

## 完整配置示例

### 示例 1：使用 DeepSeek V3.2

```json
{
  "provider": "volcengine",
  "baseUrl": "https://ark.cn-beijing.volces.com/api/v3",
  "apiKey": "e2e894dc-4ce5-4a7e-87d5-a7da2c12135a",
  "model": "deepseek-v3-2-251201"
}
```

### 示例 2：使用豆包

```json
{
  "provider": "volcengine",
  "baseUrl": "https://ark.cn-beijing.volces.com/api/v3",
  "apiKey": "e2e894dc-4ce5-4a7e-87d5-a7da2c12135a",
  "model": "doubao-seed-1-8-251215"
}
```

### 示例 3：使用 Kimi

```json
{
  "provider": "volcengine",
  "baseUrl": "https://ark.cn-beijing.volces.com/api/v3",
  "apiKey": "e2e894dc-4ce5-4a7e-87d5-a7da2c12135a",
  "model": "kimi-k2-250905"
}
```

## 技术细节

### API 端点

```
POST https://ark.cn-beijing.volces.com/api/v3/chat/completions
```

### 请求格式

```json
{
  "model": "deepseek-v3-2-251201",
  "messages": [
    {
      "role": "system",
      "content": "你是一个专业的小红书内容创作助手"
    },
    {
      "role": "user",
      "content": "生成文案..."
    }
  ],
  "temperature": 0.8,
  "max_tokens": 2000
}
```

### 响应格式

```json
{
  "choices": [
    {
      "message": {
        "content": "生成的文案内容..."
      }
    }
  ]
}
```

## 相关链接

- 火山引擎控制台：https://console.volcengine.com/
- 模型推理文档：https://www.volcengine.com/docs/82379
- API 文档：https://www.volcengine.com/docs/82379/1099320
- 价格说明：https://www.volcengine.com/docs/82379/1099320

## 支持

如有问题，请：
1. 查看火山引擎官方文档
2. 在 GitHub 提 Issue
3. 联系技术支持

---

**更新时间**: 2026-01-06
