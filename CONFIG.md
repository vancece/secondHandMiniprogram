# 配置指南

## 必须配置的项目

在使用本项目前，你需要替换以下配置信息：

### 1. 小程序 AppID

**文件**: `project.config.json`

**位置**: 第 47 行

**修改前**:
```json
"appid": "your-appid-here"
```

**修改后**:
```json
"appid": "你的小程序AppID"
```

> 💡 如何获取 AppID：登录[微信公众平台](https://mp.weixin.qq.com/) → 开发 → 开发设置 → 开发者ID

---

### 2. 云环境 ID

**文件**: `app.js`

**位置**: 第 28 行

**修改前**:
```javascript
wx.cloud.init({
    env: "your-cloud-env-id"  // 请替换为你的云环境ID
});
```

**修改后**:
```javascript
wx.cloud.init({
    env: "你的云环境ID"
});
```

> 💡 如何获取云环境ID：
> 1. 打开微信开发者工具
> 2. 点击"云开发"按钮
> 3. 在云开发控制台的"设置" → "环境设置"中查看环境ID

---

## 数据库配置

请参考 `数据库.docx` 文档，在云开发控制台创建以下数据库集合：

- `user` - 用户信息表
- `goods` - 商品信息表
- `chat` - 聊天记录表
- `order` - 订单信息表
- 其他集合...

---

## 云函数部署

在微信开发者工具中：

1. 右键点击 `cloud` 目录下的每个云函数文件夹
2. 选择"上传并部署：云端安装依赖"
3. 等待部署完成

---

## 注意事项

⚠️ **重要提示**：
- 请勿将真实的 AppID 和云环境 ID 提交到公开仓库
- 建议在本地创建 `.env` 文件存储敏感配置（已在 .gitignore 中排除）
- 首次使用需要在云开发控制台开通云开发服务

---

## 遇到问题？

如果配置过程中遇到问题，请查看：
- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [微信云开发文档](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)
- 或在 [Issues](https://github.com/vancece/secondHandMiniprogram/issues) 中提问

