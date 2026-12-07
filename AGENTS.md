<!-- 
NOTE: This file is written in Chinese because it is 30-40% more token-efficient and information-dense than English. 
As AGENTS.md expands, this optimized format helps prevent the AI agent from experiencing context forgetting 
while preserving all critical instructions. The agent must still communicate with the user in English. 
-->

# 智能体编程指南

## 核心原则

### 单一职责原则

* 每个函数、类和模块都应只有一个明确的修改原因。
* 避免处理多重关注点的“上帝函数”。
* 如果你在描述一个函数时使用了“和”，它很可能违反了单一职责原则。
* 倾向于使用组合，而不是庞大的多用途单元。

### 简单胜于精巧

* 倾向于可读的代码，而不是“自作聪明”的抽象。
* 避免过早优化。
* 如果初级工程师无法在30秒内理解 → 请简化。

### 显式胜于隐式

* 让依赖关系可见。
* 避免隐藏的状态变化。
* 避免“魔法行为”（隐式全局变量、副作用）。
* 尽可能隔离 I/O、网络和文件系统操作。

## 架构规则

### 关注点分离

将逻辑划分为清晰的层级：

* UI / 接口层
* 业务逻辑层
* 数据 / 持久层
* 工具 / 助手（纯函数）
**智能体规则：** 除非有明确理由，否则绝不要将数据访问与业务逻辑混合。

### 基于功能的模块化

* 倾向于模块化的文件，而不是大型单体文件。
* 保持合理的文件大小（软规则：<300–500行）。
* 按功能分组，而不是按类型分组（通常更适合系统扩展）。
* 除非规模需要，否则优先选择模块化单体架构，而不是微服务。

## 系统特定规则

### 生态系统与工具默认设置

* **优先使用 SASS：** 使用 SASS (`.scss`) 进行样式设计，而不是标准 CSS 或内联样式。
* **SASS 兼容性：** 当前 Jekyll 使用 Ruby Sass；透明颜色使用 `rgba(0, 0, 0, 0.15)`，不要使用它无法编译的 `rgb(0 0 0 / 15%)` 语法。需通过 Makefile 的 Jekyll 构建验证。
* **使用 `_projects`：** 利用 `_projects/` 目录中的模块化项目自动注册系统来创建新项目。
* **系统扩展：** 在现有系统内工作并在需要时进行扩展，而不是创建全新的并行架构。
* **日历页面约定：** `navigation/calendar.md` 里的布局和弹层样式要放到 SCSS 中，用语义化 class 代替 utility 风格的内联类。
* **跨域 API：** 供 `pages.opencodingsociety.com` 调用的 Spring API 端点要显式允许带凭据的跨域请求。
* **文档：** 必要时为困难或复杂的实现创建详细文档。
* **注释：** 为非平凡的逻辑添加注释，但要保持简短，重点关注“为什么”而不是“是什么”。
* **提问：** 如果系统级约束、需求或模式不清楚，请在继续之前暂停并向用户提问。

### 项目工作流

* **部署运行环境：** Jekyll GitHub Actions 构建固定使用 `ubuntu-24.04` 与 Ruby `4.0`，匹配当前 Bundler 4 锁文件。升级时一起验证 runner、Ruby 和 Bundler；不要使用 Ruby 3.1 搭配 `ubuntu-latest`（Ubuntu 26.04 无对应预编译版本）。

* 以 [Makefile](Makefile) 为唯一指令来源；常用目标 `make`/`make serve-current`、`make dev`、`make stop`、`make convert`、`make convert-single`（细节见 [README.md](README.md)）。
* 顺序很关键：stop → build projects → convert notebooks/docx → split courses → jekyll serve（以 [Makefile](Makefile) 为准）。
* 项目构建后必须运行 [SASS 导入生成器](scripts/generate_sass_imports.py)，以创建 `_sass/projects/_all.scss`；`build-registered-projects` 负责此依赖，避免 Jekyll 的 `projects/all` 导入失败。
* 项目 Makefile 使用模板生成；不要为共享浏览器库添加本地 npm 清单、`.gitignore` 或 Makefile 覆盖。共享运行时库放在 `assets/js/vendor/`，保留许可证和版本说明；常规构建无需 npm 安装。

