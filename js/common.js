/**
 * ToDo Hub 官网共享模块
 * 提供子页面（privacy/ / terms/ / app/ / price-tracker.html 等）共用的：
 *   - 导航栏 HTML
 *   - 页脚 HTML
 *   - 公共 i18n 键（nav / footer）
 *   - 语言切换核心逻辑
 *
 * 用法：
 *   1. HTML 中放置 <div id="nav-placeholder"></div> 和 <div id="footer-placeholder"></div>
 *   2. 在 inline <script> 之前引入本文件：<script src="js/common.js"></script>
 *   3. 用 extendI18n() 注入页面特有 i18n 键
 *   4. 如需页面特有后处理，定义 window.afterUpdate = function() { ... }
 */

/* ========== 访问统计配置（双通道） ==========
 * 1. Abacus：页脚展示的实时“总访问量”。/hit 一次请求即完成计次并返回最新值，无缓存，
 *    清空 ABACUS_NAMESPACE 或 ABACUS_KEY 即关闭页脚访问量显示。
 *    管理地址（重置/改值需 admin key，勿提交到仓库）：
 *    https://abacus.jasoncameron.dev/create | /set | /reset
 *    “同时在线”复用同一计数器：每次加载向当前 1 分钟时间桶（键前缀 ABACUS_ONLINE_PREFIX）
 *    打点一次，汇总最近 ABACUS_ONLINE_WINDOW 分钟的桶值作为近似在线人数；
 *    留空 ABACUS_ONLINE_PREFIX 即关闭在线人数显示。
 * 2. GoatCounter：只做明细分析（Pages / Referer / 设备），不参与页脚展示。
 *    后台 https://mstodohub.goatcounter.com，留空则不发送打点。
 * 说明：两者均不使用 Cookie、不采集个人信息
 */
window.ABACUS_NAMESPACE = 'mstodo.dpdns.org';
window.ABACUS_KEY = 'visits';
window.ABACUS_ONLINE_PREFIX = 'online-';
window.ABACUS_ONLINE_WINDOW = 5;
window.GOATCOUNTER_CODE = 'mstodohub';

/* ========== 站点根路径 ==========
 * 子页面可能位于 /privacy/、/terms/、/app/ 等目录，站点也可能部署在二级路径
 * （如 GitHub Pages 的 /ms-todo-page/），因此 nav/footer 不能写死相对路径。
 * 由本脚本自身的 URL 反推站点根，使同一份 nav/footer 在任意层级都可用。
 */
window.SITE_ROOT = (function() {
    var src = (document.currentScript && document.currentScript.src) || '';
    if (!src) {
        var list = document.getElementsByTagName('script');
        for (var i = 0; i < list.length; i++) {
            if (/\/js\/common\.js(\?|$)/.test(list[i].src)) { src = list[i].src; break; }
        }
    }
    if (!src) return '/';
    return src.replace(/js\/common\.js.*$/, '');
})();

/* ========== 共享导航栏 HTML ========== */
window.NAV_HTML = '<nav>' +
    '<div class="logo"><a href="' + window.SITE_ROOT + '"><img src="' + window.SITE_ROOT + 'img/logo/logo.png" alt="ToDo Hub Logo"> ToDo Hub</a></div>' +
    '<div class="nav-links">' +
        '<a href="' + window.SITE_ROOT + '"><i class="fa-solid fa-house"></i> <span data-i18n="nav-home">首页</span></a>' +
        '<a href="' + window.SITE_ROOT + 'privacy/"><i class="fa-solid fa-lock"></i> <span data-i18n="nav-privacypolicy">隐私政策</span></a>' +
        '<a href="' + window.SITE_ROOT + 'terms/"><i class="fa-solid fa-file-contract"></i> <span data-i18n="nav-terms">服务条款</span></a>' +
        '<a href="' + window.SITE_ROOT + 'price-tracker.html"><i class="fa-solid fa-tags"></i> <span data-i18n="nav-pricetracker">价格跟踪</span></a>' +
        '<div class="nav-lang" role="button" tabindex="0" onclick="toggleLanguage()"><i class="fa-solid fa-globe"></i> <span id="lang-btn-text">English</span></div>' +
    '</div>' +
'</nav>';

