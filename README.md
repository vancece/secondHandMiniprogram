# 二手购 - 校园二手交易小程序

<p align="center">
  <img src="架构图.png" alt="架构图" width="600">
</p>

## 📖 项目简介

二手购是一个基于微信小程序的校园二手物品交易平台，专为大学生打造。通过本平台，学生可以方便地发布、浏览和购买二手物品，促进校园资源的循环利用。

**创作团队**：大王叫我来巡山小组  
**学校**：广州大学

## ✨ 主要功能

### 核心功能
- 🏠 **首页浏览** - 瀑布流展示最新二手商品
- 🔍 **智能搜索** - 快速查找心仪商品
- 📝 **商品发布** - 一键发布闲置物品
- 💬 **即时聊天** - 买卖双方实时沟通
- 👤 **个人中心** - 管理发布、收藏、订单

### 特色功能
- 📊 **分类浏览** - 按类别快速筛选商品
- ⭐ **收藏功能** - 收藏感兴趣的商品
- 👣 **浏览足迹** - 查看历史浏览记录
- 🏆 **热门排行** - 查看热门商品榜单
- 💰 **超值租赁** - 支持物品租赁功能
- 🎓 **学生认证** - 确保交易安全可靠
- 💬 **留言评论** - 商品评论与互动
- 🔔 **消息通知** - 及时接收交易消息

## 🛠 技术栈

- **前端框架**: 微信小程序原生开发
- **UI 组件**: ColorUI
- **后端服务**: 微信云开发
  - 云函数 (Node.js)
  - 云数据库 (MongoDB)
  - 云存储
- **实时通信**: 云数据库实时推送
- **内容安全**: 微信内容安全检测 API

## 📦 项目结构

```
ershougou/
├── cloud/              # 云函数目录
│   ├── addFootPrint/   # 添加足迹
│   ├── chatting/       # 聊天相关
│   ├── release/        # 发布商品
│   └── ...            # 其他云函数
├── pages/             # 小程序页面
│   ├── home/          # 首页
│   ├── detail/        # 商品详情
│   ├── chat/          # 聊天列表
│   ├── release/       # 发布页面
│   └── ...           # 其他页面
├── components/        # 自定义组件
├── utils/            # 工具函数
├── static/           # 静态资源
├── app.js            # 小程序入口
├── app.json          # 小程序配置
└── project.config.json  # 项目配置
```

## 🚀 快速开始

### 前置要求

- 微信开发者工具
- 微信小程序账号
- 开通微信云开发服务

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://github.com/vancece/secondHandMiniprogram.git
   cd secondHandMiniprogram
   ```

2. **配置项目**

   ⚠️ **重要**：请按照 [CONFIG.md](CONFIG.md) 配置指南完成以下配置：
   - 替换小程序 AppID（`project.config.json`）
   - 替换云环境 ID（`app.js`）

   > 详细配置步骤请查看 [CONFIG.md](CONFIG.md) 文件

3. **导入项目**
   
   - 打开微信开发者工具
   - 选择"导入项目"
   - 选择本项目目录
   - 填写项目名称和 AppID

4. **部署云函数**

   - 在微信开发者工具中，右键 `cloud` 目录下的每个云函数文件夹
   - 选择"上传并部署：云端安装依赖"

5. **初始化数据库**
   
   参考 `数据库.docx` 文档，在云开发控制台创建相应的数据库集合。

## 📱 功能演示

- **演示视频**: [https://v.qq.com/x/page/s3154jrwiya.html](https://v.qq.com/x/page/s3154jrwiya.html)
- **技术文章**: [微信开发者社区](https://developers.weixin.qq.com/community/develop/article/doc/000e0676d484384bb1fa76e2156413)

## 📄 数据库设计

详细的数据库设计请参考项目根目录下的 `数据库.docx` 文件。

主要集合包括：
- `user` - 用户信息
- `goods` - 商品信息
- `chat` - 聊天记录
- `order` - 订单信息
- 等...

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📝 开源协议

本项目采用 MIT 协议开源，详见 [LICENSE](LICENSE) 文件。

## 👥 联系我们

- GitHub: [https://github.com/vancece/secondHandMiniprogram](https://github.com/vancece/secondHandMiniprogram)
- 问题反馈: [Issues](https://github.com/vancece/secondHandMiniprogram/issues)

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者！

---

⭐ 如果这个项目对你有帮助，欢迎 Star 支持！