### 源文件与生成文件

* 源文件在 [notebook sources](_notebooks/) 与 [docx sources](_docx/)；转换后的 Markdown 输出到 [generated posts](_posts/)（生成物，不要手工改）。
* 多课程拆分文件（`*_csp.md`/`*_csa.md`/`*_csse.md`/`*_content.md`）为生成物，禁止手改；规则见 [scripts/split_multi_course_files.py](scripts/split_multi_course_files.py)。
* Notebook/DOCX 转换规则见 [scripts/convert_notebooks.py](scripts/convert_notebooks.py) 与 [scripts/convert_docx.py](scripts/convert_docx.py)。
* GameBuilder 课程 notebook 的规范源在 [_projects/systems/gamebuilder/notebooks/](_projects/systems/gamebuilder/notebooks/)；`_notebooks/projects/gamebuilder/` 是构建副本。项目 Makefile 由 [_projects/_template/Makefile](_projects/_template/Makefile) 生成，持久的构建/监听修复应改模板；循环中的 `cd` 使用子 shell，避免多个 notebook 转换时改变工作目录。

### 项目注册与样式

* 新项目遵循 [_projects/REGISTRATION.md](_projects/REGISTRATION.md) 注册/构建约定；架构示例见 [_projects/ARCHITECTURE.md](_projects/ARCHITECTURE.md)。
* 样式优先使用 SCSS；主题切换与样式约定见 [README.md](README.md)。

### 后端边界