/* ========== 共享页脚 HTML ========== */
window.FOOTER_HTML = '<footer>' +
    '<div class="footer-links">' +
        '<a href="https://github.com/cuifuq7/ms-todo" target="_blank"><i class="fa-brands fa-github"></i> <span data-i18n="footer-repo">代码仓库</span></a>' +
        '<a href="https://github.com/cuifuq7/ms-todo/issues" target="_blank"><i class="fa-solid fa-circle-exclamation"></i> <span data-i18n="footer-issue">提交 Issue</span></a>' +
        '<a href="' + window.SITE_ROOT + '"><i class="fa-solid fa-house"></i> <span data-i18n="footer-home">返回首页</span></a>' +
        '<a href="' + window.SITE_ROOT + 'app/"><i class="fa-solid fa-download"></i> <span data-i18n="footer-app">应用入口</span></a>' +
        '<a href="' + window.SITE_ROOT + 'privacy/"><i class="fa-solid fa-lock"></i> <span data-i18n="footer-privacy">隐私政策</span></a>' +
        '<a href="' + window.SITE_ROOT + 'terms/"><i class="fa-solid fa-file-contract"></i> <span data-i18n="footer-terms">服务条款</span></a>' +
        '<a href="' + window.SITE_ROOT + 'price-tracker.html"><i class="fa-solid fa-tags"></i> <span data-i18n="footer-pricetracker">价格跟踪</span></a>' +
        '<a href="https://github.com/cuifuq7" target="_blank"><i class="fa-solid fa-user"></i> <span data-i18n="footer-contact">联系作者</span></a>' +
    '</div>' +
    '<p class="footer-copyright">&copy; 2026 ToDo Hub. <span data-i18n="footer-copy">基于 Google Tasks 与 Microsoft To Do 官方 API 构建，与 Google LLC 及微软公司均无附属关系。</span></p>' +
    '<p class="footer-copyright" style="margin-top: 0.5rem;" data-i18n="footer-version">当前版本 v5.6.2.6 | 更新于 2026-12-22</p>' +
'</footer>';

/* ========== 公共 i18n 键（nav / footer） ========== */
window.COMMON_I18N = {
    'zh': {
        'nav-home': '首页',
        'nav-privacypolicy': '隐私政策',
        'nav-pricetracker': '价格跟踪',
        'nav-terms': '服务条款',
        'footer-repo': '代码仓库',
        'footer-issue': '提交 Issue',
        'footer-contact': '联系作者',
        'footer-home': '返回首页',
        'footer-app': '应用入口',
        'footer-privacy': '隐私政策',
        'footer-pricetracker': '价格跟踪',
        'footer-terms': '服务条款',
        'footer-copy': '基于 Google Tasks 与 Microsoft To Do 官方 API 构建，与 Google LLC 及微软公司均无附属关系。',
        'footer-version': '当前版本 v5.6.2.6 | 更新于 2026-12-22',
        'footer-online': '当前在线 {n} 人',
        'footer-visitors': '本站总访问量 {n} 次'
    },
    'en': {
        'nav-home': 'Home',
        'nav-privacypolicy': 'Privacy Policy',
        'nav-pricetracker': 'Price Tracker',
        'nav-terms': 'Terms of Service',
        'footer-repo': 'Repository',
        'footer-issue': 'Submit Issue',
        'footer-contact': 'Contact Author',
        'footer-home': 'Back to Home',
        'footer-app': 'App Entry',
        'footer-privacy': 'Privacy Policy',
        'footer-pricetracker': 'Price Tracker',
        'footer-terms': 'Terms of Service',
        'footer-copy': 'Built on the official Google Tasks and Microsoft To Do APIs. Not affiliated with Google LLC or Microsoft.',
        'footer-version': 'Version v5.6.2.6 | Updated 2026-12-22',
        'footer-online': 'Online now: {n}',
        'footer-visitors': 'Total page views: {n}'
    }
};

/* ========== 核心状态与钩子 ========== */
window.i18n = JSON.parse(JSON.stringify(window.COMMON_I18N));
window.currentLang = navigator.language.startsWith('zh') ? 'zh' : 'en';
window.afterUpdate = null;

/**
 * 合并页面特有 i18n 键到共享对象
 * @param {Object} pageI18n - 格式与 COMMON_I18N 相同：{ zh: {...}, en: {...} }
 */
window.extendI18n = function(pageI18n) {
    ['zh', 'en'].forEach(function(lang) {
        if (pageI18n[lang]) {
            Object.keys(pageI18n[lang]).forEach(function(key) {
                window.i18n[lang][key] = pageI18n[lang][key];
            });
        }
    });
};

/** 获取当前语言代码 */
window.getCurrentLang = function() {
    return window.currentLang;
};

/* ========== 访问统计（GoatCounter） ========== */
window.visitorCount = null;
window.onlineCount = null;

/**
 * 在页脚插入同时在线与总访问量占位行
 * 由 initCommon() 调用，index.html 与子页面共用同一套逻辑
 */
