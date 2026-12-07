const { ref, reactive, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, createTextVNode, Fragment, renderList, toDisplayString, createCommentVNode, createVNode, withModifiers, withCtx, withKeys, Transition, withDirectives, vShow, normalizeStyle  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _hoisted_1 = { class: "vlm-page" };
const _hoisted_2 = { class: "vlm-main" };
const _hoisted_3 = {
  key: 0,
  class: "vlm-left"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "vlm-cat-name" };
const _hoisted_6 = {
  key: 0,
  class: "vlm-cat-count"
};
const _hoisted_7 = {
  key: 0,
  class: "vlm-tree-loading"
};
const _hoisted_8 = { class: "vlm-content" };
const _hoisted_9 = { class: "vlm-query-card" };
const _hoisted_10 = { class: "vlm-query-form" };
const _hoisted_11 = { class: "vlm-query-row" };
const _hoisted_12 = { class: "vlm-query-actions" };
const _hoisted_13 = { class: "vlm-query-advanced" };
const _hoisted_14 = { class: "vlm-list-card" };
const _hoisted_15 = { class: "vlm-list-head" };
const _hoisted_16 = {
  key: 0,
  class: "vlm-list-total"
};
const _hoisted_17 = { class: "vlm-list-body" };
const _hoisted_18 = {
  key: 0,
  class: "vlm-empty-tip"
};
const _hoisted_19 = {
  key: 1,
  class: "vlm-empty-tip"
};
const _hoisted_20 = ["onClick"];
const _hoisted_21 = { class: "vlm-card-inner" };
const _hoisted_22 = { class: "vlm-thumb" };
const _hoisted_23 = ["src"];
const _hoisted_26 = {
  key: 3,
  class: "vlm-thumb-tag"
};
const _hoisted_27 = { class: "vlm-card-main" };
const _hoisted_28 = { class: "vlm-title-row" };
const _hoisted_29 = { class: "vlm-title" };
const _hoisted_30 = {
  key: 0,
  class: "vlm-summary"
};
const _hoisted_31 = { class: "vlm-meta" };
const _hoisted_32 = { class: "vlm-meta-label" };
const _hoisted_33 = { class: "vlm-meta-value" };
const _hoisted_34 = {
  key: 0,
  class: "vlm-pager"
};
const appId = '3q2of4';
const MODULE_NAME = '内容发布';
const LIST_SERVICE = 'visitor_lc_nrfb_list';
// 分类字段为文本选项：左树直接使用字段静态 options（无需树数据服务）
const TITLE_FIELD = 'title';
const SUMMARY_FIELD = 'summary';
const THUMB_FIELD = 'cover_image';
const CAT_FIELD = 'category_id';
const CAT_NAME_FIELD = 'category_idName';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
// --- Browser Console & Prototype Safeguards ---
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

const apiUrl = (path) => (window.__HC_API_URL__ ? window.__HC_API_URL__(path) : path);

const TREE_OPTIONS = [{"label":"通知公告","value":"通知公告"},{"label":"政策文件","value":"政策文件"},{"label":"学习资源","value":"学习资源"},{"label":"培训动态","value":"培训动态"},{"label":"考试信息","value":"考试信息"},{"label":"其他","value":"其他"}];
const META_FIELDS = [{"columnName":"category_id","columnComment":"所属栏目","componentType":"radio"},{"columnName":"content_type","columnComment":"内容类型","componentType":"select"},{"columnName":"source","columnComment":"来源","componentType":"input"},{"columnName":"author","columnComment":"作者","componentType":"input"},{"columnName":"publish_date","columnComment":"发布日期","componentType":"date-picker"},{"columnName":"view_count","columnComment":"浏览量","componentType":"input-number"},{"columnName":"audit_state","columnComment":"审核状态","componentType":"select"},{"columnName":"link_url","columnComment":"外链地址","componentType":"input"},{"columnName":"resource_url","columnComment":"资源链接","componentType":"input"},{"columnName":"attachment","columnComment":"附件资料","componentType":"upload"}];
const QUERY_FIELDS = [{"columnName":"title","columnComment":"内容标题","componentType":"input"},{"columnName":"subtitle","columnComment":"副标题","componentType":"input"},{"columnName":"source","columnComment":"来源","componentType":"input"},{"columnName":"author","columnComment":"作者","componentType":"input"},{"columnName":"is_top","columnComment":"是否置顶","componentType":"switch"},{"columnName":"is_recommend","columnComment":"是否推荐","componentType":"switch"},{"columnName":"link_url","columnComment":"外链地址","componentType":"input"},{"columnName":"resource_url","columnComment":"资源链接","componentType":"input"}];
const GRADIENTS = [
  'linear-gradient(135deg, #1a3a6c, #2d5fa8)', 'linear-gradient(135deg, #0f766e, #14b8a6)', 'linear-gradient(135deg, #9a3412, #ea580c)',
  'linear-gradient(135deg, #6b21a8, #9333ea)', 'linear-gradient(135deg, #166534, #22c55e)', 'linear-gradient(135deg, #831843, #ec4899)',
  'linear-gradient(135deg, #1e3a5f, #0ea5e9)', 'linear-gradient(135deg, #713f12, #f59e0b)'
];
const DATE_COMPONENTS = ["date-picker","time-picker","time-select","datetime"];

const rows = ref([]);
const total = ref(0);
const loading = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const currentCatId = ref('0');
const treeData = ref([]);
const treeLoading = ref(false);
const showAdvanced = ref(false);
const showSidebar = ref(true);


/* ---------- 查询表单 ---------- */
const queryForm = reactive({
  title: '',
  subtitle: '',
  source: '',
  author: '',
  is_top: '',
  is_recommend: '',
  link_url: '',
  resource_url: ''
});
function toMediaUrl(id) {
  return '/lowCode/file/preview?id=' + id + '&appId=' + appId;
}
function parseMediaUrls(val) {
  if (val == null || val === '') return [];
  const s = String(val).trim();
  const looksUrl = (u) => /^(https?:)?\/\//.test(u) || /^data:/.test(u) || /^\/profile\//.test(u) || /^\/common\//.test(u) || /^\/lowCode\//.test(u);
  if (looksUrl(s)) return [s];
  // 纯文件 ID（业务表存 sys_file 雪花 ID）：映射为流接口地址
  if (/^\d+$/.test(s)) return [toMediaUrl(s)];
  if (s.startsWith('[')) {
    try {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) return arr.map(it => {
        if (it == null) return '';
        if (typeof it === 'string') {
          const t = it.trim();
          return looksUrl(t) ? t : (/^\d+$/.test(t) ? toMediaUrl(t) : '');
        }
        if (typeof it === 'number') return toMediaUrl(String(it));
        return it.url || it.src || it.fileUrl || '';
      }).filter(Boolean);
      return [];
    } catch (e) { return []; }
  }
  if (s.startsWith('{')) {
    try { const o = JSON.parse(s); return [o.url || o.src || o.fileUrl || ''].filter(Boolean); } catch (e) { return []; }
  }
  return [];
}
function hasMediaVal(val) {
  if (val == null) return false;
  const s = String(val).trim();
  if (s === '' || s === '[]' || s === '{}' || s === 'null' || s === 'undefined') return false;
  return true;
}
function fmtDate(v) {
  if (v == null || v === '') return '--';
  const s = String(v);
  return s.length > 10 ? s.slice(0, 10) : s;
}
function fmtSwitch(v) {
  const sv = String(v == null ? '' : v).toLowerCase();
  if (sv === '1' || sv === 'true') return '是';
  if (sv === '0' || sv === 'false' || sv === '') return '否';
  return String(v);
}
const MEDIA_TYPES = ['upload', 'upload-file', 'file', 'upload-image', 'image', 'image-upload', 'audio', 'video'];
const SELECT_TYPES = ['select', 'radio', 'cascader', 'tree-select', 'transfer', 'checkbox', 'checkbox-group', 'dept'];
function fmtCell(mf, row) {
  if (MEDIA_TYPES.includes(mf.componentType)) return hasMediaVal(row[mf.columnName]) ? '有' : '-';
  if (mf.componentType === 'switch') return fmtSwitch(row[mf.columnName]);
  const raw = row[mf.columnName];
  if (raw == null || raw === '') {
    const nv = row[mf.columnName + 'Name'];
    return nv != null && nv !== '' ? nv : '-';
  }
  if (SELECT_TYPES.includes(mf.componentType)) {
    const nv = row[mf.columnName + 'Name'];
    return nv != null && nv !== '' ? nv : raw;
  }
  if (DATE_COMPONENTS.indexOf(mf.componentType) >= 0) return fmtDate(raw);
  return raw;
}
function hashIdx(str) {
  let h = 0;
  const s = String(str == null ? '' : str);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % GRADIENTS.length;
}
function thumbGradient(row) { return GRADIENTS[hashIdx(row[TITLE_FIELD] || row.id)]; }
function thumbIcon(row) {
  const icons = ['fa-solid fa-newspaper', 'fa-solid fa-file-lines', 'fa-solid fa-scroll', 'fa-solid fa-book-open', 'fa-solid fa-bullhorn', 'fa-solid fa-megaphone', 'fa-solid fa-landmark', 'fa-solid fa-star'];
  return icons[hashIdx(row[TITLE_FIELD] || row.id) % icons.length];
}

