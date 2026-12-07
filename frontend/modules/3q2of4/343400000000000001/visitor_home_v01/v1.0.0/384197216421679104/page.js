const { reactive, computed, ref, onMounted, onUnmounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createBlock, withCtx, Fragment, renderList, normalizeStyle, normalizeClass, toDisplayString, createCommentVNode, createTextVNode, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "portal-home" };
const _hoisted_2 = {
  key: 0,
  class: "section-block notice-section"
};
const _hoisted_3 = { class: "section-body" };
const _hoisted_4 = { class: "notice-left" };
const _hoisted_5 = {
  key: 0,
  class: "notice-carousel block-skeleton"
};
const _hoisted_6 = ["onClick"];
const _hoisted_7 = ["src"];
const _hoisted_8 = { class: "slide-icon" };
const _hoisted_9 = { class: "slide-content" };
const _hoisted_10 = { class: "slide-title" };
const _hoisted_11 = {
  key: 0,
  class: "slide-summary"
};
const _hoisted_12 = { class: "slide-date" };
const _hoisted_13 = {
  key: 2,
  class: "duo-flag"
};
const _hoisted_14 = {
  key: 2,
  class: "notice-carousel notice-empty"
};
const _hoisted_15 = { class: "empty-text" };
const _hoisted_16 = { class: "notice-right" };
const _hoisted_17 = { class: "notice-tabs-row" };
const _hoisted_18 = { class: "tabs-group" };
const _hoisted_19 = {
  key: 0,
  class: "tab-item active"
};
const _hoisted_20 = {
  key: 0,
  class: "notice-list-wrap"
};
const _hoisted_21 = {
  key: 1,
  class: "notice-list-wrap"
};
const _hoisted_22 = { class: "notice-first-title" };
const _hoisted_23 = {
  key: 0,
  class: "notice-first-summary"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "compact-title" };
const _hoisted_26 = { class: "compact-date" };
const _hoisted_27 = {
  key: 2,
  class: "notice-list-wrap"
};
const _hoisted_28 = { class: "list-empty" };
const _hoisted_29 = { class: "empty-text" };
const _hoisted_30 = { class: "section-title-row" };
const _hoisted_31 = { class: "title-icon" };
const _hoisted_32 = { class: "title-name" };
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "section-body" };
const _hoisted_35 = {
  key: 0,
  class: "block-skeleton news-loading"
};
const _hoisted_36 = {
  key: 0,
  class: "news-body"
};
const _hoisted_37 = ["onClick"];
const _hoisted_38 = ["src"];
const _hoisted_39 = {
  key: 1,
  class: "cover-icon"
};
const _hoisted_40 = {
  key: 2,
  class: "highlight-badge"
};
const _hoisted_41 = { class: "news-info" };
const _hoisted_42 = { class: "news-title-left" };
const _hoisted_43 = {
  key: 0,
  class: "news-summary-left"
};
const _hoisted_44 = { class: "news-meta" };
const _hoisted_45 = { key: 0 };
const _hoisted_46 = { key: 1 };
const _hoisted_47 = { key: 2 };
const _hoisted_48 = { class: "news-right" };
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "mini-text" };
const _hoisted_51 = { class: "mini-title" };
const _hoisted_52 = {
  key: 0,
  class: "mini-summary"
};
const _hoisted_53 = { class: "news-meta" };
const _hoisted_54 = { key: 0 };
const _hoisted_55 = { key: 1 };
const _hoisted_56 = ["src"];
const _hoisted_57 = {
  key: 1,
  class: "cover-icon"
};
const _hoisted_58 = {
  key: 2,
  class: "highlight-badge small"
};
const _hoisted_59 = {
  key: 0,
  class: "news-mini-item mini-placeholder"
};
const _hoisted_60 = {
  key: 1,
  class: "course-grid"
};
const _hoisted_61 = ["onClick"];
const _hoisted_62 = ["src"];
const _hoisted_63 = {
  key: 1,
  class: "cover-icon"
};
const _hoisted_64 = {
  key: 2,
  class: "course-price"
};
const _hoisted_65 = { class: "course-info" };
const _hoisted_66 = { class: "course-name" };
const _hoisted_67 = { class: "course-meta" };
const _hoisted_68 = { key: 0 };
const _hoisted_69 = { key: 1 };
const _hoisted_70 = { key: 2 };
const _hoisted_71 = { class: "course-bottom" };
const _hoisted_72 = {
  key: 0,
  class: "hot-score"
};
const _hoisted_73 = {
  key: 1,
  class: "hot-score"
};
const _hoisted_74 = ["onClick"];
const _hoisted_75 = {
  key: 2,
  class: "train-grid"
};
const _hoisted_76 = ["onClick"];
const _hoisted_77 = ["src"];
const _hoisted_78 = {
  key: 1,
  class: "cover-icon"
};
const _hoisted_79 = { class: "train-info" };
const _hoisted_80 = { class: "train-title" };
const _hoisted_81 = { class: "train-meta" };
const _hoisted_82 = { key: 0 };
const _hoisted_83 = { key: 1 };
const _hoisted_84 = { key: 2 };
const _hoisted_85 = {
  key: 0,
  class: "train-summary"
};
const _hoisted_86 = {
  key: 3,
  class: "exam-timeline"
};
const _hoisted_87 = ["onClick"];
const _hoisted_88 = { class: "exam-card" };
const _hoisted_89 = { class: "exam-card-top" };
const _hoisted_90 = { class: "exam-title" };
const _hoisted_91 = { class: "exam-meta" };
const _hoisted_92 = { key: 0 };
const _hoisted_93 = { key: 1 };
const _hoisted_94 = { key: 2 };
const _hoisted_95 = ["onClick"];
const _hoisted_96 = {
  key: 2,
  class: "section-empty"
};
const _hoisted_97 = { class: "empty-text" };
const _hoisted_98 = {
  key: 1,
  class: "home-empty"
};

