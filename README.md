# dsh-auto-comments

一个 DSH 插件：开启后，DSH 在编写或修改代码时会**自动根据代码复杂度与项目现有规范添加注释**。

## 原理

插件只做一件事——向 DSH 的系统提示词注册一个 section（`systemPrompt.section`），告诉模型：

1. **先识别项目规范**：写注释前查看 AGENTS.md / CONTRIBUTING.md / README / lint 配置及周围代码，沿用项目已有的注释语言与格式；没有先例时与当前对话语言一致。
2. **按复杂度决定密度**：
   - 简单自解释的代码不写注释；
   - 业务规则、算法、正则、状态机等非显而易见的实现写简短的「为什么」注释；
   - 导出的 API / 类 / 函数按项目格式写文档注释（用途、参数、返回值、异常）；
   - 复杂函数在开头概括职责与关键决策。
3. **通用要求**：注释准确、随代码维护、不冗余、不给未改动的代码补注释。

规范由模型在写代码时自行发现，插件不解析工作区配置——换个项目也能自动适配。

## 安装

在 DSH 对话里说：

> 安装本地 bundle `C:\Users\Administrator\Downloads\jjmn\dsh-auto-comments`

（等价于 `plugin_manager` 的 `install_bundle`，target 指向本目录。）

随后在 **插件（Plugins）** 页找到「自动注释 / Auto comments」，打开开关即生效；关闭开关即停止，无需改配置。

## 使用

启用后无需任何命令：正常让 DSH 写代码即可，它会按上面的规则自动加注释。新会话会加载启用后的提示词；已打开的会话建议刷新 Web GUI 页面。

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.js` | 插件主体：注册系统提示词 section |
| `cordis.patch.yml` | bundle patch，插入 `auto-comments` 插件行 |
| `package.json` | bundle 清单，声明 patch、版本与导出资源 |
| `locale/en.json`、`locale/zh.json` | 插件管理器里的中英文标题/描述 |
| `icon.svg` | 图标 |
