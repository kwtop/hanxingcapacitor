# 韩兴阿语本地化

2026-12-11 用户已授权在复查后发布到既有 Cloudflare Pages 和 GitHub 仓库，并为阿语启用每日最多 10 条 GSC 请求。英西语的 Google 提交暂停至 2026-12-20；阿语和本次发布的站点地图按新授权处理。实际发布与提交状态见本目录的发布记录和 `gsc-runs/`，不能仅凭计划状态认定完成。

## 语言与内容

- 覆盖 76 个英文公开页面的阿语版本，其中包括 50 篇技术/采购文章；另有阿语感谢页与 404 页面。
- 面向整个阿拉伯市场，使用现代标准商务阿语。保留产品事实、公司与工厂的不同角色、原始图片、铭牌、Markdown 层级、表格、FAQ、算例与来源。
- `src/i18n/ar-page-metadata.json` 保存逐页编写的标题和摘要；`keyword-map.json` 记录核心页面的读者问题、搜索词和意图。搜索量及增长趋势尚未验证。
- 译稿来自公开文本的机器翻译底稿，保护型号、数字、单位、品牌及链接，再按电气、采购和机械装配术语校订。重点段落有独立编辑稿和源文哈希。未声称经过外部阿语母语译者审校。
- 术语见 `src/i18n/arabicGlossary.mjs`。采用「مكثف / مكثفات」，区分运行与启动、额定值与评价、引线与铅、端子与工位、螺纹与普通线材、护套与鞋靴等语境。

## 界面与接口

- `/ar/` 沿用既有英文路径与模板，输出完整阿语 HTML，使用 `lang="ar" dir="rtl"`，支持英/西/阿互相切换。
- 自托管 Noto Sans Arabic，字体与 OFL 许可证位于 `public/fonts/arabic/`。照片、商标、铭牌及技术图不镜像；型号、编号、算式和参数单独保持 LTR。
- 服务端与交互组件共用 `arabicMessage.mjs`，覆盖菜单、搜索、图库、错误提示、询盘上下文与成功回执。搜索支持常见别称、变音符号和阿拉伯数字输入。
- 询盘沿用既有 API/D1，保存 `language: ar`、原始产品/样品编号、来源与备注。后台仍为中文，增加阿语筛选。未改动生产 Access、CSRF 或防重复提交逻辑。
- sitemap、图片地图、hreflang、canonical、结构化数据和 Markdown 协商均覆盖三语。人物姓名、组织身份和原始发布日期保持来源一致。

## 维护

1. 保留英文 Markdown 原件，完成内容接入与图片安排。
2. 从当前静态产物提取阿语源清单：`node scripts/extract-arabic-source.mjs`。
3. 翻译维护命令为 `node scripts/translate-arabic.mjs`；它会显式调用外部翻译服务，支持断点缓存。浏览器与构建过程不调用翻译服务。
4. 校订 `ar-ui.json`、`ar-page-metadata.json`、`ar-prose.edited.json` 及富文本编辑稿。正文变化后重新审核对应翻译；源文哈希不匹配会阻止编译。
5. 执行 `npm run prepare:arabic`、`npm run build:public` 与必要的浏览器、Pages/后台检查。`npm run deploy:public` 才会上传，需遵循项目现有发布授权。

`coverage.json`、`static-validation.json`、`browser-validation.json` 和英文/西语回归报告记录实际结果。浏览器表单测试使用拦截响应；真实阿语入库另由隔离本地 D1 测试验证，未把模拟响应计为真实客户询盘。