// --- Browser Console & Prototype Safeguards ---
const CATS_SERVICE = 'visitor_lc_nrfb_cats';        // 栏目获取数据服务（读 lc_nrfb.category_id 元数据 options，逗号分隔栏目名）
const ROWS_SERVICE = 'visitor_lc_nrfb_home_rows';   // 栏目内容数据服务（按栏目名精确匹配，仅审核通过，置顶优先+创建时间倒序+limit）
const DETAIL_ROUTE = '/dynamic/lc_nrfb/visitor-form'; // 详情页（内容发布游客端表单页）
const LIST_ROUTE = '/dynamic/lc_nrfb/visitor-list';   // 列表页（内容发布游客端列表页）
const PAGE_SIZE = 6;                                  // 每栏目取条数
const CAROUSEL_MAX = 5;                               // 首行轮播最大帧数
const HOME_MAX_CATS = 6;                              // 首页最多展示栏目数（第1行双栏目 + 4个单栏目行 = 最多5行）
// 栏目图标：与栏目语义匹配（与 mhwzsy 区块图标风格一致），未命中时回退图标池

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const route = useRoute();
const router = useRouter();

/* ===== 可编辑常量（模板发布/本地调试前可修改） ===== */
const CAT_ICONS = {
  '通知公告': 'fa-solid fa-bullhorn',
  '政策文件': 'fa-solid fa-file-lines',
  '学习资源': 'fa-solid fa-book-open',
  '培训动态': 'fa-solid fa-users',
  '考试信息': 'fa-solid fa-file-pen',
  '其他': 'fa-solid fa-circle-info'
};
const ICON_FALLBACK = ['fa-solid fa-newspaper', 'fa-solid fa-graduation-cap', 'fa-solid fa-video', 'fa-solid fa-landmark', 'fa-solid fa-fire', 'fa-solid fa-star'];
const GRADIENTS = [
  'linear-gradient(135deg, #1a3a6c 0%, #2d5fa8 40%, #3a7bd5 70%, #00d2ff 100%)',
  'linear-gradient(135deg, #0f4d8a 0%, #1e6fc2 40%, #4a90d9 70%, #7db9e8 100%)',
  'linear-gradient(135deg, #1e5799 0%, #2989d8 40%, #7db9e8 70%, #b3d4f0 100%)',
  'linear-gradient(135deg, #0a3d62 0%, #1a5fa0 40%, #3a7bd5 70%, #5fa8e8 100%)',
  'linear-gradient(135deg, #123b6d 0%, #1e6fc2 40%, #2d8fd5 70%, #00b4d8 100%)',
  'linear-gradient(135deg, #0a1e3c 0%, #2d5fa8 50%, #3a7bd5 100%)',
  'linear-gradient(135deg, #14532d 0%, #16a34a 60%, #4ade80 100%)',
  'linear-gradient(135deg, #7c2d12 0%, #ea580c 60%, #fbbf24 100%)'
];
const apiUrl = (path) => (window.__HC_API_URL__ ? window.__HC_API_URL__(path) : path);

/* ===== 站点配置：读 sys.visitor.* 匿名 config 接口（与头部模板 visitor_header_v01 同源同法） ===== */
const siteConf = reactive({ siteName: '', logo: '', bannerTitle: '', bannerSubtitle: '' });
const loadSiteConfig = async () => {
  const keys = [
    ['sys.visitor.siteName', 'siteName'],
    ['sys.visitor.logo', 'logo'],
    ['sys.visitor.bannerTitle', 'bannerTitle'],
    ['sys.visitor.bannerSubtitle', 'bannerSubtitle']
  ];
  const tasks = keys.map(async ([key, field]) => {
    try {
      const resp = await fetch(apiUrl('/system/config/configKey/' + key));
      const json = await resp.json();
      if (json.code === 200 && json.msg && json.msg !== 'false') siteConf[field] = json.msg;
    } catch (e) { /* 配置缺失时使用默认文案 */ }
  });
  await Promise.all(tasks);
};

/* ===== 应用标识：优先从 /app/{appKey} 路由提取，缺省回退 ===== */
const appId = computed(() => {
  const m = route.path.match(/^\/app\/([^/]+)/);
  return m ? m[1] : null;
});
const appPrefix = computed(() => {
  const m = route.path.match(/^(\/app\/[^/]+)/);
  return m ? m[1] : ('/app/' + appId.value);
});
/* ===== 页面根前缀：游客端列表/详情页挂在门户壳 /portal 下，取当前路由 /dynamic/ 之前的层级（本地调试与模板挂载均正确），缺省 appId+/portal ===== */
const pageRoot = computed(() => {
  const idx = route.path.indexOf('/dynamic/');
  return idx > 0 ? route.path.slice(0, idx) : (appPrefix.value + '/portal');
});

