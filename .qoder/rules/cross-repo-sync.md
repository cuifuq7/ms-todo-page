---
description: ToDo Hub 四仓库拓扑与跨仓库改动联动规则：识别改动点、定位契约真源、按传播矩阵同步修改主程序/API/数据库/官网
globs:
alwaysApply: true
---

# ToDo Hub 四仓库架构与跨仓库联动

本系统由四个独立 git 仓库组成（同属一个产品）。任何一次改动都不止影响当前仓库，
**接收需求后必须先判定它属于哪条契约链，再决定要改哪几个仓库。**

本文件在四个仓库各存一份副本，内容必须保持一致；修改任一份后同步其余三份。

## 一、仓库拓扑

| 仓库  | 绝对路径                                            | 定位                                                                                         | 部署                                                     |
|-----|-------------------------------------------------|--------------------------------------------------------------------------------------------|--------------------------------------------------------|
| 主程序 | `/Users/workspace/lb/ms-todo/ms-todo`           | MV3 浏览器扩展（Chrome/Edge 同源），全部 UI、本地数据层、Google/微软账号通道、价格与 RSS 功能                             | Chrome 商店；`manifest.json` 为版本唯一来源                      |
| API | `/Users/workspace/lb/ms-todo/ms-todo-api-proxy` | **无状态**代理 Worker：OAuth、天气 / Favicon / Google API 转发、版本检测、IP 查询、活动推广；`/api/user/save` 只做转发壳 | `api.mstodo.dpdns.org`（Cloudflare Worker + Vercel 双通道） |
| 数据库 | `/Users/workspace/lb/ms-todo/ms-todo-database`  | **有状态** Worker + D1，全系统唯一持有 D1 绑定与 Cron Trigger                                            | 同上域按路径分发或独立子域                                          |
| 官网  | `/Users/workspace/lb/ms-todo/ms-todo-page`      | 静态站：落地页、下载、登录与 OAuth 回调、隐私政策、条款、价格门户                                                       | `mstodo.dpdns.org`（CNAME）                              |

## 二、契约真源（改动前必读，禁止凭记忆）

| 契约                 | 唯一真源                                                                                                                  |
|--------------------|-----------------------------------------------------------------------------------------------------------------------|
| 扩展出口地址、OAuth 与官网地址 | `ms-todo/js/core/core-config.js`（`API_BASE`、`ENDPOINTS`、官网 / Worker / redirectUri）                                    |
| 允许版本白名单            | `ms-todo-api-proxy/api/version-check.js` 的 `ALLOWED_VERSIONS`                                                         |
| 表结构与字段语义           | `ms-todo-database/sql/schema.sql`                                                                                     |
| 后端路由全表             | `ms-todo-api-proxy/app.js` 顶部路由注释                                                                                     |
| 数据写入字段清单           | `ms-todo/js/core/api.js`（`/api/user/save` 载荷）↔ `ms-todo-database/core/db.js`（INSERT/UPDATE 与 `initDatabase` 补列）       |
| 官网入口与下载            | `ms-todo-page/index.html`、`CNAME`、`_redirects`、`files/ToDo_Hub.crx`                                                   |
| 多浏览器 manifest 基准   | `ms-todo/.OpenSpec/manifest/manifest-edge.json`（自检脚本 F4/F5 直接读取，`content_scripts` 须与主 manifest 逐字一致）                  |
| core 三层职责约定        | `ms-todo/.OpenSpec/core-layers.md`（`js/core/*` 改动的规范来源，§6 为提交前自检项 F1~F6）                                              |
| 关于代理API层           | 要重点考虑中国区用户考虑无法使用google等被限制的网站                                                                                         |
| ms-todo日志          | ms-todo日志打印必须由 Logger.enabled 管控                                                                                      |
| 系统字体               | 项目全局优先使用此字体 `ms-todo/fonts/NotoSansSC-Medium.woff2`                                                                   |
| 项目版本控制             | 规则 ：[manifest-edge.json](../../.OpenSpec/manifest/manifest-edge.json) 版本号的第三位-1， 例如:chrome 5.6.2.6, edge的版本就是 5.6.1.6 |

## 三、改动传播矩阵（命中即必须检查下游）