* **MicroPure 账号服务：** 登录/注册/个人资料/兴趣问卷（`_projects/systems/micropure`，页面在 `/micropure/login/` 等）需要 MicroPure 账号后端；不默认新的 `mpg-api.opencodingsociety.com` 已提供这些接口。`_config.yml` 的 `micropure_account_api_url` 为空时账号功能关闭：页面显示“即将推出”，不发送任何请求；`assets/js/api/config.js` 的 `micropureAccountURI` 在所有主机上都只使用该配置值，绝不回退到 localhost 或共享 OCS 服务。后端接口约定见 `_projects/systems/micropure/README.md`（`/api/login`、`/api/micropure/signup|profile|quiz`，服务标识 `micropure-accounts`）。
* **站点域名：** 本仓库（MicroPure-Organization/MicroFrontend）发布在 `mpg.opencodingsociety.com`（`CNAME`；自定义域名在仓库 Settings → Pages 中设置，Actions 部署下 `CNAME` 文件本身不生效），通用 API 调用指向 `https://mpg-api.opencodingsociety.com`（`assets/js/api/config.js` 的 `pythonURI`；本地仍为 `localhost:8587`）。所有链接必须用 `relative_url` 或 `site.baseurl`：`.github/workflows/jekyll-gh-pages.yml` 的 “Compute and apply baseurl” 步骤给本仓库空 `baseurl`，因为站点位于自定义域名根目录（若用 `/MicroFrontend`，所有样式、脚本和图片都会 404，页面没有样式）。`_config.yml` 的 `url` 为 `https://mpg.opencodingsociety.com`，canonical 链接与 sitemap 指向该域名。MicroPure 重设计首页（`_projects/systems/micropure/index.md`）permalink 为 `/`，子页面在 `/micropure/...` 下（避免与模板的 `/login`、`/signup`、`/profile` 冲突）。原 SRFSC 重设计及其 capstone 页面已被替换；`/capstone/srfsc/` 现在跳转到 `/capstone/micropure/`。
* **站点导航：** `_config.yml` 的 `micropure_navigation.header_links` 存在时，`_includes/themes/minima/header.html` 用这几个 MicroPure 链接加 Login（指向 MicroPure 登录页）替换 OCS 的 `minima.nav_pages`，并且不加载 OCS 的 `login.js`/`dm-notifications.js`；`sass/main.scss` 在含 `.mp-app` 的页面上把页头改为公司官网样式（白底、深色链接、描边 Login）。`placement: header`（当前设置）：左侧边栏只显示本页“On this page”小节（`mpSections.js` 按 `h2.mp-panel__title` 生成）；`sidebar`/`top` 则绘制完整导航（`mp-nav.html`）。页头左上角：`logo` 为空时显示 µ + MicroPure + Genomics 文字标识；`mpNav.js` 会把带 `data-profile-url` 的链接换成成员姓名。日历条目在 `_data/micropure/calendar.yml`，研究文献在 `_data/micropure/research.yml`，团队在 `_data/micropure/team.yml`（与 `/capstone/micropure/` 共用）。
* **MicroPure 页面语法：** 重设计页面只用 OCS 语法（`ocs__container`、`ocs__card`、`ocs__grid--card`、`ocs__hub-card`、`ocs__calendar`、`ocs__event-list`、`ocs__table` 等），不写普通 CSS 或内联样式，样式全部在 `_projects/systems/micropure/sass/`。品牌色只在 `_tokens.scss` 中映射到 OCS 偏好变量（`--pref-*`、`--panel`、`--ui-border` 等），用户保存的主题优先；唯一例外是深蓝品牌面板（首页 hero、页面横幅、hub 卡片），为固定配色。项目 Sass 只用于语法尚未覆盖的部分（侧边栏布局、3 列 hub、7 天月历、表单字段布局）。`tests/test_micropure_navigation.rb` 会检查这些规则。内容网格用 `ocs__grid--card`（静态卡片）；`ocs__grid--standard` 是可点击的交互网格且列宽固定，窄屏会溢出。
* **MicroPure SEO：** jekyll-seo-tag 根据每页 front matter 生成标题、描述、canonical 链接与社交卡片（每个 MicroPure 页面需要 `title` 和至少 50 字符的 `description`；账号页面设 `noindex: true`）。`_config.yml` 的 `micropure_seo.index_only_micropure` 使 `_includes/head-custom.html` 给 `/`、`/micropure/...`、`/capstone/micropure/` 之外的页面（遗留的 OCS 模板页面；自带 `<head>` 的独立页面不受影响）加上 `noindex`。富结果数据来自 `navigation/mp-structured-data.html`（由 `mp-footer.html` 引入）：每页的面包屑、EHP 视频（首页、技术页）、人员（团队页）、论文（研究页）以及带 `location` 的日历 `Event` 条目；组织信息在 `mp-organization-ld.html`。`lang` 必须保持 `en`（`locale: en_US` 用于社交卡片）。标签页图标为公司标志中的 µ（`images/favicon.svg`，PNG 由其渲染）。`tests/test_micropure_navigation.rb`（`test_seo_baseline`）会检查以上规则。
* **MicroPure 设置与偏好：** 设置页（`navigation/settings.md`、`mpSettings.js`，`/micropure/settings/`）修改显示名称（需账号服务）并包含 OCS 偏好面板（`navigation/mp-preferences.html`）。 `js/preferences.js` 和 `js/preferences-layout.js` 是 Open-Coding-Society/pages `assets/js/pages/dashboard/`（commit 5755dc3）的原样副本，`assets/js/user-preferences.js` 是同一提交的全站引擎；更新时重新复制。OCS Spring 调用被替换为空实现，偏好只存于 localStorage；省略了“Create with AI”（需要 `/api/user/ai-theme`）。面板中的元素 id 不可改动（`preferences.js` 按 id 读取）。语言菜单由 `mpSettings.js` 根据 `assets/js/user-preferences.js` 的 `SitePreferences.LANGUAGES` 生成（这是对上游副本的本地修改）：包含 Google 翻译网页组件支持的全部 189 种语言。该列表同时是组件的 `includedLanguages`，不在列表中的代码会被静默忽略。希伯来语必须用 `iw`（组件忽略 `he`；已保存的 `he` 会被映射为 `iw`）。保存主题后引擎会用 !important 强制所有标题、段落、span、div 的文字颜色，因此 `sass/_theme-bridge.scss` 让MicroPure 卡片改用 `--panel` / `--ui-bg` / `--ui-border`，深蓝面板保持白色文字。
* **看板组件：** `assets/js/kanban-board.js`、`_includes/ocs_kanban_board.html`、`_includes/ocs_kanban_board_data.html`、`_data/kanban.yml` 与 `_sass/open-coding/elements/kanban/` 是 Open-Coding-Society/pages（commit 13083e5）的副本。本地修改（在代码中以 "Local change (MicroFrontend)" 标注）：卡片人员先列出 issue 作者；Priority 字段按等级（critical/high/medium/low）设置 `data-priority`，并由新增的 `kanban/_priority.scss` 着色。重新复制上游时必须保留这些修改。看板必须是组织拥有的公开项目，页面无需登录即可读取。