window.injectVisitorFooter = function() {
    var footer = document.querySelector('footer');
    if (!footer) return;
    if (window.ABACUS_NAMESPACE && window.ABACUS_ONLINE_PREFIX && !document.getElementById('footer-online')) {
        var po = document.createElement('p');
        po.className = 'footer-visitors';
        po.id = 'footer-online';
        po.innerHTML = '<i class="fa-solid fa-signal"></i> <span id="footer-online-text"></span>';
        footer.appendChild(po);
    }
    if (window.ABACUS_NAMESPACE && window.ABACUS_KEY && !document.getElementById('footer-visitors')) {
        var p = document.createElement('p');
        p.className = 'footer-visitors';
        p.id = 'footer-visitors';
        p.innerHTML = '<i class="fa-solid fa-chart-simple"></i> <span id="footer-visitors-text"></span>';
        footer.appendChild(p);
    }
    window.renderVisitorCount();
};

/** 数字格式化：Abacus 返回 number，GoatCounter 返回带千分位的 string */
window.formatVisitorCount = function(value) {
    if (value == null || value === '') return '--';
    var num = Number(String(value).replace(/,/g, ''));
    if (!isFinite(num)) return String(value);
    return num.toLocaleString(window.currentLang === 'zh' ? 'zh-CN' : 'en-US');
};

/** 按当前语言渲染同时在线与访问量文案（语言切换时由 updateContent 触发） */
window.renderVisitorCount = function() {
    var dict = window.i18n[window.currentLang] || {};
    var onlineText = document.getElementById('footer-online-text');
    if (onlineText) {
        var onlineTpl = dict['footer-online'] || '当前在线 {n} 人';
        onlineText.innerText = onlineTpl.replace('{n}', window.formatVisitorCount(window.onlineCount));
    }
    var text = document.getElementById('footer-visitors-text');
    if (!text) return;
    var tpl = dict['footer-visitors'] || '本站总访问量 {n} 次';
    text.innerText = tpl.replace('{n}', window.formatVisitorCount(window.visitorCount));
};

/**
 * 拉取同时在线人数（近似）：按 1 分钟时间桶统计最近 N 分钟内的活跃访客数。
 * 首次加载时对当前分钟桶执行 /hit（计次并返回最新值），其余桶与后续刷新只读 /get；
 * Abacus 键有 6 个月滑动过期，历史分钟桶会自动清理。
 * @param {boolean} doHit - 是否对当前分钟桶计次（初始化 true，定时刷新 false）
 */
window.loadOnlineCount = function(doHit) {
    if (!window.ABACUS_NAMESPACE || !window.ABACUS_ONLINE_PREFIX) return;
    var total = Math.max(1, Math.min(10, Number(window.ABACUS_ONLINE_WINDOW) || 5));
    var currentBucket = Math.floor(Date.now() / 60000);
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, 4000) : null;
    var base = 'https://abacus.jasoncameron.dev/';
    var ns = encodeURIComponent(window.ABACUS_NAMESPACE) + '/';

    function fetchBucket(action, bucket) {
        var opts = { cache: 'no-store' };
        if (ctrl) opts.signal = ctrl.signal;
        return fetch(base + action + '/' + ns + encodeURIComponent(window.ABACUS_ONLINE_PREFIX + bucket), opts)
            .then(function(res) {
                if (res.status === 404) return 0;
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function(data) {
                return data && data.value != null ? Number(data.value) : null;
            })
            .catch(function() { return null; });
    }

    var tasks = [];
    for (var i = 0; i < total; i++) {
        tasks.push(fetchBucket(i === 0 && doHit ? 'hit' : 'get', currentBucket - i));
    }
    Promise.all(tasks).then(function(values) {
        if (timer) clearTimeout(timer);
        if (!values.some(function(v) { return v != null; })) return;
        var sum = values.reduce(function(acc, v) { return acc + (v == null ? 0 : v); }, 0);
        window.onlineCount = sum;
        window.renderVisitorCount();
    });
};

/**
 * 拉取页脚实时总量：Abacus /hit 每次请求自增并返回最新值，刷新即可看到最新数字。
 * 失败（超时 / 限流 / 服务不可用）时降级读 GoatCounter 总量。
 */
