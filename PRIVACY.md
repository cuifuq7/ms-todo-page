# Privacy Policy / 隐私权政策

**ToDo Hub**  
**Effective Date: November 25, 2026**  
**Last Updated: December 17, 2026**

---

## English

### 1. Introduction

ToDo Hub ("the Extension") is a browser extension that provides Google Tasks task management, desktop new tab page with website bookmarks, RSS feed reader, mind map, data dashboard, pomodoro timer, sticky notes, Markdown documents, whiteboard, and price tracking. Microsoft To Do is also supported as an alternative task source, and existing Microsoft To Do data can be migrated into Google Tasks. This Privacy Policy explains what data we collect, how we use it, and how we protect your privacy.

When you sign in with a Google account, the Extension's use of Google APIs complies with the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements (see Section 6).

### 2. Data We Collect

#### 2.1 Account Information (User-Initiated, Optional)

You may sign in with a Google account (default) or a Microsoft account. The extension only accesses the account you explicitly authorize.

**Google account** — accessed through Google OAuth 2.0 with the `userinfo.email` and `userinfo.profile` scopes:

- **Email address** (email)
- **Display name** (name)
- **Profile photo** (picture)

**Microsoft account** — accessed through the Microsoft Graph API:

- **Email address** (mail)
- **Display name** (displayName)
- **Given name and surname** (givenName, surname)
- **Mobile phone number** (mobilePhone)
- **Profile photo**

**Purpose:** To authenticate your identity and display your user profile within the extension.

**Storage:** This information is cached locally in your browser (IndexedDB and chrome.storage.local) for offline access. Your email address, display name, and the extension version are also synced to our backend server at most once per day (see Section 2.3); profile photos never leave your browser.

#### 2.2 Task Data (User-Initiated, Optional)

When logged in, the extension synchronizes task data for the data source you have selected. Only one data source is active at a time.

**Google Tasks (default)** — through the Google Tasks API (`tasks.googleapis.com`):

- Task lists, tasks, and subtasks (titles, notes, statuses, due dates, parent relationships, sort positions)

**Microsoft To Do (alternative)** — through the Microsoft Graph API:

- Todo lists, tasks, and checklist items (titles, statuses, due dates, etc.)

**Purpose:** To provide task management functionality with cloud synchronization.

**Storage:** Task data is stored locally in IndexedDB for offline access (one database per data source) and synchronized bidirectionally with the corresponding provider's API servers.

#### 2.3 User Information Sync (User-Initiated, Optional)