* 后端服务位于 [node_backend/README.md](node_backend/README.md)，与站点构建流程分离；改动前先阅读该文档。

## 编码标准

### 命名规范

命名应：

* 解释**意图**，而不是实现。
* 避免使用缩写，除非是标准缩写。
* 在整个代码库中保持一致。
* 示例：使用 `normalizeUserTransactionData()` 而不是 `procData2()`。

### 错误处理

* **快速失败：** 尽早验证输入，立即抛出包含清晰信息的错误，不要默默忽略失败。
* **防御性编程：** 假设输入无效或恶意，为边缘情况添加保护，绝不信任外部数据源。
* **纪律：** 绝不默默吞没异常。在错误中始终包含上下文，并在适当的地方使用类型化/自定义错误。

### 日志记录规则

* 记录有意义的事件，而不是噪音。
* 日志应回答：**发生了什么以及为什么？**
* 避免记录敏感数据。

## 测试规则

### 行为驱动测试

* 测试应描述行为，而不是实现。
* 每条关键逻辑路径都应可测试。
* 逻辑优先使用单元测试，流程优先使用集成测试。

### 要求关键路径覆盖

* **智能体规则：** 如果代码改变了行为，请更新或添加测试。
* 确保确定性行为（除非明确需要，否则避免随机性，需要时固定种子）。

## 智能体行为规则

### 编码前计划

* 对于非平凡任务：在编码前写一个简短计划。
* 在实现前将其分解为多个步骤。

### 最小化差异

* 除非必要，否则优先考虑最小的差异，而不是重构。
* 无故不要重写正在工作的代码。

### 遵循现有模式

* 匹配现有代码库的风格和结构。
* 除非必要，不要引入新架构。
* **验证假设：** 如果不清楚，请谨慎推断并标记假设。绝不默默猜测关键需求。

### 自我更新与持续学习

* **同步更新文档：** 随着你在迭代中犯错、学习新的系统模式或约束，主动用重要的注意事项更新 `AGENTS.md`，并确保同步更新 `AGENTS_MD_DOCUMENTATION.md`（英文说明版本），以便系统随时间不断改进。

## 群组与实时聊天（Groups & realtime chat）

* **架构：** 群聊客户端使用 SockJS + STOMP.js（CDN 加载），连接 Spring 后端（Pirna-spring）的 `/ws-chat` 端点。发送到 `/app/groups.chat`，订阅 `/topic/group/${groupId}`；事件含 message/joinGroup/typing/heartbeat(25s)/文件图片，用 JSON event-key 集合去重并自动重连。
* **端点分支：** localhost 直连 `${protocol}//${host}:8589/ws-chat`，生产环境走 `javaURI + '/ws-chat'`（nginx 转发 8589）。注意：`groups.js` 与 `lesson_chat.html` 中 8589 端口是硬编码的（代码注释标记为待迁移到 config.js）；`assets/js/api/config.js` 已导出 `javaWebSocketURI` 但聊天代码尚未使用。
* **代码重复警告：** 聊天逻辑存在于多处——规范源是 [assets/js/projects/student-management-groups/groups.js](assets/js/projects/student-management-groups/groups.js)（"CHAT FUNCTIONALITY" 段），但 [_includes/group_dashboard.html](_includes/group_dashboard.html) 与 [_includes/lesson_chat.html](_includes/lesson_chat.html) 内嵌了副本；修改后必须手动同步这些 include，否则行为不一致。
* **课程聊天约定：** lesson 页面通过 frontmatter `chat: true` 启用，共享 backbone 群组 `"lessons"`，以 `[[lesson:<url>]]` 标记按页面隔离。

## 反模式

### 上帝函数

* 避免做太多事情的函数。坚持单一职责原则。

### 隐藏的副作用

* 通过保持明确且记录良好的副作用来确保可预测性。

### 过度设计

* **你需要它吗 (YAGNI)：** 除非现在需要，否则不要构建功能。避免推测性的泛化。
* 仅在保证正确性后才进行优化（优化前进行性能分析）。