window.loadVisitorCount = function() {
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, 4000) : null;
    function finish(value) {
        if (timer) clearTimeout(timer);
        if (value == null) return;
        window.visitorCount = value;
        window.renderVisitorCount();
    }
    var opts = { cache: 'no-store' };
    if (ctrl) opts.signal = ctrl.signal;

    fetch('https://abacus.jasoncameron.dev/hit/' +
        encodeURIComponent(window.ABACUS_NAMESPACE) + '/' + encodeURIComponent(window.ABACUS_KEY), opts)
        .then(function(res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(function(data) {
            if (data && data.value != null) finish(data.value);
            else window.loadGoatCounterTotal(finish);
        })
        .catch(function() {
            if (timer) clearTimeout(timer);
            window.loadGoatCounterTotal(finish);
        });
};

/** 降级方案：读取 GoatCounter 站点总量（该接口约 4 小时缓存） */
window.loadGoatCounterTotal = function(done) {
    var code = window.GOATCOUNTER_CODE;
    if (!code) return;
    fetch('https://' + code + '.goatcounter.com/counter/TOTAL.json', { cache: 'no-store' })
        .then(function(res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(function(data) {
            if (data && data.count != null) done(data.count);
        })
        .catch(function() {
            // 两个来源都不可用时保持 "--"，不影响页面其他功能
        });
};

/** 初始化访问统计：GoatCounter 打点（明细）+ Abacus 实时总量（页脚展示） */
window.initVisitorCount = function() {
    // 1) 明细打点：官方支持的无 JS 图片方式，不引入 gc.zgo.at（该 CDN 国内常不可达）
    if (window.GOATCOUNTER_CODE) {
        var hit = new Image();
        hit.src = 'https://' + window.GOATCOUNTER_CODE + '.goatcounter.com/count' +
            '?p=' + encodeURIComponent(location.pathname + location.search) +
            '&t=' + encodeURIComponent(document.title || '') +
            '&r=' + encodeURIComponent(document.referrer || '') +
            '&rnd=' + Date.now().toString(36);
    }

    // 2) 页脚实时总量：一次请求同时完成计次与取数
    if (window.ABACUS_NAMESPACE && window.ABACUS_KEY) window.loadVisitorCount();

    // 3) 页脚同时在线人数：分钟时间桶汇总，页面可见时每分钟只读刷新一次窗口
    if (window.ABACUS_NAMESPACE && window.ABACUS_ONLINE_PREFIX) {
        window.loadOnlineCount(true);
        if (!window._onlineTimer) {
            window._onlineTimer = setInterval(function() {
                if (!document.hidden) window.loadOnlineCount(false);
            }, 60000);
            document.addEventListener('visibilitychange', function() {
                if (!document.hidden) window.loadOnlineCount(false);
            });
        }
    }
};

/** 更新所有 [data-i18n] 元素的文本，末尾调用 afterUpdate 钩子 */
window.updateContent = function() {
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (window.i18n[window.currentLang] && window.i18n[window.currentLang][key]) {
            if (key === 'version-badge') {
                el.innerHTML = window.i18n[window.currentLang][key];
            } else {
                el.innerText = window.i18n[window.currentLang][key];
            }
        }
    });
    var langBtn = document.getElementById('lang-btn-text');
    if (langBtn) langBtn.innerText = window.currentLang === 'zh' ? 'English' : '中文';
    window.renderVisitorCount();
    if (typeof window.afterUpdate === 'function') {
        window.afterUpdate();
    }
};

/** 切换中英文 */
window.toggleLanguage = function() {
    window.currentLang = window.currentLang === 'zh' ? 'en' : 'zh';
    window.updateContent();
};

/**
 * 初始化导航菜单：
 *  - 所有页面共用同一套菜单（由 NAV_HTML 注入）
 *  - 页面链接按当前路径高亮，首页锚点链接按滚动位置高亮
 *  - 站内锚点点击平滑滚动、更新地址栏 hash，不触发整页刷新
 *  - 同步吸顶导航高度作为锚点滚动偏移，避免标题被遮挡
 */
window.initNavMenu = function() {
    var nav = document.querySelector('nav');
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('.nav-links a'));
    if (!links.length) return;

    function normalizePath(pathname) {
        return (pathname || '').replace(/index\.html$/, '');
    }
    var currentPath = normalizePath(location.pathname);
    var rootPath = '/';
    try {
        rootPath = normalizePath(new URL(window.SITE_ROOT || '/', location.href).pathname);
    } catch (e) {
        rootPath = '/';
    }
    if (rootPath !== '/' && rootPath.charAt(rootPath.length - 1) === '/') {
        rootPath = rootPath.slice(0, -1);
    }
    var isHome = currentPath === rootPath || currentPath === rootPath + '/';

    function syncScrollPadding() {
        document.documentElement.style.scrollPaddingTop = (nav.offsetHeight + 12) + 'px';
    }
    syncScrollPadding();
    window.addEventListener('resize', syncScrollPadding);

    // 语言切换按钮支持键盘操作
    var langBtn = nav.querySelector('.nav-lang');
    if (langBtn) {
        langBtn.addEventListener('keydown', function(ev) {
            if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                window.toggleLanguage();
            }
        });
    }

    // 解析每个链接：页面链接 / 站内锚点链接
    var pageLinks = [];
    var anchorLinks = [];
    links.forEach(function(link) {
        var href = link.getAttribute('href') || '';
        var hashIndex = href.indexOf('#');
        var pathPart = hashIndex === -1 ? href : href.slice(0, hashIndex);
        var hash = hashIndex === -1 ? '' : href.slice(hashIndex);
        var targetPath = '';
        if (pathPart) {
            try { targetPath = normalizePath(new URL(pathPart, location.href).pathname); } catch (e) { targetPath = ''; }
        }
        var linkPath = targetPath || currentPath;
        if (hash) {
            anchorLinks.push({ link: link, hash: hash, path: linkPath });
        } else if (linkPath) {
            pageLinks.push({ link: link, path: linkPath });
        }
    });

    function clearActive() {
        links.forEach(function(link) {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        });
    }

    // 页面链接：当前路径匹配时高亮（首页单独匹配根路径）
    function isRootPath(p) {
        return p === rootPath || p === rootPath + '/' || p === '/';
    }
    var currentPageLink = null;
    if (isHome) {
        for (var h = 0; h < pageLinks.length; h++) {
            if (isRootPath(pageLinks[h].path)) {
                currentPageLink = pageLinks[h].link;
                break;
            }
        }
    } else {
        var candidates = pageLinks.filter(function(item) {
            return item.path !== '/' && item.path !== '' && !isRootPath(item.path);
        });
        candidates.sort(function(a, b) { return b.path.length - a.path.length; });
        for (var i = 0; i < candidates.length; i++) {
            var p = candidates[i].path;
            if (currentPath === p || currentPath === p + '/' || currentPath.indexOf(p.charAt(p.length - 1) === '/' ? p : p + '/') === 0) {
                currentPageLink = candidates[i].link;
                break;
            }
        }
    }

    // 首页链接：已在首页时只平滑回顶，不刷新页面（避免重复计次）
    pageLinks.forEach(function(item) {
        if (!isRootPath(item.path)) return;
        item.link.addEventListener('click', function(ev) {
            if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
            if (!isHome) return;
            ev.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (history.pushState) history.pushState(null, '', location.pathname + location.search);
            setActive(item.link);
        });
    });

    // 首页锚点链接：点击平滑滚动（不刷新页面，避免重复计次）
    anchorLinks.forEach(function(item) {
        item.link.addEventListener('click', function(ev) {
            if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
            if (item.path !== currentPath) return;
            var target = document.getElementById(item.hash.slice(1));
            if (!target) return;
            ev.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (history.pushState) history.pushState(null, '', item.hash);
            else location.hash = item.hash;
            setActive(item.link);
        });
    });

    function setActive(link) {
        clearActive();
        if (link) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'true');
        } else if (currentPageLink) {
            currentPageLink.classList.add('active');
            currentPageLink.setAttribute('aria-current', 'page');
        }
    }

    // 首页滚动联动高亮当前区块
    var visibleAnchors = anchorLinks.filter(function(item) {
        return isHome && item.path === currentPath && document.getElementById(item.hash.slice(1));
    });
    if (visibleAnchors.length) {
        var ticking = false;
        var updateByScroll = function() {
            ticking = false;
            var probe = window.scrollY + nav.offsetHeight + 96;
            var activeItem = null;
            visibleAnchors.forEach(function(item) {
                var el = document.getElementById(item.hash.slice(1));
                if (!el) return;
                var top = el.getBoundingClientRect().top + window.scrollY;
                if (top <= probe) activeItem = item;
            });
            setActive(activeItem ? activeItem.link : null);
        };
        var onScroll = function() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(updateByScroll);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        updateByScroll();
    } else {
        setActive(null);
    }
};

/**
 * 初始化：注入 nav/footer，合并页面 i18n，设置初始内容
 * 由 DOMContentLoaded 自动调用
 */
window.initCommon = function() {
    var navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) navPlaceholder.outerHTML = window.NAV_HTML;
    var footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) footerPlaceholder.outerHTML = window.FOOTER_HTML;
    window.initNavMenu();
    window.injectVisitorFooter();
    window.initVisitorCount();
    window.updateContent();
};

document.addEventListener('DOMContentLoaded', function() {
    window.initCommon();
});