/* ---------- 行数据归一 ---------- */
function normalizeRow(row) {
  if (row == null) return row;
  let summary = (row[SUMMARY_FIELD] || '') ;
  row._summary = summary;
  row._thumbUrl = (parseMediaUrls(row[THUMB_FIELD])[0] || '') ;
  row._catLabel = (row[CAT_NAME_FIELD] || row[CAT_FIELD] || '') ;
  return row;
}

/* ---------- 数据加载 ---------- */
function collectParams() {
  const body = { pageNum: currentPage.value, pageSize: pageSize.value };
  if (currentCatId.value !== '0') body[CAT_FIELD] = currentCatId.value;
  QUERY_FIELDS.forEach(qf => {
    if (DATE_COMPONENTS.indexOf(qf.componentType) >= 0) {
      const range = queryForm[qf.columnName + '_range'];
      if (range && range.length === 2) {
        body[qf.columnName + '_begin'] = range[0];
        body[qf.columnName + '_end'] = range[1];
      }
    } else {
      const v = queryForm[qf.columnName];
      if (v !== null && v !== undefined && v !== '') body[qf.columnName] = v;
    }
  });
  return body;
}
async function requestService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Id': appId },
    body: JSON.stringify(body || {})
  });
  const json = await resp.json();
  if (json && json.code !== 200) throw new Error((json && json.msg) || '接口异常');
  return json && (json.data !== undefined ? json.data : json);
}
const fetchList = async () => {
  loading.value = true;
  try {
    const data = await requestService(LIST_SERVICE, collectParams());
    const list = (data && (data.rows || data.records)) || (Array.isArray(data) ? data : []);
    rows.value = (Array.isArray(list) ? list : []).map(normalizeRow);
    total.value = data && data.total != null ? Number(data.total) : rows.value.length;
  } catch (e) {
    console.error('游客端列表加载失败:', e);
    ElMessage.error('数据加载失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};
const fetchTree = () => {
  treeData.value = TREE_OPTIONS.map(o => ({ id: String(o.value), name: o.label, item_count: null }));
};
const handleQuery = () => {
  currentPage.value = 1;
  fetchList();
};
const handleReset = () => {
  QUERY_FIELDS.forEach(qf => {
    if (DATE_COMPONENTS.indexOf(qf.componentType) >= 0) queryForm[qf.columnName + '_range'] = null;
    else queryForm[qf.columnName] = '';
  });
  { currentCatId.value = '0'; syncUrlCat('0'); }
  currentPage.value = 1;
  fetchList();
};
// 左树切换后同步 URL 栏目参数：保证后续头部/首页跳转同一栏目时仍能触发响应
const syncUrlCat = (id) => {
  const next = String(id) === '0' ? undefined : String(id);
  const cur = route.query.category_id === undefined ? undefined : String(route.query.category_id);
  if (cur === next) return;
  const query = { ...route.query };
  if (next === undefined) delete query.category_id;
  else query.category_id = next;
  router.replace({ path: route.path, query });
};
const selectCat = (id) => {
  currentCatId.value = String(id);
  syncUrlCat(id);
  currentPage.value = 1;
  fetchList();
};
// 读取 URL 栏目参数（头部/首页跳转携带 ?category_id=栏目名）：同步左树选中态
const applyRouteCat = () => {
  const q = route.query.category_id;
  if (q === undefined || q === null || q === '') return false;
  const val = String(q);
  const hit = treeData.value.find(c => String(c.id) === val || String(c.name) === val);
  currentCatId.value = hit ? String(hit.id) : val;
  return true;
};
// URL 栏目参数变化（已在本页时被再次点击）：同步选中并刷新列表
watch(() => route.query.category_id, (nv) => {
  if (nv === undefined || nv === null || nv === '') return;
  const val = String(nv);
  const hit = treeData.value.find(c => String(c.id) === val || String(c.name) === val);
  const nextCat = hit ? String(hit.id) : val;
  if (nextCat === currentCatId.value) return;
  currentCatId.value = nextCat;
  currentPage.value = 1;
  fetchList();
});
const goDetail = (row) => {
  if (row == null || row.id == null) return;
  const p = route.path.replace(/\/visitor-list(\/|\?.*)?$/, '/visitor-form');
  router.push({ path: p, query: { id: row.id } });
};
onMounted(() => {
  document.title = MODULE_NAME + ('');
  fetchTree();
  applyRouteCat();
  fetchList();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_pagination = resolveComponent("el-pagination");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("main", _hoisted_2, [
      createElementVNode("div", {
        class: normalizeClass(["vlm-container", { 'vlm-no-side': !showSidebar.value }])
      }, [
        (showSidebar.value)
          ? (openBlock(), createElementBlock("aside", _hoisted_3, [
              _cache[16] || (_cache[16] = createElementVNode("div", { class: "vlm-left-title" }, [
                createElementVNode("i", { class: "fa-solid fa-layer-group" }),
                createTextVNode(" 分类筛选")
              ], -1)),
              createElementVNode("div", {
                class: normalizeClass(["vlm-cat-card", { 'vlm-cat-active': currentCatId.value === '0' }]),
                onClick: _cache[0] || (_cache[0] = $event => (selectCat('0')))
              }, [...(_cache[13] || (_cache[13] = [
                createElementVNode("i", { class: "fa-solid fa-list-ul vlm-cat-icon" }, null, -1),
                createElementVNode("span", null, "全部内容发布", -1),
                createElementVNode("i", { class: "fa-solid fa-arrow-right vlm-cat-arrow" }, null, -1)
              ]))], 2),
              (openBlock(true), createElementBlock(Fragment, null, renderList(treeData.value, (cat) => {
                return (openBlock(), createElementBlock("div", {
                  key: cat.id,
                  class: normalizeClass(["vlm-cat-card", { 'vlm-cat-active': currentCatId.value === cat.id }]),
                  onClick: $event => (selectCat(cat.id))
                }, [
                  _cache[14] || (_cache[14] = createElementVNode("i", { class: "fa-solid fa-folder-open vlm-cat-icon" }, null, -1)),
                  createElementVNode("span", _hoisted_5, toDisplayString(cat.name), 1),
                  (cat.item_count != null)
                    ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(cat.item_count), 1))
                    : createCommentVNode("", true)
                ], 10, _hoisted_4))
              }), 128)),
              (treeLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_7, [...(_cache[15] || (_cache[15] = [
                    createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
                    createTextVNode(" 加载中...", -1)
                  ]))]))
                : createCommentVNode("", true)
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", _hoisted_9, [
            createElementVNode("div", _hoisted_10, [
              createVNode(_component_el_form, {
                model: queryForm,
                size: "default",
                onSubmit: _cache[10] || (_cache[10] = withModifiers(() => {}, ["prevent"]))
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_11, [
                    createVNode(_component_el_form_item, {
                      label: "内容标题",
                      class: "vlm-query-item"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: queryForm.title,
                          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((queryForm.title) = $event)),
                          placeholder: "请输入内容标题",
                          clearable: "",
                          onKeyup: withKeys(handleQuery, ["enter"])
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_form_item, {
                      label: "副标题",
                      class: "vlm-query-item"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: queryForm.subtitle,
                          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((queryForm.subtitle) = $event)),
                          placeholder: "请输入副标题",
                          clearable: "",
                          onKeyup: withKeys(handleQuery, ["enter"])
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    createElementVNode("div", _hoisted_12, [
                      createVNode(_component_el_button, {
                        type: "primary",
                        class: "vlm-btn-query",
                        onClick: handleQuery
                      }, {
                        default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                          createElementVNode("i", { class: "fa-solid fa-magnifying-glass" }, null, -1),
                          createTextVNode(" 查询 ", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        class: "vlm-btn-reset",
                        onClick: handleReset
                      }, {
                        default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                          createElementVNode("i", { class: "fa-solid fa-rotate-left" }, null, -1),
                          createTextVNode(" 重置 ", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        type: "text",
                        class: "vlm-btn-advanced",
                        onClick: _cache[3] || (_cache[3] = $event => (showAdvanced.value = !showAdvanced.value))
                      }, {
                        default: withCtx(() => [
                          createElementVNode("i", {
                            class: normalizeClass(["fa-solid fa-chevron-down", { 'vlm-rotate-180': showAdvanced.value }])
                          }, null, 2),
                          _cache[19] || (_cache[19] = createTextVNode(" 高级查询 ", -1))
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  createVNode(Transition, { name: "vlm-fade" }, {
                    default: withCtx(() => [
                      withDirectives(createElementVNode("div", _hoisted_13, [
                        createVNode(_component_el_row, { gutter: 16 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "来源" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_input, {
                                      modelValue: queryForm.source,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((queryForm.source) = $event)),
                                      placeholder: "请输入来源",
                                      clearable: "",
                                      onKeyup: withKeys(handleQuery, ["enter"])
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "作者" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_input, {
                                      modelValue: queryForm.author,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((queryForm.author) = $event)),
                                      placeholder: "请输入作者",
                                      clearable: "",
                                      onKeyup: withKeys(handleQuery, ["enter"])
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "是否置顶" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_select, {
                                      modelValue: queryForm.is_top,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((queryForm.is_top) = $event)),
                                      placeholder: "请选择",
                                      clearable: "",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_el_option, {
                                          label: "是",
                                          value: "1"
                                        }),
                                        createVNode(_component_el_option, {
                                          label: "否",
                                          value: "0"
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "是否推荐" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_select, {
                                      modelValue: queryForm.is_recommend,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((queryForm.is_recommend) = $event)),
                                      placeholder: "请选择",
                                      clearable: "",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_el_option, {
                                          label: "是",
                                          value: "1"
                                        }),
                                        createVNode(_component_el_option, {
                                          label: "否",
                                          value: "0"
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "外链地址" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_input, {
                                      modelValue: queryForm.link_url,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((queryForm.link_url) = $event)),
                                      placeholder: "请输入外链地址",
                                      clearable: "",
                                      onKeyup: withKeys(handleQuery, ["enter"])
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "资源链接" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_input, {
                                      modelValue: queryForm.resource_url,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((queryForm.resource_url) = $event)),
                                      placeholder: "请输入资源链接",
                                      clearable: "",
                                      onKeyup: withKeys(handleQuery, ["enter"])
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ], 512), [
                        [vShow, showAdvanced.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model"])
            ])
          ]),
          createElementVNode("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              _cache[20] || (_cache[20] = createElementVNode("h2", { class: "vlm-list-title" }, [
                createElementVNode("i", { class: "fa-solid fa-newspaper" }),
                createTextVNode(" 内容发布")
              ], -1)),
              (total.value > 0)
                ? (openBlock(), createElementBlock("span", _hoisted_16, "共 " + toDisplayString(total.value) + " 条", 1))
                : createCommentVNode("", true)
            ]),
            createElementVNode("div", _hoisted_17, [
              (loading.value && rows.value.length === 0)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [...(_cache[21] || (_cache[21] = [
                    createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
                    createTextVNode(" 数据加载中... ", -1)
                  ]))]))
                : (rows.value.length === 0)
                  ? (openBlock(), createElementBlock("div", _hoisted_19, [...(_cache[22] || (_cache[22] = [
                      createElementVNode("i", { class: "fa-solid fa-inbox" }, null, -1),
                      createTextVNode(" 暂无数据 ", -1)
                    ]))]))
                  : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row, idx) => {
                return (openBlock(), createElementBlock("div", {
                  key: row.id != null ? row.id : idx,
                  class: "vlm-card-item",
                  onClick: $event => (goDetail(row))
                }, [
                  createElementVNode("div", _hoisted_21, [
                    createElementVNode("div", _hoisted_22, [
                      (row._thumbUrl)
                        ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            src: row._thumbUrl,
                            class: "vlm-thumb-img",
                            alt: "",
                            loading: "lazy"
                          }, null, 8, _hoisted_23))
                        : (openBlock(), createElementBlock("div", {
                              key: 2,
                              class: "vlm-thumb-ph",
                              style: normalizeStyle({ background: thumbGradient(row) })
                            }, [
                              createElementVNode("i", {
                                class: normalizeClass([thumbIcon(row), "vlm-thumb-ph-icon"])
                              }, null, 2)
                            ], 4)),
                      (row._catLabel)
                        ? (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(row._catLabel), 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_27, [
                      createElementVNode("div", _hoisted_28, [
                        createElementVNode("h3", _hoisted_29, toDisplayString(row['title']), 1),
                        _cache[24] || (_cache[24] = createElementVNode("i", { class: "fa-solid fa-angle-right vlm-title-arrow" }, null, -1))
                      ]),
                      (row._summary)
                        ? (openBlock(), createElementBlock("p", _hoisted_30, toDisplayString(row._summary), 1))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_31, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(META_FIELDS, (mf) => {
                          return createElementVNode("span", {
                            key: mf.columnName,
                            class: "vlm-meta-item"
                          }, [
                            _cache[25] || (_cache[25] = createElementVNode("i", { class: "fa-solid fa-circle-info" }, null, -1)),
                            createElementVNode("span", _hoisted_32, toDisplayString(mf.columnComment) + "：", 1),
                            createElementVNode("span", _hoisted_33, toDisplayString(fmtCell(mf, row)), 1)
                          ])
                        }), 64))
                      ])
                    ])
                  ]),
                  _cache[26] || (_cache[26] = createElementVNode("div", { class: "vlm-divider" }, null, -1))
                ], 8, _hoisted_20))
              }), 128))
            ]),
            (total.value > 0)
              ? (openBlock(), createElementBlock("div", _hoisted_34, [
                  createVNode(_component_el_pagination, {
                    "current-page": currentPage.value,
                    "onUpdate:currentPage": _cache[11] || (_cache[11] = $event => ((currentPage).value = $event)),
                    "page-size": pageSize.value,
                    "onUpdate:pageSize": _cache[12] || (_cache[12] = $event => ((pageSize).value = $event)),
                    total: total.value,
                    "page-sizes": [10, 20, 50],
                    layout: "prev, pager, next, sizes, jumper",
                    onSizeChange: handleQuery,
                    onCurrentChange: fetchList
                  }, null, 8, ["current-page", "page-size", "total"])
                ]))
              : createCommentVNode("", true)
          ])
        ])
      ], 2)
    ])
  ]))
}
}

};

export { _sfc_main as Page, _sfc_main as default };
