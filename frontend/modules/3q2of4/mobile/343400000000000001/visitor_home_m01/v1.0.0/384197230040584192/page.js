const { reactive, computed, ref, onMounted, resolveComponent, openBlock, createElementBlock, createBlock, withCtx, Fragment, renderList, createElementVNode, normalizeStyle, createCommentVNode, createTextVNode, toDisplayString, normalizeClass  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-home" };
const _hoisted_2 = {
  key: 0,
  class: "m-hero"
};
const _hoisted_3 = {
  key: 0,
  class: "m-hero-loading"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = ["src"];
const _hoisted_6 = {
  key: 1,
  class: "m-hero-mask"
};
const _hoisted_7 = {
  key: 2,
  class: "m-hero-flag"
};
const _hoisted_8 = { class: "m-hero-title" };
const _hoisted_9 = {
  key: 3,
  class: "m-hero-summary"
};
const _hoisted_10 = { class: "m-hero-date" };
const _hoisted_11 = {
  key: 2,
  class: "m-hero-empty"
};
const _hoisted_12 = { class: "m-section-head" };
const _hoisted_13 = { class: "m-section-icon" };
const _hoisted_14 = { class: "m-section-name" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "m-section-body" };
const _hoisted_17 = {
  key: 0,
  class: "m-skeleton"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = ["src"];
const _hoisted_20 = {
  key: 1,
  class: "m-item-icon"
};
const _hoisted_21 = { class: "m-item-info" };
const _hoisted_22 = { class: "m-item-title" };
const _hoisted_23 = {
  key: 0,
  class: "m-item-summary"
};
const _hoisted_24 = { class: "m-item-meta" };
const _hoisted_25 = {
  key: 0,
  class: "m-flag"
};
const _hoisted_26 = { class: "m-date" };
const _hoisted_27 = {
  key: 2,
  class: "m-empty"
};
const _hoisted_28 = {
  key: 1,
  class: "m-home-empty"
};

// --- Browser Console & Prototype Safeguards ---
const CATS_SERVICE = 'visitor_lc_nrfb_cats';        // 栏目获取数据服务（读 lc_nrfb.category_id 元数据 options，逗号分隔栏目名）
const ROWS_SERVICE = 'visitor_lc_nrfb_home_rows';   // 栏目内容数据服务（按栏目名精确匹配，仅审核通过，置顶优先+创建时间倒序+limit）
const DETAIL_ROUTE = '/dynamic/lc_nrfb/visitor-form'; // 详情页（内容发布游客端表单页）
const LIST_ROUTE = '/dynamic/lc_nrfb/visitor-list';   // 列表页（内容发布游客端列表页）
const PAGE_SIZE = 5;                                  // 每栏目取条数（手机端单屏适量）
const CAROUSEL_MAX = 5;                               // 首行轮播最大帧数
const HOME_MAX_CATS = 5;                              // 首页最多展示栏目数（首栏目轮播 + 4个栏目区块 = 最多5行）
// 栏目图标：与栏目语义匹配，未命中时回退图标池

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

/* ===== 站点配置：读 sys.visitor.* 匿名 config 接口（与头部模板同源同法） ===== */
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
      const resp = await fetch(apiUrl('/system/config/configKey/' + key), { headers: { 'X-App-Id': appId.value } });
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
/* ===== 页面根前缀：游客端列表/详情页挂在门户壳 /portal 下，取当前路由 /dynamic/ 之前的层级 ===== */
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

// 第一个栏目作轮播，其余作列表区块
const heroCat = computed(() => cats.value[0] || null);
const listCats = computed(() => cats.value.slice(1));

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
  row._summary = cutSummary(row.summary, 60);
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
    // 首页最多展示到第5行：仅保留前 5 个栏目（首栏目轮播 + 4个栏目区块），栏目6+ 不渲染也不请求
    const arr = options.slice(0, HOME_MAX_CATS).map(name => ({
      id: name,
      name: name,
      rows: [],
      loading: false,
      error: ''
    }));
    cats.value = arr;
    // 并发拉取各栏目内容
    await Promise.all(arr.map(loadRows));
  } catch (e) {
    console.error('游客端手机端首页栏目加载失败:', e);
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
  // 读 sys.visitor.* 配置的网站名称拼到标签标题，如「首页 - 在线学习」；配置缺失时保持「首页」
  loadSiteConfig().then(() => {
    const name = (siteConf.siteName || '').trim();
    if (name) document.title = '首页 - ' + name;
  });
  loadHome();
});

return (_ctx, _cache) => {
  const _component_el_carousel_item = resolveComponent("el-carousel-item");
  const _component_el_carousel = resolveComponent("el-carousel");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    (heroCat.value)
      ? (openBlock(), createElementBlock("section", _hoisted_2, [
          (heroCat.value.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_3))
            : (heroCat.value.rows.length)
              ? (openBlock(), createBlock(_component_el_carousel, {
                  key: 1,
                  interval: 4500,
                  height: "190px",
                  arrow: "never",
                  class: "m-hero-carousel"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(heroCat.value.rows.slice(0, CAROUSEL_MAX), (row, ni) => {
                      return (openBlock(), createBlock(_component_el_carousel_item, { key: ni }, {
                        default: withCtx(() => [
                          createElementVNode("div", {
                            class: "m-hero-slide",
                            style: normalizeStyle({ background: rowGradient(row) }),
                            onClick: $event => (goDetail(row))
                          }, [
                            (row._thumbUrl)
                              ? (openBlock(), createElementBlock("img", {
                                  key: 0,
                                  src: row._thumbUrl,
                                  class: "m-hero-bg",
                                  alt: "",
                                  loading: "lazy"
                                }, null, 8, _hoisted_5))
                              : createCommentVNode("", true),
                            (row._thumbUrl)
                              ? (openBlock(), createElementBlock("div", _hoisted_6))
                              : createCommentVNode("", true),
                            (row.is_top === '1' || row.is_recommend === '1')
                              ? (openBlock(), createElementBlock("div", _hoisted_7, [
                                  _cache[0] || (_cache[0] = createElementVNode("i", { class: "fa-solid fa-star" }, null, -1)),
                                  createTextVNode(" " + toDisplayString(row.is_top === '1' ? '置顶' : '推荐'), 1)
                                ]))
                              : createCommentVNode("", true),
                            createElementVNode("h3", _hoisted_8, toDisplayString(row.title), 1),
                            (row._summary)
                              ? (openBlock(), createElementBlock("p", _hoisted_9, toDisplayString(row._summary), 1))
                              : createCommentVNode("", true),
                            createElementVNode("span", _hoisted_10, [
                              _cache[1] || (_cache[1] = createElementVNode("i", { class: "fa-regular fa-calendar" }, null, -1)),
                              createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                            ])
                          ], 12, _hoisted_4)
                        ]),
                        _: 2
                      }, 1024))
                    }), 128))
                  ]),
                  _: 1
                }))
              : (openBlock(), createElementBlock("div", _hoisted_11, [
                  _cache[2] || (_cache[2] = createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1)),
                  createElementVNode("p", null, toDisplayString(heroCat.value.name) + "暂无内容", 1)
                ]))
        ]))
      : createCommentVNode("", true),
    (openBlock(true), createElementBlock(Fragment, null, renderList(listCats.value, (cat) => {
      return (openBlock(), createElementBlock("section", {
        class: "m-section",
        key: cat.id
      }, [
        createElementVNode("div", _hoisted_12, [
          createElementVNode("span", _hoisted_13, [
            createElementVNode("i", {
              class: normalizeClass(catIcon(cat))
            }, null, 2)
          ]),
          createElementVNode("span", _hoisted_14, toDisplayString(cat.name), 1),
          createElementVNode("span", {
            class: "m-section-more",
            onClick: $event => (goMore(cat))
          }, [...(_cache[3] || (_cache[3] = [
            createTextVNode("更多", -1),
            createElementVNode("i", { class: "fa-solid fa-chevron-right" }, null, -1)
          ]))], 8, _hoisted_15)
        ]),
        createElementVNode("div", _hoisted_16, [
          (cat.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    class: "m-skeleton-line",
                    key: n
                  })
                }), 64))
              ]))
            : (cat.rows.length)
              ? (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(cat.rows, (row, ri) => {
                  return (openBlock(), createElementBlock("div", {
                    class: "m-item",
                    key: ri,
                    onClick: $event => (goDetail(row))
                  }, [
                    createElementVNode("div", {
                      class: normalizeClass(["m-item-cover", 'm-cover-' + ((hashIdx(row.title || '') % 5) + 1)])
                    }, [
                      (row._thumbUrl)
                        ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            src: row._thumbUrl,
                            alt: "",
                            loading: "lazy"
                          }, null, 8, _hoisted_19))
                        : (openBlock(), createElementBlock("div", _hoisted_20, [
                            createElementVNode("i", {
                              class: normalizeClass(catIcon(cat))
                            }, null, 2)
                          ]))
                    ], 2),
                    createElementVNode("div", _hoisted_21, [
                      createElementVNode("h4", _hoisted_22, toDisplayString(row.title), 1),
                      (row._summary)
                        ? (openBlock(), createElementBlock("p", _hoisted_23, toDisplayString(row._summary), 1))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_24, [
                        (row.is_top === '1' || row.is_recommend === '1')
                          ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString(row.is_top === '1' ? '置顶' : '推荐'), 1))
                          : createCommentVNode("", true),
                        createElementVNode("span", _hoisted_26, [
                          _cache[4] || (_cache[4] = createElementVNode("i", { class: "fa-regular fa-calendar" }, null, -1)),
                          createTextVNode(" " + toDisplayString(fmtDate(rowDate(row))), 1)
                        ])
                      ])
                    ])
                  ], 8, _hoisted_18))
                }), 128))
              : (openBlock(), createElementBlock("div", _hoisted_27, [
                  _cache[5] || (_cache[5] = createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1)),
                  createElementVNode("p", null, toDisplayString(cat.name) + "暂无内容", 1)
                ]))
        ])
      ]))
    }), 128)),
    (!pageLoading.value && !cats.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_28, [...(_cache[6] || (_cache[6] = [
          createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1),
          createElementVNode("p", null, "暂无栏目数据", -1)
        ]))]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c96e11c2"]]);

export { Page, Page as default };