**This section applies to both data sources (Google Tasks and Microsoft To Do).** When you are logged in, once per day (upon login, or when opening the extension's new tab / desktop pages while logged in), the following user information is synced to our backend server (`api.mstodo.dpdns.org`):

- Email address
- Display name
- Given name and surname (Microsoft account only)
- Mobile phone number (Microsoft account only)
- Extension version number

This daily sync is also the account registration request: the first sync for an account carries the registration marker (`Regist_APP_version`), later syncs only update the last-seen extension version. Only one sync is recorded per account per day, so different accounts signed in on the same browser are each synced once.

**Purpose:** To maintain user records (account registration) and provide version-specific support. This sync occurs at most once per day and only when you are logged in.

**Data Controller:** The backend server is operated by the extension developer. Data is stored securely and is not shared with third parties.

#### 2.4 RSS Subscriptions (Local Only, Optional)

RSS feed subscriptions (feed URLs, titles, tags, descriptions) are stored locally in your browser. If you are logged in, they may be synchronized to your task account (Google Tasks by default, or Microsoft To Do) under a dedicated "Todo-RSS" list for cross-device sync.

#### 2.5 Usage Statistics (Local Only)

The extension tracks anonymous usage statistics locally, including:

- Counts of operations (list/task/subtask creation, editing, completion, un-completion, moving, deletion)
- API request counts
- Link click counts

**Purpose:** To display a user dashboard with productivity insights.

**Storage:** Statistics are stored exclusively on your local browser, in a dedicated local IndexedDB database that holds only per-day counters (operation type → count). No entity content (titles, notes, URLs) is written to it. **No usage statistics are transmitted to any server.** Writes initiated by the extension itself (RSS / price cloud sync) are recorded in a separate "automatic" bucket and are not presented as your actions.

#### 2.6 Weather Data (Optional)

If you enable the desktop weather widget, the extension requests weather forecast data directly from the Open-Meteo API (a free, open weather service) using your approximate geographic coordinates (latitude/longitude). City name lookup uses the BigDataCloud reverse-geocode API.

**Purpose:** To display local weather forecasts in the desktop mode top bar.

**Note:** Location coordinates are sent directly to the Open-Meteo and BigDataCloud APIs. We do not collect, store, or process your location data on our servers. Weather data is cached locally in your browser for up to 30 minutes to reduce API calls.

#### 2.7 Desktop Mode Data (Local Only, Optional)

Desktop mode stores the following data locally in your browser:

- Bookmark websites (names, URLs, tags, icons, sort order)
- Search engine preferences
- Background image settings
- Widget display preferences (weather, clock, daily quote, pomodoro, sticky notes, Markdown documents, whiteboard)
- Idle effect settings (snow, rain, cherry blossom, firefly, stone-sealed mining, miner stroll)

**Storage:** If you are logged in, bookmark websites are synchronized to your task account (Google Tasks by default, or Microsoft To Do) under a dedicated "Todo-Desktop" list for cross-device sync. All other desktop settings are stored exclusively in your local browser storage.

#### 2.8 Sticky Notes, Markdown Documents and Whiteboard (Local Only, Optional)

Your own creations — sticky notes (text and images), Markdown documents (text and images), and whiteboard canvas data (strokes and annotations) — are stored locally in your browser using dedicated IndexedDB databases (`StickyNotesDB`, `MarkdownDocsDB`, `WhiteboardDB`). Images are stored as Blob data separately from text.

**Storage:** This content never leaves your browser and is not synchronized to any server. It is also kept when you log out, because it is your own work rather than account data; remove it by uninstalling the extension or clearing its browser data.

#### 2.9 Pomodoro Timer (Local Only, Optional)

Pomodoro timer state (running status, remaining time, daily completion count) is stored locally in your browser's localStorage.

**Storage:** Pomodoro data never leaves your browser.

#### 2.10 Data Dashboard (Local Only)

The data dashboard displays productivity insights based on your task data. All statistics (overview counts, due-date distribution, completion trends, list distribution) are computed locally from your IndexedDB data and from the local per-day event counters described in Section 2.5.

**Storage:** Dashboard statistics are computed in real-time from local data and are never transmitted to any server. They are kept in a dedicated local statistics database (see Section 2.5); task completion logs remain in the task database and provide exact completion timestamps.

#### 2.11 Version Check (Optional)

When you open the Desktop Settings panel, the desktop mode page sends the current extension version number to our backend server (`api.mstodo.dpdns.org`) to check whether the installed version is still supported (multi-version whitelist comparison). No user identifiers, account information, or other personal data are sent.

**Purpose:** To notify you when a newer version is available so you can update the extension.

**Note:** The version number is not stored on the server for this check. The check is only performed when you open Desktop Settings; no automatic background checks are performed.

#### 2.12 Migration from Microsoft To Do (User-Initiated, Optional)

If you use the migration feature, you authorize two accounts at the same time: a Microsoft account as the migration source (read-only) and a Google account as the migration target. The extension reads your Microsoft To Do lists, tasks, and checklist items and writes them into your Google Tasks account.

**Storage:** The transfer happens inside your browser, between the Microsoft Graph API and the Google Tasks API. We do not store the migrated content on our servers; if the Google relay node is in use (see Section 5), Google-side requests are forwarded through it in the same way as normal synchronization. Your original Microsoft To Do data is neither modified nor deleted. Before writing, the extension compares titles and due dates against your existing Google Tasks to avoid creating duplicates.

#### 2.13 Price Tracking (User-Initiated, Optional)

If you use the price tracking feature, you explicitly select the product pages you want to watch (for example a product detail page on a shopping site).

**What is recorded locally:**

- The product URL, product title, site domain, and the platform it belongs to
- The latest price read from the page
- A price history series (timestamp + price) per product, capped at 500 points / 180 days
- Your check-frequency and notification preferences

**How the price is read:** the extension loads the product page (in your current tab when it is already open there, otherwise in a background tab) and injects a read-only probe script that reads the price already rendered on the page. The extension never submits forms, signs in, adds to cart, or places an order on the site.

**Storage:** product data and price history are stored in your browser (`chrome.storage.local`). If you are logged in, the product list can be synchronized to your task account (Google Tasks by default, or Microsoft To Do) under a dedicated "Todo-Price" list for cross-device sync. Price history itself is not synchronized.

**Notifications:** when a price drop passes the configured threshold, the extension shows a local system notification. It contains the product name and the old and new prices.

**We do not receive your price tracking data.** Price checking runs entirely inside your browser, directly against the shopping sites you selected. Our servers are not involved in price requests.

### 3. Data We Do NOT Collect

- We do **not** collect your browsing history
- We do **not** read or transmit the content of web pages you visit (the content script only scans for RSS feed `<link>` tags)
- We do **not** access your data in other Google services such as Gmail, Google Calendar, or Google Drive; the extension only requests the Tasks and basic profile scopes described above
- We do **not** collect personal data from children under 13
- We do **not** sell or share your data with third parties for advertising, and we do **not** use Google user data to train artificial intelligence or machine learning models
- We do **not** use Google API user data to create, generate or distribute AI-generated non-consensual intimate imagery (NCII); the extension has no image-generation capability at all
- We do **not** use your data for any purpose other than those described in this policy
- We do **not** place orders, submit forms, log in, or otherwise act on your behalf on any shopping site

### 4. Permissions Used

The extension declares the following permissions and host access.

| Permission / Host | Purpose |
|---|---|
| `identity` | Google OAuth 2.0 login (default) and Microsoft OAuth 2.0 login |
| `identity.email` | Read the email address of the signed-in account, used for account registration |
| `storage` | Store tasks, settings, and tokens locally |
| `alarms` | Schedule task due reminders and periodic price checks |
| `notifications` | Display task reminder and price-drop notifications |
| `search` | Integrate with the browser's search feature |
| `scripting` | Inject a read-only price probe into the product page you explicitly selected for price tracking |
| `sidePanel` | Show the price-tracking side panel with your watched products |
| `content_scripts` | Detect RSS feeds on web pages (read-only scan for `<link>` tags only) |
| `https://tasks.googleapis.com/*` | Google Tasks API synchronization |
| `https://oauth2.googleapis.com/*` | Google token refresh, revocation, and token info |
| `https://graph.microsoft.com/*` | Microsoft To Do API synchronization (optional) |
| `https://*.dpdns.org/*` | Our relay nodes (`api.mstodo.dpdns.org` and `api.gtodo.dpdns.org`): Google OAuth code exchange, token refresh, and API relay |
| `<all_urls>` | RSS feed detection on any web page (read-only `<link>` scan), reading the rendered price on product pages you selected for price tracking, and covering Google user-info and avatar endpoints |

### 5. Third-Party Services

The extension interacts with the following third-party services only when you use corresponding features:

| Service | When | Data Shared |
|---|---|---|
| Google Tasks API (tasks.googleapis.com) | Google data source: login & task sync | OAuth tokens, task data |
| Google OAuth (accounts.google.com) | Google login | OAuth authorization code |
| Google token endpoints (oauth2.googleapis.com) | Token refresh, revocation, and token info | OAuth tokens, client ID |
| Google User Info (www.googleapis.com) | Profile display | Access token |
| Google profile images (lh3–lh6.googleusercontent.com) | Avatar display | Image URLs |
| Microsoft Graph API (graph.microsoft.com) | Microsoft data source: login & task sync | OAuth tokens, task data |
| Microsoft Login (login.microsoftonline.com) | Microsoft login | OAuth authorization |
| Open-Meteo API | Weather widget (direct, no proxy) | Geographic coordinates |
| BigDataCloud API | Reverse geocoding (city name lookup) | Geographic coordinates |
| Google Favicon Service | Website icons (via our relay node) | Website domain names |
| Our relay node (api.mstodo.dpdns.org / api.gtodo.dpdns.org) | Google relay mode (used for long-term access from mainland China): OAuth code exchange, token refresh, and Google API requests are forwarded through these nodes | OAuth authorization code, tokens, and the proxied request URL and headers |
| Shopping sites you selected for price tracking (e.g. jd.com, taobao.com, tmall.com, amazon.com, ebay.com) | Price tracking: reading the price already rendered on product pages | The product page request itself (issued by your browser or a background tab); no order or account data is sent |

**Note:** User data obtained through Google APIs is additionally governed by Section 6, "Google API Services User Data Policy & Limited Use".

### 6. Google API Services User Data Policy & Limited Use

**Limited Use disclosure:** ToDo Hub's use and transfer to any other app of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

Specifically, we commit to the following with respect to Google user data:

- We use Google user data only to provide or improve user-facing features that are prominently described in this policy (task management, cross-device sync, and account profile display);
- We do not sell Google user data to third parties;
- We do not use Google user data for advertising purposes, including personalized advertising, retargeting, or audience targeting;
- We do not use Google user data to train or improve generalized/foundational artificial intelligence or machine learning models;
- We do not use Google user data to create, generate or distribute AI-generated non-consensual intimate imagery (NCII); the extension has no image-generation capability;
- We do not use Google user data to determine creditworthiness or for lending purposes or related uses;
- We do not allow humans to read Google user data unless: you have given your affirmative consent for specific data, it is necessary for security purposes such as investigating abuse, or it is required by applicable law.

We share Google user data with our backend server only to the extent described in this policy (email address, display name, and extension version number, see Section 2.3), and such sharing is subject to the same Limited Use requirements. For more information on how Google handles data, please refer to the [Google Privacy Policy](https://policies.google.com/privacy).

### 7. Data Security

- OAuth tokens (Access Token, Refresh Token) are stored locally in your browser and are only transmitted to Google's or Microsoft's own authentication and API endpoints, and — when relay mode is active — to our relay node.
- All API communications use HTTPS encryption, including requests forwarded through our relay node.
- Requests forwarded through our relay node carry an `X-API-Key` header so the node can reject unauthorized clients. The relay node does not persist task content or tokens in its database; its database stores only the account records described in Section 2.3 (both data sources).
- The account-record endpoint described in Section 2.3 additionally uses HMAC-SHA256 signature verification to ensure request integrity.

### 8. Data Retention & Deletion

- All locally stored data (tasks, tokens, settings, statistics) is stored in your browser and can be deleted at any time by:
  - Uninstalling the extension
  - Using the "Logout" function within the extension (clears all local data)
  - Clearing browser data for the extension
- Usage statistics (Section 2.5) live in a separate local statistics database and are intentionally **kept when you log out**, because they are a device-level usage record rather than task content; they are removed by uninstalling the extension or clearing its browser data.
- Your own creations (sticky notes, Markdown documents, whiteboard) are also kept when you log out; remove them by uninstalling the extension or clearing its browser data.
- Price tracking product lists and price history are stored in your browser; remove them by deleting the product in the price-tracking view, or by clearing the extension's browser data.
- You may also revoke the extension's access to your account at any time:
  - Google: visit [Third-party apps & services](https://myaccount.google.com/permissions) in your Google Account and remove ToDo Hub's access; once revoked, we can no longer access your Google user data.
  - Microsoft: visit [Apps and services that can access your data](https://account.live.com/consent/Manage) and remove the authorization.
- Server-side user records can be deleted by contacting us (see Section 10); we will delete them promptly after verification.

### 9. Changes to This Policy

We may update this Privacy Policy from time to time. Updated versions will be published on the extension's store listing and/or our project repository, together with an updated effective date and last-updated date. If a change affects how Google user data is used, we will provide notice through an in-extension prompt or a store listing announcement before it takes effect.

### 10. Contact

If you have questions about this Privacy Policy or wish to request deletion of your data, please contact us:

- GitHub Issues: https://github.com/cuifuq7/ms-todo-page/issues

---

## 中文

### 1. 引言

ToDo Hub（以下简称"本扩展"）是一款浏览器扩展，提供 Google Tasks 任务管理、桌面新标签页（含网站书签导航）、RSS 信息聚合阅读、思维导图、数据看板、番茄钟计时器、便签、Markdown 文档、白板和价格跟踪功能。同时支持 Microsoft To Do 作为备选任务数据源，并可将现有 Microsoft To Do 数据迁移至 Google Tasks。本隐私权政策说明我们收集哪些数据、如何使用这些数据，以及我们如何保护您的隐私。

当您使用 Google 账户登录时，本扩展对 Google API 的访问遵循 [Google API 服务用户数据政策](https://developers.google.com/terms/api-services-user-data-policy)（含有限使用要求），详见第 6 条。

### 2. 我们收集的数据

#### 2.1 账户信息（用户主动操作，可选）

您可以使用 Google 账户（默认）或 Microsoft 账户登录，扩展仅访问您明确授权的账户。

**Google 账户** —— 通过 Google OAuth 2.0 访问，授权范围为 `userinfo.email` 与 `userinfo.profile`：

- **电子邮箱地址**（email）
- **显示名称**（name）
- **个人头像**（picture）

**Microsoft 账户** —— 通过 Microsoft Graph API 访问：

- **电子邮箱地址**（mail）
- **显示名称**（displayName）
- **名字和姓氏**（givenName、surname）
- **手机号码**（mobilePhone）
- **个人头像**

**用途：** 用于身份认证及在扩展内展示您的用户资料。

**存储：** 这些信息缓存在您的浏览器本地（IndexedDB 和 chrome.storage.local），以便离线使用；其中电子邮箱、显示名称与扩展版本号每天最多一次同步到我们的后端服务器（见 2.3），个人头像不会离开您的浏览器。

#### 2.2 任务数据（用户主动操作，可选）

登录后，扩展会同步您所选数据源的任务数据，同一时间仅有一个数据源生效。

**Google Tasks（默认）** —— 通过 Google Tasks API（`tasks.googleapis.com`）：

- 任务列表、任务及子任务（标题、备注、状态、截止日期、父子关系、排序位置）

**Microsoft To Do（备选）** —— 通过 Microsoft Graph API：

- 待办列表、任务及清单项（标题、状态、截止日期等）

**用途：** 提供具有云端同步功能的任务管理服务。

**存储：** 任务数据存储在本地 IndexedDB 中以便离线使用（每个数据源使用独立数据库），并与对应提供方的 API 服务器进行双向同步。

#### 2.3 用户信息同步（用户主动操作，可选）

**本节对两种数据源（Google Tasks 与 Microsoft To Do）均适用。** 已登录状态下，每天一次（登录时，或打开插件的新标签页/桌面页时），以下用户信息会同步到我们的后端服务器（`api.mstodo.dpdns.org`）：

- 电子邮箱地址
- 显示名称
- 名字和姓氏（仅 Microsoft 账户）
- 手机号码（仅 Microsoft 账户）
- 扩展版本号

该每日同步同时是账号注册请求：某账号首次同步会携带注册标记（`Regist_APP_version`），之后的同步仅更新最近使用的扩展版本号。同一账号每天只记录一次同步，因此同一浏览器登录过的不同账号会各自同步一次。

**用途：** 用于维护用户记录（账号注册）和提供版本支持。该同步每天最多执行一次，且仅在您已登录时进行。

**数据控制方：** 后端服务器由扩展开发者运营。数据安全存储，不会与第三方共享。

#### 2.4 RSS 订阅（仅本地，可选）

RSS 订阅数据（订阅源 URL、标题、标签、描述）存储在您的浏览器本地。如果您已登录，这些数据可能会同步到您的任务账户（默认 Google Tasks，或 Microsoft To Do）中的 "Todo-RSS" 列表下，以实现跨设备同步。

#### 2.5 使用统计（仅本地）

扩展在本地追踪匿名使用统计，包括：

- 操作次数（列表/任务/子任务的新增、编辑、完成、取消完成、移动、删除）
- API 请求次数
- 链接点击次数

**用途：** 用于在数据看板中展示您的使用效率洞察。

**存储：** 统计数据仅存储在您的浏览器本地，位于一个独立的本地 IndexedDB 数据库中，里面只有按日计数器（操作类型 → 次数），不写入任何实体内容（标题、备注、链接）。**不会将任何使用统计数据传输到任何服务器。** 由扩展自身发起的写入（RSS / 价格云同步）记在独立的"自动写入"桶里，不会冒充成您的操作。

#### 2.6 天气数据（可选）

如果您启用了桌面天气小组件，扩展会直接通过 Open-Meteo API（一个免费的开放天气服务）请求天气预报数据，需要使用您的大致地理坐标（经度/纬度）。城市名称查询使用 BigDataCloud 反向地理编码 API。

**用途：** 用于在桌面模式顶栏显示本地天气预报。

**说明：** 地理坐标直接发送至 Open-Meteo 和 BigDataCloud API。我们不会在我们的服务器上收集、存储或处理您的位置数据。天气数据在浏览器本地缓存最多 30 分钟，以减少 API 请求。

#### 2.7 桌面模式数据（仅本地，可选）

桌面模式在浏览器本地存储以下数据：

- 收藏网站（名称、URL、标签、图标、排序）
- 搜索引擎偏好
- 背景图片设置
- 小组件显示偏好（天气、时钟、每日一言、番茄钟、便签、Markdown 文档、白板）
- 空闲特效设置（雪花、下雨、樱花、萤火虫、石封开采、矿工散步）

**存储：** 如果您已登录，收藏网站会同步到您的任务账户（默认 Google Tasks，或 Microsoft To Do）中的「Todo-Desktop」列表下，以实现跨设备同步。其他所有桌面设置仅存储在您的浏览器本地存储中。

#### 2.8 便签、Markdown 文档与白板（仅本地，可选）

您自己的创作内容——便签（文本与图片）、Markdown 文档（文本与图片）、白板画布（笔迹与标注）——存储在浏览器本地的专用 IndexedDB 数据库（`StickyNotesDB`、`MarkdownDocsDB`、`WhiteboardDB`）中。图片以 Blob 数据形式与文本分离存储。

**存储：** 这些内容不会离开您的浏览器，也不会同步到任何服务器；退出登录时同样保留，因为它们是您自己的作品而非账号数据。删除方式为卸载本扩展或清除该扩展的浏览器数据。

#### 2.9 番茄钟（仅本地，可选）

番茄钟计时器状态（运行状态、剩余时间、每日完成次数）存储在浏览器本地的 localStorage 中。

**存储：** 番茄钟数据不会离开您的浏览器。

#### 2.10 数据看板（仅本地）

数据看板基于您的任务数据展示使用效率洞察。所有统计数据（概览计数、到期分布、完成趋势、列表分布）均从 IndexedDB 本地数据与第 2.5 条所述的本地按日事件计数实时计算得出。

**存储：** 看板统计数据实时从本地数据计算，不会传输到任何服务器。它们保存在独立的本地统计数据库（见第 2.5 条）中；任务完成日志仍留在任务数据库中，用于提供精确的完成时间。

#### 2.11 版本检测（可选）

当您打开桌面设置面板时，桌面模式页面会将当前扩展版本号发送至我们的后端服务器（`api.mstodo.dpdns.org`），用于检测当前版本是否仍受支持（多版本白名单比对）。不会发送任何用户标识、账户信息或其他个人数据。

**用途：** 在有新版本可用时提醒您更新扩展。

**说明：** 本次检测不会在服务器存储版本号。检测仅在您打开桌面设置时执行，不会进行任何自动后台检测。

#### 2.12 从 Microsoft To Do 迁移（用户主动操作，可选）

如果您使用迁移功能，需要同时授权两个账户：Microsoft 账户作为迁移来源（只读），Google 账户作为迁移目标。扩展会读取您的 Microsoft To Do 列表、任务及清单项，并写入您的 Google Tasks 账户。

**存储：** 迁移在您的浏览器内完成，数据在 Microsoft Graph API 与 Google Tasks API 之间直接流转。我们不会在服务器上存储迁移内容；若使用了 Google 中转节点（见第 5 条），Google 侧请求会与常规同步一样经该节点转发。您原有的 Microsoft To Do 数据不会被修改或删除。写入前，扩展会将标题与截止日期与您现有的 Google Tasks 比对，避免产生重复任务。

#### 2.13 价格跟踪（用户主动操作，可选）

如果您使用价格跟踪功能，需要由您主动指定要关注的商品页面（例如购物网站的商品详情页）。

**本地记录的内容：**

- 商品 URL、商品标题、站点域名及其所属平台
- 从页面读到的最新价格
- 每个商品的价格历史序列（时间戳 + 价格），上限 500 个点 / 180 天
- 您的检查频率与通知开关偏好

**价格的读取方式：** 扩展会打开商品页面（若当前标签页已打开该商品，则直接读取当前页；否则在后台标签页打开），并注入一个**只读**的探针脚本，读取页面上已经渲染出来的价格。扩展不会提交表单、不会登录、不会加入购物车、不会下单。

**存储：** 商品数据与价格历史存储在您的浏览器（`chrome.storage.local`）。如果您已登录，商品列表可能会同步到您的任务账户（默认 Google Tasks，或 Microsoft To Do）中的「Todo-Price」列表下，以实现跨设备同步；价格历史本身不同步。

**通知：** 当降价幅度达到设定门槛时，扩展会弹出本地系统通知，内容包含商品名称与降价前后的价格。

**我们不会收到您的价格跟踪数据。** 取价全程在您的浏览器内完成，直接访问您指定的购物站点，我们的服务器不参与价格请求。

### 3. 我们不收集的数据

- 我们**不**收集您的浏览历史
- 我们**不**读取或传输您访问的网页内容（内容脚本仅扫描 RSS 订阅源的 `<link>` 标签）
- 我们**不**访问您在 Gmail、Google 日历、Google 云端硬盘等其他 Google 服务中的数据，本扩展仅申请 Tasks 与基本资料授权
- 我们**不**收集 13 岁以下儿童的个人数据
- 我们**不**将您的数据出售或分享给第三方用于广告，也不会将 Google 用户数据用于训练人工智能或机器学习模型
- 我们**不**使用 Google API 用户数据生成、创建或传播 AI 生成的未经当事人同意的私密图像（NCII）；本扩展不具备任何图像生成能力
- 我们**不**将您的数据用于本政策所述以外的任何目的
- 我们**不**在任何购物网站代您下单、提交表单、登录或执行其他操作

### 4. 使用的权限

本扩展声明以下权限与主机访问范围。

| 权限 / 主机 | 用途 |
|---|---|
| `identity` | Google OAuth 2.0 登录（默认）与 Microsoft OAuth 2.0 登录 |
| `identity.email` | 读取已登录账号的邮箱地址，用于账号登记 |
| `storage` | 在本地存储任务、设置和令牌 |
| `alarms` | 安排任务到期提醒与价格周期检查 |
| `notifications` | 显示任务提醒与降价通知 |
| `search` | 与浏览器搜索功能集成 |
| `scripting` | 向您主动选定用于价格跟踪的商品页注入只读取价探针 |
| `sidePanel` | 展示包含关注商品的价格跟踪侧栏 |
| `content_scripts` | 在网页上检测 RSS 订阅源（仅只读扫描 `<link>` 标签） |
| `https://tasks.googleapis.com/*` | Google Tasks API 同步 |
| `https://oauth2.googleapis.com/*` | Google 令牌刷新、撤销与令牌信息查询 |
| `https://graph.microsoft.com/*` | Microsoft To Do API 同步（可选） |
| `https://*.dpdns.org/*` | 自有中转节点（`api.mstodo.dpdns.org` 与 `api.gtodo.dpdns.org`）：Google OAuth 授权码交换、令牌刷新与 API 转发 |
| `<all_urls>` | 在任意网页检测 RSS 订阅源（仅只读扫描 `<link>` 标签）、读取您选定用于价格跟踪的商品页上已渲染的价格，同时覆盖 Google 用户信息与头像地址 |

### 5. 第三方服务

本扩展仅在使用相应功能时与以下第三方服务交互：

| 服务 | 使用时机 | 共享数据 |
|---|---|---|
| Google Tasks API (tasks.googleapis.com) | Google 数据源：登录与任务同步 | OAuth 令牌、任务数据 |
| Google OAuth (accounts.google.com) | Google 登录 | OAuth 授权码 |
| Google 令牌端点 (oauth2.googleapis.com) | 令牌刷新、撤销与令牌信息查询 | OAuth 令牌、客户端 ID |
| Google 用户信息 (www.googleapis.com) | 用户资料展示 | Access Token |
| Google 头像图片 (lh3–lh6.googleusercontent.com) | 头像展示 | 图片 URL |
| Microsoft Graph API (graph.microsoft.com) | Microsoft 数据源：登录与任务同步 | OAuth 令牌、任务数据 |
| Microsoft 登录 (login.microsoftonline.com) | Microsoft 登录 | OAuth 授权信息 |
| Open-Meteo API | 天气小组件（直连，无代理） | 地理坐标 |
| BigDataCloud API | 反向地理编码（城市名称查询） | 地理坐标 |
| Google Favicon 服务 | 网站图标（通过自有中转节点） | 网站域名 |
| 自有中转节点 (api.mstodo.dpdns.org / api.gtodo.dpdns.org) | Google 中转模式（中国大陆长期使用时）：OAuth 授权码交换、令牌刷新与 Google API 请求经这些节点转发 | OAuth 授权码、令牌，以及被转发的请求 URL 与请求头 |
| 您选定用于价格跟踪的购物站点（如 jd.com、taobao.com、tmall.com、amazon.com、ebay.com） | 价格跟踪：读取商品页上已渲染的价格 | 商品页请求本身（由您的浏览器或后台标签页发出）；不发送订单与账号数据 |

**说明：** 通过 Google API 获取的用户数据另受第 6 条「Google API 服务用户数据政策与有限使用」约束。

### 6. Google API 服务用户数据政策与有限使用

**有限使用声明：** ToDo Hub 对通过 Google API 获取的信息的使用，以及向任何其他应用传输该等信息的行为，均将遵守 [Google API 服务用户数据政策](https://developers.google.com/terms/api-services-user-data-policy)（Google API Services User Data Policy），包括其中的有限使用（Limited Use）要求。

具体而言，我们对 Google 用户数据作出以下承诺：

- 仅将 Google 用户数据用于提供或改进本政策中明确说明、且用户可见的功能（任务管理、跨设备同步、账户资料展示）；
- 不将 Google 用户数据出售给第三方；
- 不将 Google 用户数据用于广告目的，包括个性化广告、再营销或受众定向；
- 不将 Google 用户数据用于训练或改进通用/基础人工智能或机器学习模型；
- 不将 Google 用户数据用于生成、创建或传播 AI 生成的未经当事人同意的私密图像（NCII），本扩展不具备图像生成能力；
- 不将 Google 用户数据用于确定信用度、放贷目的或与之相关的用途；
- 不允许人工读取 Google 用户数据，除非：您对特定数据作出明确同意、出于安全目的（如调查滥用行为）确有必要，或法律强制要求。

我们仅在本政策明确说明的范围内与我们的后端服务器共享 Google 用户数据（电子邮箱地址、显示名称、扩展版本号，见第 2.3 条），该等共享同样受上述有限使用要求约束。更多关于 Google 如何处理数据的信息，请参阅 [Google 隐私权政策](https://policies.google.com/privacy)。

### 7. 数据安全

- OAuth 令牌（Access Token、Refresh Token）存储在您的浏览器本地，仅传输至 Google 或 Microsoft 自身的认证与 API 端点；使用中转模式时会额外传输至我们的中转节点。
- 所有 API 通信均使用 HTTPS 加密，包括经中转节点转发的请求。
- 经中转节点转发的请求会携带 `X-API-Key` 请求头，以便节点拒绝未授权的客户端。中转节点不会在其数据库中持久化任务内容或令牌，其数据库仅存储第 2.3 条所述的账户记录（两种数据源）。
- 第 2.3 条所述的账户记录接口额外使用 HMAC-SHA256 签名验证来确保请求完整性。

### 8. 数据保留与删除

- 所有本地存储的数据（任务、令牌、设置、统计）均存储在您的浏览器中，您可以随时通过以下方式删除：
  - 卸载本扩展
  - 使用扩展内的"退出登录"功能（将清除所有本地数据）
  - 清除该扩展的浏览器数据
- 使用统计（第 2.5 条）存放在独立的本地统计数据库中，**退出登录时会刻意保留**，因为它是设备级的使用记录而不是任务内容；卸载本扩展或清除该扩展的浏览器数据即可将其删除。
- 您的创作内容（便签、Markdown 文档、白板）同样在退出登录时保留，删除方式为卸载本扩展或清除该扩展的浏览器数据。
- 价格跟踪的商品列表与价格历史存放在浏览器本地，删除方式为在价格跟踪界面移除对应商品，或清除该扩展的浏览器数据。
- 您也可以随时撤销本扩展对账户的访问授权：
  - Google：前往 [Google 账号第三方访问权限](https://myaccount.google.com/permissions)，移除 ToDo Hub 的访问权限；撤销后我们将无法继续访问您的 Google 用户数据。
  - Microsoft：前往 [Microsoft 应用与服务的授权管理](https://account.live.com/consent/Manage) 移除授权。
- 服务器端的用户记录可通过联系我们申请删除（见第 10 条），我们将在核实后及时删除。

### 9. 政策变更

我们可能会不时更新本隐私权政策。更新后的版本将在扩展商店页面和/或我们的项目仓库中发布，并同步更新生效日期与最后更新日期。若变更涉及 Google 用户数据的使用方式，我们会在生效前通过扩展内提示或商店页面公告予以说明。

### 10. 联系方式

如果您对本隐私权政策有任何疑问，或希望申请删除您的数据，请通过以下方式联系我们：

- GitHub Issues: https://github.com/cuifuq7/ms-todo-page/issues