1. **版本号升级**（`manifest.json` 的 `version`）→ 必须在 `version-check.js` 的 `ALLOWED_VERSIONS` 追加新版本，否则新版本被判"需更新"；同时核对官网下载与版本宣传文案。
2. **用户信息字段增删**（`js/core/api.js` 载荷）→ 同步 `sql/schema.sql` 建表语句 + 文件末尾老库 `ALTER` 注释 + `core/db.js` 写入字段列表与 `initDatabase` 补列逻辑。四处缺一即静默丢字段。
3. **新增 / 变更后端接口** → 扩展 `core-config.js` 的 `ENDPOINTS`；代理侧 `app.js` 路由 + `api/*.js` 处理器 + `core/cors.js` 来源白名单；涉及鉴权的还要过 `core/sign.js`。
4. **域名或子域变更** → 五处联动：扩展 `core-config.js`、`manifest.json` 的 `host_permissions`（当前为 `https://*.dpdns.org/*`）、代理 `wrangler.jsonc`、官网 `CNAME` / `_redirects`、Google 与微软 OAuth 的回调地址（扩展 `manifest.json` 的 `oauth2.client_id` 与官网 `auth/callback`）。
5. **共享密钥**（`MS_TODO_API_KEY`、`MS_TODO_HMAC_SECRET`、`INTERNAL_TOKEN`）→ 代理与数据服务两侧 `wrangler secret` 必须完全一致，否则转发请求 401 或记录到代理出口 IP。密钥只存在于部署侧 secret，**不得写入代码、README、规则或对话输出**。
6. **活动推广 / 营销位** → 只改 `ms-todo-api-proxy/api/market-sales.js` 的 `PROMOTIONS` 数组，扩展侧按接口消费，不在插件内硬编码活动数据。
7. **隐私政策 / 条款 / 权限说明** → 多份同步：`ms-todo/.OpenSpec/PRIVACY.md`、`ms-todo-page/PRIVACY.md`、官网 `privacy/` 与 `terms/` 页面；`manifest.json` 权限变动必须回写隐私政策。
8. **品牌名、slogan、多语言文案** → 扩展 `_locales/{en,fr,ru,zh_CN}/messages.json` 与官网 `index.html` 文案同步，中英文口径一致。
9. **表结构 / 定时任务** → 只在 `ms-todo-database` 维护；代理仓库**禁止**恢复 `d1_databases` 与 `triggers`（会双写库 / 双跑 cron）。
10. **图标、截图、物料** → 扩展 `icons/` 与官网 `img/`、`files/`、商店素材保持一致；精灵图切帧 / 归一化 / 调色沿用 `ms-todo/.OpenSpec/mineq/`（`build.py` 的 204px 身高归一化口径）与 `ms-todo/.OpenSpec/walk-sprite/build_sprite_sheet.py`，不得另写一套。
11. **manifest 结构变更**（`content_scripts`、`background`、版本（参考“契约真源”：“项目版本控制”））→ 主 `manifest.json` 与 `ms-todo/.OpenSpec/manifest/manifest-edge.json` 两份同步：`content_scripts` 必须逐字一致，否则 `.qoder/check-core-layers.js` 的 F4 直接失败。

## 四、跨仓库操作方式

- 三个兄弟仓库都在当前工作区之外：`Read` / `Glob` 用绝对路径；内容检索用 `Bash` 的 `grep -rn` / `find`，语义检索工具不覆盖工作区外目录。
- 每个仓库是独立 git 仓库：只改必要文件，不做跨仓库无关注释、格式、重构；不操作 `.git`。
- 若某仓库尚未 clone、不可读或不可写，**不得假设其已修改**，必须在结论中列为显式待办。

## 五、执行约定

1. 动手前先用一句话给出「改动清单」：涉及哪几个仓库、每处改什么契约点。
2. 逐仓库最小改动，保持各仓库既有代码风格、注释语言与目录约定。
3. 收尾必须给出「一致性核对」：契约两端是否对齐（如版本号 ↔ 白名单、字段 ↔ 表结构、域名 ↔ 权限 ↔ 回调），以及需要人工执行的部署步骤（`wrangler deploy`、`npm run db:init`、secret 轮换、商店发版）。
4. 涉及线上不可逆操作（建表、删列、改密钥、发版）时先说明影响再等待确认，不擅自执行。
5. 改动 `js/**` 或任一 manifest 后必须跑 `node .qoder/check-core-layers.js`，六项全绿才算完成；`ms-todo/.OpenSpec/manifest/*` 与 `ms-todo/.OpenSpec/core-layers.md` 是自检的硬路径依赖，禁止删除或搬家。
6. 没有明确指示，不要修改`ms-todo/.OpenSpec/PRIVACY.md`、`ms-todo-page/PRIVACY.md`内容