/* ===== 通用工具 ===== */
function stripHtml(html) {
  return String(html == null ? '' : html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ').trim();
}
function cutSummary(text, max) {
  const t = stripHtml(text);
  if (!t) return '';
  if (t.length <= max) return t;
  return t.slice(0, max).replace(/[，。；、,.!?！？;:：\s]+$/, '') + '.';
}
// 占位值清洗：平台演示数据形如「发布日期_1」「摘要_2」，不直接展示
const PLACEHOLDER_RE = /^[A-Za-z\u4e00-\u9fa5_]{1,20}_\d{1,6}$/;
function cleanVal(v) {
  if (v == null) return '';
  const s = String(v).trim();
  return PLACEHOLDER_RE.test(s) ? '' : s;
}
function cleanNum(v) {
  const s = cleanVal(v);
  return s && /^\d+$/.test(s) ? s : '';
}
// 媒体地址规范化：viewer 预览页地址转媒体流接口，相对地址补 API base（与参考页 lc_nrfb/list.vue 同法）
function mediaUrl(u) {
  let s = String(u == null ? '' : u).trim();
  if (!s) return '';
  if (s.indexOf('/lowCode/preview/viewer') > -1) s = s.replace('/lowCode/preview/viewer', '/lowCode/file/preview');
  const base = (window.__HC_BASE_API__ || '') || '';
  if (/^\/lowCode\//.test(s) && base && !s.startsWith(base + '/')) s = base + s;
  return s;
}
// 文件 ID → 媒体流地址（cover_image 存 sys_file 雪花 ID，多图英文逗号拼接）
function toMediaUrl(id) {
  const app = appId.value ? '&appId=' + encodeURIComponent(appId.value) : '';
  return mediaUrl('/lowCode/file/preview?id=' + encodeURIComponent(id) + app);
}
// JSON 安全解析：大整数 fileId 直接 JSON.parse 会丢精度，先给 15 位以上裸数字补引号（同参考页 lc_nrfb/list.vue 的 safeJsonParse）
function parseJsonSafe(text) {
  return JSON.parse(String(text).replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"').replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"'));
}
function parseMediaUrls(val) {
  if (val == null || val === '') return [];
  const s = String(val).trim();
  const looksUrl = (u) => /^(https?:)?\/\//.test(u) || /^data:/.test(u) || /^\/profile\//.test(u) || /^\/common\//.test(u) || /^\/lowCode\//.test(u);
  if (looksUrl(s)) return [mediaUrl(s)];
  // 纯文件 ID：映射为媒体流地址
  if (/^\d+$/.test(s)) return [toMediaUrl(s)];
  if (s.startsWith('[')) {
    try {
      const arr = parseJsonSafe(s);
      if (Array.isArray(arr)) return arr.map(it => {
        if (it == null) return '';
        if (typeof it === 'string') {
          const t = it.trim();
          return looksUrl(t) ? mediaUrl(t) : (/^\d+$/.test(t) ? toMediaUrl(t) : '');
        }
        if (typeof it === 'number') return toMediaUrl(String(it));
        return it.url || it.src || it.fileUrl || '';
      }).filter(Boolean);
      return [];
    } catch (e) { return []; }
  }
  if (s.startsWith('{')) {
    try { const o = parseJsonSafe(s); return [o.url || o.src || o.fileUrl || ''].filter(Boolean); } catch (e) { return []; }
  }
  // 多文件英文逗号拼接串（平台上传组件 listToString 格式；置于 JSON 分支之后，避免拆坏数组串）
  if (s.indexOf(',') > -1) {
    return s.split(',').map(t => t.trim()).filter(Boolean)
      .map(t => (looksUrl(t) ? mediaUrl(t) : (/^\d+$/.test(t) ? toMediaUrl(t) : '')))
      .filter(Boolean);
  }
  return [];
}
function fmtDate(v) {
  if (v == null || v === '') return '';
  const s = cleanVal(v);
  if (!s) return '';
  return s.length > 10 ? s.slice(0, 10) : s;
}
// 发布日期可能为平台占位值（如「发布日期_1」），占位时回退创建时间
function rowDate(row) {
  if (row == null) return '';
  return cleanVal(row.publish_date) || cleanVal(row.create_time) || '';
}
function hashIdx(str) {
  let h = 0;
  const s = String(str == null ? '' : str);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
function catIcon(cat) {
  const name = cat && cat.name;
  if (name && CAT_ICONS[name]) return CAT_ICONS[name];
  return ICON_FALLBACK[hashIdx(name) % ICON_FALLBACK.length];
}
function rowGradient(row) { return GRADIENTS[hashIdx((row && (row.title || row.id)) || '') % GRADIENTS.length]; }

/* ===== 栏目状态：每个栏目带独立 rows/loading ===== */
const pageLoading = ref(true);
const cats = ref([]);

// 栏目存在即参与展示（空栏目区块保留占位高度，不再整块隐藏）
const duoLeft = computed(() => cats.value[0] || null);
const duoRight = computed(() => cats.value[1] || null);
const tailCats = computed(() => cats.value.slice(2));

async function requestService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Id': appId.value },
    body: JSON.stringify(body || {})
  });
  const json = await resp.json();
  if (json && json.code !== 200) throw new Error((json && json.msg) || '接口异常');
  return json && (json.data !== undefined ? json.data : json);
}
function normalizeRow(row) {
  if (row == null) return row;
  row._summary = cutSummary(row.summary, 100);
  row._thumbUrl = parseMediaUrls(row.cover_image)[0] || '';
  return row;
}
function loadRows(cat) {
  cat.loading = true;
  return requestService(ROWS_SERVICE, { category: cat.name, limit: PAGE_SIZE })
    .then(data => {
      const list = (data && (data.rows || data.records)) || (Array.isArray(data) ? data : []);
      cat.rows = (Array.isArray(list) ? list : []).map(normalizeRow);
      cat.error = '';
    })
    .catch(e => {
      // 栏目数据加载失败视为空栏目（区块保留并展示空态），仅记录日志
      cat.error = String((e && e.message) || e);
      cat.rows = [];
    })
    .finally(() => { cat.loading = false; });
}
async function loadHome() {
  pageLoading.value = true;
  try {
    const data = await requestService(CATS_SERVICE, {});
    const list = Array.isArray(data) ? data : ((data && data.rows) || []);
    // options 形如「通知公告,政策文件,学习资源,培训动态,考试信息,其他」，按分隔符拆分为栏目数组
    const first = list && list[0];
    const options = String(first && first.options != null ? first.options : '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
    // 首页最多展示到第5行：仅保留前 6 个栏目（第1行双栏目 + 第2~5行各一栏目），栏目7+ 不渲染也不请求
    const arr = options.slice(0, HOME_MAX_CATS).map(name => ({
      id: name,
      name: name,
      item_count: 0,
      rows: [],
      loading: false,
      error: ''
    }));
    cats.value = arr;
    // 并发拉取各栏目内容
    await Promise.all(arr.map(loadRows));
  } catch (e) {
    console.error('游客端首页栏目加载失败:', e);
  } finally {
    pageLoading.value = false;
  }
}

/* ===== 跳转 ===== */
function goDetail(row) {
  if (row == null || row.id == null) return;
  router.push({ path: pageRoot.value + DETAIL_ROUTE, query: { id: row.id } });
}
function goMore(cat) {
  if (cat == null) return;
  router.push({ path: pageRoot.value + LIST_ROUTE, query: { category_id: cat.id } });
}

onMounted(() => {
  document.title = '首页';
  // 参考头部模板：读 sys.visitor.* 配置的网站名称拼到标签标题，如「首页 - 在线学习」；配置缺失时保持「首页」
  loadSiteConfig().then(() => {
    const name = (siteConf.siteName || '').trim();
    if (name) document.title = '首页 - ' + name;
  });
  loadHome();
});
onUnmounted(() => {
  // el-carousel 自身管理轮播定时器，无需额外清理
});

return (_ctx, _cache) => {
  const _component_el_carousel_item = resolveComponent("el-carousel-item");
  const _component_el_carousel = resolveComponent("el-carousel");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    (cats.value.length)
      ? (openBlock(), createElementBlock("section", _hoisted_2, [
          createElementVNode("div", _hoisted_3, [
            createElementVNode("div", _hoisted_4, [
              (duoLeft.value && duoLeft.value.loading)
                ? (openBlock(), createElementBlock("div", _hoisted_5))
                : (duoLeft.value && duoLeft.value.rows.length)
                  ? (openBlock(), createBlock(_component_el_carousel, {
                      key: 1,
                      interval: 4500,
                      height: "100%",
                      arrow: "hover",
                      "indicator-position": "none",
                      class: "notice-carousel"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(duoLeft.value.rows.slice(0, CAROUSEL_MAX), (row, ni) => {
                          return (openBlock(), createBlock(_component_el_carousel_item, { key: ni }, {
                            default: withCtx(() => [
                              createElementVNode("div", {
                                class: "notice-slide",
                                style: normalizeStyle({ background: rowGradient(row) }),
                                onClick: $event => (goDetail(row))
                              }, [
                                (row._thumbUrl)
                                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                      createElementVNode("img", {
                                        src: row._thumbUrl,
                                        class: "slide-bg-img",
                                        alt: "",
                                        loading: "lazy"
                                      }, null, 8, _hoisted_7),
                                      _cache[2] || (_cache[2] = createElementVNode("div", { class: "slide-mask" }, null, -1))
                                    ], 64))
                                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                      _cache[3] || (_cache[3] = createElementVNode("div", { class: "slide-grid-overlay" }, null, -1)),
                                      createElementVNode("div", _hoisted_8, [
                                        createElementVNode("i", {
                                          class: normalizeClass(catIcon(duoLeft.value))
                                        }, null, 2)
                                      ])
                                    ], 64)),
                                createElementVNode("div", _hoisted_9, [
                                  createElementVNode("h3", _hoisted_10, toDisplayString(row.title), 1),
                                  (row._summary)
                                    ? (openBlock(), createElementBlock("p", _hoisted_11, toDisplayString(row._summary), 1))
                                    : createCommentVNode("", true),
                                  createElementVNode("span", _hoisted_12, toDisplayString(fmtDate(rowDate(row))), 1)
                                ]),
                                (row.is_top === '1' || row.is_recommend === '1')
                                  ? (openBlock(), createElementBlock("span", _hoisted_13, [
                                      _cache[4] || (_cache[4] = createElementVNode("i", { class: "fa-solid fa-star" }, null, -1)),
                                      createTextVNode(" " + toDisplayString(row.is_top === '1' ? '置顶' : '推荐'), 1)
                                    ]))
                                  : createCommentVNode("", true)
                              ], 12, _hoisted_6)
                            ]),
                            _: 2
                          }, 1024))
                        }), 128))
                      ]),
                      _: 1
                    }))
                  : (openBlock(), createElementBlock("div", _hoisted_14, [
                      _cache[5] || (_cache[5] = createElementVNode("i", { class: "fa-regular fa-folder-open empty-icon" }, null, -1)),
                      createElementVNode("p", _hoisted_15, toDisplayString(duoLeft.value ? duoLeft.value.name : '内容') + "暂无内容", 1),
                      _cache[6] || (_cache[6] = createElementVNode("p", { class: "empty-sub" }, "暂无内容", -1))
                    ]))
            ]),
            createElementVNode("div", _hoisted_16, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("div", _hoisted_18, [
                  (duoRight.value)
                    ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(duoRight.value.name), 1))
                    : createCommentVNode("", true)
                ]),
                (duoRight.value)
                  ? (openBlock(), createElementBlock("span", {
                      key: 0,
                      class: "more-link",
                      onClick: _cache[0] || (_cache[0] = $event => (goMore(duoRight.value)))
                    }, [...(_cache[7] || (_cache[7] = [
                      createTextVNode("更多 ", -1),
                      createElementVNode("i", { class: "fa-solid fa-arrow-right" }, null, -1)
                    ]))]))
                  : createCommentVNode("", true)
              ]),
              (duoRight.value && duoRight.value.loading)
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                      return createElementVNode("div", {
                        class: "line-skeleton",
                        key: n
                      })
                    }), 64))
                  ]))
                : (duoRight.value && duoRight.value.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_21, [
                      createElementVNode("div", {
                        class: "notice-first-card",
                        onClick: _cache[1] || (_cache[1] = $event => (goDetail(duoRight.value.rows[0])))
                      }, [
                        createElementVNode("h4", _hoisted_22, [
                          (duoRight.value.rows[0].is_top === '1' || duoRight.value.rows[0].is_recommend === '1')
                            ? (openBlock(), createElementBlock("span", {
                                key: 0,
                                class: normalizeClass(["urgency-tag mini", duoRight.value.rows[0].is_top === '1' ? 'urgency-urgent' : 'urgency-important'])
                              }, toDisplayString(duoRight.value.rows[0].is_top === '1' ? '置顶' : '推荐'), 3))
                            : createCommentVNode("", true),
                          createTextVNode(" " + toDisplayString(duoRight.value.rows[0].title), 1)
                        ]),
                        (duoRight.value.rows[0]._summary)
                          ? (openBlock(), createElementBlock("p", _hoisted_23, toDisplayString(duoRight.value.rows[0]._summary), 1))
                          : createCommentVNode("", true)
                      ]),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(duoRight.value.rows.slice(1, 6), (row, idx) => {
                        return (openBlock(), createElementBlock("div", {
                          class: "notice-compact-list",
                          key: 'r' + idx,
                          onClick: $event => (goDetail(row))
                        }, [
                          createElementVNode("span", _hoisted_25, toDisplayString(row.title), 1),
                          createElementVNode("span", _hoisted_26, toDisplayString(fmtDate(rowDate(row))), 1),
                          (row.is_top === '1' || row.is_recommend === '1')
                            ? (openBlock(), createElementBlock("span", {
                                key: 0,
                                class: normalizeClass(["urgency-tag mini", row.is_top === '1' ? 'urgency-urgent' : 'urgency-important'])
                              }, toDisplayString(row.is_top === '1' ? '置顶' : '推荐'), 3))
                            : createCommentVNode("", true)
                        ], 8, _hoisted_24))
                      }), 128))
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_27, [
                      createElementVNode("div", _hoisted_28, [
                        _cache[8] || (_cache[8] = createElementVNode("i", { class: "fa-regular fa-folder-open empty-icon" }, null, -1)),
                        createElementVNode("p", _hoisted_29, toDisplayString(duoRight.value ? duoRight.value.name : '内容') + "暂无内容", 1),
                        _cache[9] || (_cache[9] = createElementVNode("p", { class: "empty-sub" }, "暂无内容", -1))
                      ])
                    ]))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (openBlock(true), createElementBlock(Fragment, null, renderList(tailCats.value, (cat, ci) => {
      return (openBlock(), createElementBlock("section", {
        class: "section-block news-section",
        key: cat.id
      }, [
        createElementVNode("div", _hoisted_30, [
          createElementVNode("span", _hoisted_31, [
            createElementVNode("i", {
              class: normalizeClass(catIcon(cat))
            }, null, 2)
          ]),
          createElementVNode("span", _hoisted_32, toDisplayString(cat.name), 1),
          createElementVNode("span", {
            class: "more-link",
            onClick: $event => (goMore(cat))
          }, [...(_cache[10] || (_cache[10] = [
            createTextVNode("更多 ", -1),
            createElementVNode("i", { class: "fa-solid fa-arrow-right" }, null, -1)
          ]))], 8, _hoisted_33)
        ]),
        createElementVNode("div", _hoisted_34, [
          (cat.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_35))
            : (cat.rows.length)
              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  (ci === 0)
                    ? (openBlock(), createElementBlock("div", _hoisted_36, [
                        createElementVNode("div", {
                          class: "news-left",
                          onClick: $event => (goDetail(cat.rows[0]))
                        }, [
                          createElementVNode("div", {
                            class: normalizeClass(["news-cover", 'cover-gradient-' + (((ci % 5) + 1))])
                          }, [
                            (cat.rows[0]._thumbUrl)
                              ? (openBlock(), createElementBlock("img", {
                                  key: 0,
                                  src: cat.rows[0]._thumbUrl,
                                  class: "cover-img",
                                  alt: "",
                                  loading: "lazy"
                                }, null, 8, _hoisted_38))
                              : (openBlock(), createElementBlock("div", _hoisted_39, [
                                  createElementVNode("i", {
                                    class: normalizeClass(catIcon(cat))
                                  }, null, 2)
                                ])),
                            (cat.rows[0].is_top === '1' || cat.rows[0].is_recommend === '1')
                              ? (openBlock(), createElementBlock("span", _hoisted_40, [
                                  _cache[11] || (_cache[11] = createElementVNode("i", { class: "fa-solid fa-star" }, null, -1)),
                                  createTextVNode(" " + toDisplayString(cat.rows[0].is_top === '1' ? '置顶' : '推荐'), 1)
                                ]))
                              : createCommentVNode("", true)
                          ], 2),
                          createElementVNode("div", _hoisted_41, [
                            createElementVNode("h4", _hoisted_42, toDisplayString(cat.rows[0].title), 1),
                            (cat.rows[0]._summary)
                              ? (openBlock(), createElementBlock("p", _hoisted_43, toDisplayString(cat.rows[0]._summary), 1))
                              : createCommentVNode("", true),
                            createElementVNode("div", _hoisted_44, [
                              (cleanVal(cat.rows[0].source))
                                ? (openBlock(), createElementBlock("span", _hoisted_45, [
                                    _cache[12] || (_cache[12] = createElementVNode("i", { class: "fa-solid fa-user" }, null, -1)),
                                    createTextVNode(" " + toDisplayString(cleanVal(cat.rows[0].source)), 1)
                                  ]))
                                : createCommentVNode("", true),
                              (cleanVal(cat.rows[0].author))
                                ? (openBlock(), createElementBlock("span", _hoisted_46, [
                                    _cache[13] || (_cache[13] = createElementVNode("i", { class: "fa-solid fa-feather" }, null, -1)),
                                    createTextVNode(" " + toDisplayString(cleanVal(cat.rows[0].author)), 1)
                                  ]))
                                : createCommentVNode("", true),
                              createElementVNode("span", null, [
                                _cache[14] || (_cache[14] = createElementVNode("i", { class: "fa-solid fa-calendar" }, null, -1)),
                                createTextVNode(" " + toDisplayString(fmtDate(rowDate(cat.rows[0]))), 1)
                              ]),
                              (cleanNum(cat.rows[0].view_count))
                                ? (openBlock(), createElementBlock("span", _hoisted_47, [
                                    _cache[15] || (_cache[15] = createElementVNode("i", { class: "fa-solid fa-eye" }, null, -1)),
                                    createTextVNode(" " + toDisplayString(cleanNum(cat.rows[0].view_count)), 1)
                                  ]))
                                : createCommentVNode("", true)
                            ])
                          ])
                        ], 8, _hoisted_37),
                        createElementVNode("div", _hoisted_48, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(cat.rows.slice(1, 3), (row, idx) => {
                            return (openBlock(), createElementBlock("div", {
                              class: "news-mini-item",
                              key: 'm' + idx,
                              onClick: $event => (goDetail(row))
                            }, [
                              createElementVNode("div", _hoisted_50, [
                                createElementVNode("h4", _hoisted_51, toDisplayString(row.title), 1),
                                (row._summary)
                                  ? (openBlock(), createElementBlock("p", _hoisted_52, toDisplayString(row._summary), 1))
                                  : createCommentVNode("", true),
                                createElementVNode("div", _hoisted_53, [
                                  (cleanVal(row.source))
                                    ? (openBlock(), createElementBlock("span", _hoisted_54, [
                                        _cache[16] || (_cache[16] = createElementVNode("i", { class: "fa-solid fa-user" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(cleanVal(row.source)), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  (cleanVal(row.author))
                                    ? (openBlock(), createElementBlock("span", _hoisted_55, [
                                        _cache[17] || (_cache[17] = createElementVNode("i", { class: "fa-solid fa-feather" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(cleanVal(row.author)), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  createElementVNode("span", null, [
                                    _cache[18] || (_cache[18] = createElementVNode("i", { class: "fa-solid fa-calendar" }, null, -1)),
                                    createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                                  ])
                                ])
                              ]),
                              createElementVNode("div", {
                                class: normalizeClass(["mini-cover", 'cover-gradient-' + ((((ci + idx + 1) % 5) + 1))])
                              }, [
                                (row._thumbUrl)
                                  ? (openBlock(), createElementBlock("img", {
                                      key: 0,
                                      src: row._thumbUrl,
                                      class: "cover-img",
                                      alt: "",
                                      loading: "lazy"
                                    }, null, 8, _hoisted_56))
                                  : (openBlock(), createElementBlock("div", _hoisted_57, [
                                      createElementVNode("i", {
                                        class: normalizeClass(catIcon(cat))
                                      }, null, 2)
                                    ])),
                                (row.is_top === '1' || row.is_recommend === '1')
                                  ? (openBlock(), createElementBlock("span", _hoisted_58, [...(_cache[19] || (_cache[19] = [
                                      createElementVNode("i", { class: "fa-solid fa-star" }, null, -1)
                                    ]))]))
                                  : createCommentVNode("", true)
                              ], 2)
                            ], 8, _hoisted_49))
                          }), 128)),
                          (cat.rows.length === 1)
                            ? (openBlock(), createElementBlock("div", _hoisted_59, [...(_cache[20] || (_cache[20] = [
                                createElementVNode("div", { class: "mini-text" }, [
                                  createElementVNode("p", { class: "mini-summary placeholder-text" }, "更多内容请点击右上角「更多」查看")
                                ], -1)
                              ]))]))
                            : createCommentVNode("", true)
                        ])
                      ]))
                    : (ci === 1)
                      ? (openBlock(), createElementBlock("div", _hoisted_60, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(cat.rows, (row, idx) => {
                            return (openBlock(), createElementBlock("div", {
                              class: "course-card",
                              key: 'co' + idx,
                              onClick: $event => (goDetail(row))
                            }, [
                              createElementVNode("div", {
                                class: normalizeClass(["course-cover", 'cover-gradient-' + ((idx % 5) + 1)])
                              }, [
                                (row._thumbUrl)
                                  ? (openBlock(), createElementBlock("img", {
                                      key: 0,
                                      src: row._thumbUrl,
                                      class: "cover-img",
                                      alt: "",
                                      loading: "lazy"
                                    }, null, 8, _hoisted_62))
                                  : (openBlock(), createElementBlock("div", _hoisted_63, [
                                      createElementVNode("i", {
                                        class: normalizeClass(catIcon(cat))
                                      }, null, 2)
                                    ])),
                                (row.is_top === '1' || row.is_recommend === '1')
                                  ? (openBlock(), createElementBlock("span", _hoisted_64, toDisplayString(row.is_top === '1' ? '置顶' : '推荐'), 1))
                                  : createCommentVNode("", true)
                              ], 2),
                              createElementVNode("div", _hoisted_65, [
                                createElementVNode("h4", _hoisted_66, toDisplayString(row.title), 1),
                                createElementVNode("div", _hoisted_67, [
                                  (cleanVal(row.source))
                                    ? (openBlock(), createElementBlock("span", _hoisted_68, [
                                        _cache[21] || (_cache[21] = createElementVNode("i", { class: "fa-solid fa-user" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(cleanVal(row.source)), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  (cleanVal(row.author))
                                    ? (openBlock(), createElementBlock("span", _hoisted_69, [
                                        _cache[22] || (_cache[22] = createElementVNode("i", { class: "fa-solid fa-feather" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(cleanVal(row.author)), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  (!cleanVal(row.source) && !cleanVal(row.author))
                                    ? (openBlock(), createElementBlock("span", _hoisted_70, [
                                        _cache[23] || (_cache[23] = createElementVNode("i", { class: "fa-solid fa-calendar" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                                      ]))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("div", _hoisted_71, [
                                  (cleanNum(row.view_count))
                                    ? (openBlock(), createElementBlock("span", _hoisted_72, [
                                        _cache[24] || (_cache[24] = createElementVNode("i", { class: "fa-solid fa-fire" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(cleanNum(row.view_count)) + " 热度", 1)
                                      ]))
                                    : (openBlock(), createElementBlock("span", _hoisted_73, [
                                        _cache[25] || (_cache[25] = createElementVNode("i", { class: "fa-regular fa-calendar" }, null, -1)),
                                        createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                                      ])),
                                  createElementVNode("button", {
                                    class: "btn-learn",
                                    onClick: withModifiers($event => (goDetail(row)), ["stop"])
                                  }, "查看详情", 8, _hoisted_74)
                                ])
                              ])
                            ], 8, _hoisted_61))
                          }), 128))
                        ]))
                      : (ci === 2)
                        ? (openBlock(), createElementBlock("div", _hoisted_75, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(cat.rows, (row, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                class: "train-card",
                                key: 'tr' + idx,
                                onClick: $event => (goDetail(row))
                              }, [
                                createElementVNode("div", {
                                  class: normalizeClass(["train-cover", 'cover-gradient-' + ((idx % 5) + 1)])
                                }, [
                                  (row._thumbUrl)
                                    ? (openBlock(), createElementBlock("img", {
                                        key: 0,
                                        src: row._thumbUrl,
                                        class: "cover-img",
                                        alt: "",
                                        loading: "lazy"
                                      }, null, 8, _hoisted_77))
                                    : (openBlock(), createElementBlock("div", _hoisted_78, [
                                        createElementVNode("i", {
                                          class: normalizeClass(catIcon(cat))
                                        }, null, 2)
                                      ]))
                                ], 2),
                                createElementVNode("div", _hoisted_79, [
                                  createElementVNode("h4", _hoisted_80, toDisplayString(row.title), 1),
                                  createElementVNode("div", _hoisted_81, [
                                    (cleanVal(row.source))
                                      ? (openBlock(), createElementBlock("span", _hoisted_82, [
                                          _cache[26] || (_cache[26] = createElementVNode("i", { class: "fa-solid fa-user" }, null, -1)),
                                          createTextVNode(" " + toDisplayString(cleanVal(row.source)), 1)
                                        ]))
                                      : createCommentVNode("", true),
                                    (cleanVal(row.author))
                                      ? (openBlock(), createElementBlock("span", _hoisted_83, [
                                          _cache[27] || (_cache[27] = createElementVNode("i", { class: "fa-solid fa-feather" }, null, -1)),
                                          createTextVNode(" " + toDisplayString(cleanVal(row.author)), 1)
                                        ]))
                                      : createCommentVNode("", true),
                                    createElementVNode("span", null, [
                                      _cache[28] || (_cache[28] = createElementVNode("i", { class: "fa-solid fa-calendar" }, null, -1)),
                                      createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                                    ]),
                                    (cleanNum(row.view_count))
                                      ? (openBlock(), createElementBlock("span", _hoisted_84, [
                                          _cache[29] || (_cache[29] = createElementVNode("i", { class: "fa-solid fa-eye" }, null, -1)),
                                          createTextVNode(" " + toDisplayString(cleanNum(row.view_count)) + " 浏览", 1)
                                        ]))
                                      : createCommentVNode("", true)
                                  ]),
                                  (row._summary)
                                    ? (openBlock(), createElementBlock("p", _hoisted_85, toDisplayString(row._summary), 1))
                                    : createCommentVNode("", true)
                                ])
                              ], 8, _hoisted_76))
                            }), 128))
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_86, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(cat.rows, (row, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                class: "exam-timeline-item",
                                key: 'ex' + idx,
                                onClick: $event => (goDetail(row))
                              }, [
                                createElementVNode("div", {
                                  class: normalizeClass(["timeline-dot", (row.is_top === '1' || row.is_recommend === '1') ? 'dot-active' : ''])
                                }, [...(_cache[30] || (_cache[30] = [
                                  createElementVNode("i", { class: "fa-solid fa-circle" }, null, -1)
                                ]))], 2),
                                createElementVNode("div", _hoisted_88, [
                                  createElementVNode("div", _hoisted_89, [
                                    createElementVNode("h4", _hoisted_90, toDisplayString(row.title), 1),
                                    (row.is_top === '1' || row.is_recommend === '1')
                                      ? (openBlock(), createElementBlock("span", {
                                          key: 0,
                                          class: normalizeClass(["exam-status", row.is_top === '1' ? 'status-top' : 'status-rec'])
                                        }, toDisplayString(row.is_top === '1' ? '置顶' : '推荐'), 3))
                                      : createCommentVNode("", true)
                                  ]),
                                  createElementVNode("div", _hoisted_91, [
                                    (cleanVal(row.source))
                                      ? (openBlock(), createElementBlock("span", _hoisted_92, [
                                          _cache[31] || (_cache[31] = createElementVNode("i", { class: "fa-solid fa-user" }, null, -1)),
                                          createTextVNode(" " + toDisplayString(cleanVal(row.source)), 1)
                                        ]))
                                      : createCommentVNode("", true),
                                    (cleanVal(row.author))
                                      ? (openBlock(), createElementBlock("span", _hoisted_93, [
                                          _cache[32] || (_cache[32] = createElementVNode("i", { class: "fa-solid fa-feather" }, null, -1)),
                                          createTextVNode(" " + toDisplayString(cleanVal(row.author)), 1)
                                        ]))
                                      : createCommentVNode("", true),
                                    createElementVNode("span", null, [
                                      _cache[33] || (_cache[33] = createElementVNode("i", { class: "fa-solid fa-calendar" }, null, -1)),
                                      createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                                    ]),
                                    (cleanNum(row.view_count))
                                      ? (openBlock(), createElementBlock("span", _hoisted_94, [
                                          _cache[34] || (_cache[34] = createElementVNode("i", { class: "fa-solid fa-eye" }, null, -1)),
                                          createTextVNode(" " + toDisplayString(cleanNum(row.view_count)) + " 浏览", 1)
                                        ]))
                                      : createCommentVNode("", true)
                                  ]),
                                  createElementVNode("button", {
                                    class: "btn-enter-exam",
                                    onClick: withModifiers($event => (goDetail(row)), ["stop"])
                                  }, [...(_cache[35] || (_cache[35] = [
                                    createElementVNode("i", { class: "fa-solid fa-arrow-right" }, null, -1),
                                    createTextVNode(" 查看详情", -1)
                                  ]))], 8, _hoisted_95)
                                ])
                              ], 8, _hoisted_87))
                            }), 128))
                          ]))
                ], 64))
              : (openBlock(), createElementBlock("div", _hoisted_96, [
                  _cache[36] || (_cache[36] = createElementVNode("i", { class: "fa-regular fa-folder-open empty-icon" }, null, -1)),
                  createElementVNode("p", _hoisted_97, toDisplayString(cat.name) + "暂无内容", 1),
                  _cache[37] || (_cache[37] = createElementVNode("p", { class: "empty-sub" }, "暂无内容", -1))
                ]))
        ])
      ]))
    }), 128)),
    (!pageLoading.value && !cats.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_98, [...(_cache[38] || (_cache[38] = [
          createElementVNode("i", { class: "fa-regular fa-folder-open empty-icon" }, null, -1),
          createElementVNode("p", { class: "empty-text" }, "暂无栏目数据", -1)
        ]))]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-bfde7efc"]]);

export { Page, Page as default };
