const { computed, ref, reactive, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createVNode, unref, withCtx, createTextVNode, createBlock, toDisplayString, createCommentVNode, Fragment, renderList, withDirectives, normalizeClass, withKeys  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kc-desk",
  "data-page-archetype": "A13"
};
const _hoisted_2 = { class: "kc-head" };
const _hoisted_3 = { class: "kc-head__ops" };
const _hoisted_4 = { class: "kc-error__text" };
const _hoisted_5 = { class: "kc-body" };
const _hoisted_6 = {
  "element-loading-text": "加载课程类别",
  class: "kc-tree"
};
const _hoisted_7 = { class: "kc-tree__head" };
const _hoisted_8 = { class: "kc-tree__list" };
const _hoisted_9 = { class: "kc-tree__cnt" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "kc-tree__name" };
const _hoisted_12 = { class: "kc-tree__cnt" };
const _hoisted_13 = {
  key: 0,
  class: "kc-tree__empty"
};
const _hoisted_14 = { class: "kc-main" };
const _hoisted_15 = { class: "kc-filter" };
const _hoisted_16 = { class: "kc-filter__hint" };
const _hoisted_17 = {
  key: 0,
  class: "kc-batch"
};
const _hoisted_18 = { class: "kc-batch__text" };
const _hoisted_19 = { class: "kc-batch__ops" };
const _hoisted_20 = { class: "kc-table" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "kc-score" };
const _hoisted_23 = { class: "kc-muted" };
const _hoisted_24 = {
  key: 1,
  class: "kc-muted"
};
const _hoisted_25 = {
  key: 1,
  class: "kc-muted"
};
const _hoisted_26 = { class: "kc-empty" };
const _hoisted_27 = { class: "kc-empty__title" };
const _hoisted_28 = { class: "kc-empty__hint" };
const _hoisted_29 = { class: "kc-empty__ops" };
const _hoisted_30 = { class: "kc-pager" };
const _hoisted_31 = {
  key: 1,
  class: "kc-modal__warn"
};
const PAGE_SIZE = 12;
const TABLE = 'lc_kecheng_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';
const URL_STATS = '/api/lc/data-service/ds_kc_desk_stats';
const URL_LIST = '/api/lc/data-service/ds_kc_desk_list';
const URL_CHAPTERS = '/api/lc/data-service/ds_kc_desk_chapters';
const URL_SUBMIT = '/api/lc/data-service/ds_kc_desk_submit';
const URL_TREE = '/api/lc/data-service/ds_kc_desk_tree';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Plus, Search, Document  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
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


const TABS = [
  { name: '全部', label: '全部', key: 'total' },
  { name: '草稿', label: '草稿', key: 'draft' },
  { name: '待上架', label: '待上架', key: 'pending' },
  { name: '已上架', label: '已上架', key: 'online' },
  { name: '已下架', label: '已下架', key: 'offline' }
];

const route = useRoute();
const router = useRouter();

const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const loading = ref(false);
const submitting = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const total = ref(0);
const page = ref(1);
const keyword = ref('');
const onlyGap = ref(false);
const activeTab = ref('全部');
const selectedIds = ref([]);
const tree = ref([]);
const treeLoading = ref(false);
const activeCategoryId = ref('');

const stat = reactive({
  total: 0,
  draft: 0,
  pending: 0,
  online: 0,
  offline: 0,
  gapCourse: 0,
  missCourseware: 0,
  avgScore: 0
});

const form = reactive({ visible: false, title: '课程信息', mode: 'view', id: null, path: '' });
const chapter = reactive({
  visible: false,
  kind: 'chapters',
  title: '课程章节',
  loading: false,
  rows: [],
  missCount: 0,
  course: {}
});

const selected = computed(() => rows.value.filter((row) => selectedIds.value.indexOf(row.id) > -1));
const selectedHours = computed(() =>
  selected.value.reduce((sum, row) => sum + num(row.chapterHours), 0).toFixed(1)
);

const emptyTitle = computed(() => {
  if (keyword.value) return `没有匹配「${keyword.value}」的课程`
  if (activeTab.value === '草稿') return '还没有草稿课程'
  if (activeTab.value === '待上架') return '还没有待上架课程'
  if (activeTab.value === '已上架') return '还没有课程上架'
  if (activeTab.value === '已下架') return '还没有已下架课程'
  return '当前没有课程'
});

const emptyHint = computed(() => {
  if (keyword.value || onlyGap.value) return '换一个关键字，或关掉「只看有缺口」再看全部课程'
  if (activeTab.value === '草稿') return '点「新建课程」开始编写第一门课，编好章节再回来送审'
  if (activeTab.value === '已上架') return '把草稿勾选后批量送审，状态变为待上架再上架'
  return '课程按上架四态分组，切换页签看其他状态'
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function fmt(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}

function statusTone(status) {
  if (status === '待上架') return 'pending'
  if (status === '已上架') return 'online'
  if (status === '已下架') return 'offline'
  return 'draft'
}

function cardBadges(row) {
  const badges = [];
  if (num(row.chapterCount) === 0) badges.push({ text: '缺章节', tone: 'danger' });
  if (num(row.missCourseware) > 0) badges.push({ text: `缺课件 ${num(row.missCourseware)}`, tone: 'danger' });
  if (num(row.scoreCount) > 0 && num(row.scoreAvg) < 3) badges.push({ text: '待改版', tone: 'warn' });
  return badges
}

function call(url, data) {
  return request({ url, method: 'post', data: data || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function loadStats() {
  return call(URL_STATS, {}).then((data) => {
    const one = (Array.isArray(data) ? data[0] : data) || {};
    stat.total = num(one.total);
    stat.draft = num(one.draft);
    stat.pending = num(one.pending);
    stat.online = num(one.online);
    stat.offline = num(one.offline);
    stat.gapCourse = num(one.gapCourse);
    stat.missCourseware = num(one.missCourseware);
    stat.avgScore = num(one.avgScore);
  })
}

function loadTree() {
  treeLoading.value = true;
  return call(URL_TREE, { status_text: activeTab.value === '全部' ? '' : activeTab.value })
    .then((data) => {
      tree.value = Array.isArray(data) ? data : [];
    })
    .catch((err) => {
      tree.value = [];
      errorMsg.value = (err && err.message) || '类别加载失败';
    })
    .finally(() => {
      treeLoading.value = false;
    })
}

function selectCategory(id) {
  const next = id || '';
  if (activeCategoryId.value === next) return
  activeCategoryId.value = next;
  page.value = 1;
  loadList().catch((err) => {
    errorMsg.value = (err && err.message) || '接口异常';
  });
}

function canSelect(row) {
  return row && row.statusText === '草稿'
}

function onSelectionChange(selection) {
  selectedIds.value = (selection || []).map((row) => row.id);
}

function loadList() {
  const params = {
    status_text: activeTab.value === '全部' ? '' : activeTab.value,
    category_id: activeCategoryId.value,
    keyword: keyword.value,
    only_gap: onlyGap.value ? '1' : '0',
    page: page.value,
    perPage: PAGE_SIZE
  };
  return call(URL_LIST, params).then((data) => {
    rows.value = (data && data.rows) || [];
    total.value = num(data && data.total);
    selectedIds.value = selectedIds.value.filter((id) => rows.value.some((row) => row.id === id));
  })
}

function loadAll() {
  loading.value = true;
  errorMsg.value = '';
  Promise.all([loadStats(), loadTree(), loadList()])
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
      rows.value = [];
      total.value = 0;
    })
    .finally(() => {
      loading.value = false;
    });
}

function reload() {
  page.value = 1;
  loadAll();
}

function resetFilter() {
  keyword.value = '';
  onlyGap.value = false;
  activeTab.value = '全部';
  activeCategoryId.value = '';
  reload();
}

function onTabChange() {
  reload();
}

function onPageChange() {
  loadList().catch((err) => {
    errorMsg.value = (err && err.message) || '接口异常';
  });
}

function clearSelection() {
  selectedIds.value = [];
}

function openForm(mode, row) {
  const safeMode = mode === 'add' ? 'add' : mode;
  form.mode = safeMode;
  form.id = safeMode === 'add' ? null : row && row.id;
  form.title = safeMode === 'add' ? '新增课程' : safeMode === 'edit' ? '修改课程' : '查看课程';
  form.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  form.visible = true;
}

function onFormSaved() {
  form.visible = false;
  loadAll();
}

function openPreview(row) {
  if (row.statusText !== '已上架') {
    ElMessage.warning('只有已上架课程可以预览学习页');
    return
  }
  chapter.kind = 'preview';
  chapter.title = `${row.courseName} · 预览学习页（只读）`;
  chapter.course = row;
  chapter.visible = true;
  loadChapters(row);
}

function loadChapters(row) {
  chapter.loading = true;
  chapter.rows = [];
  chapter.missCount = 0;
  call(URL_CHAPTERS, { course_id: row.id })
    .then((data) => {
      const list = Array.isArray(data) ? data : (data && data.rows) || [];
      chapter.rows = list;
      chapter.missCount = list.filter((item) => num(item.hasFile) === 0 && item.chapterStatus === '已发布').length;
    })
    .catch((err) => {
      ElMessage.error(`章节加载失败：${(err && err.message) || '接口异常'}`);
    })
    .finally(() => {
      chapter.loading = false;
    });
}

function goArrange(row) {
  if (!row || !row.id) return
  router.push({
    path: `/dynamic/${CHAPTER_TABLE}/zjbp-gzt`,
    query: { course_id: String(row.id), focus: num(row.missCourseware) > 0 ? 'courseware' : '' }
  });
}

function askSubmit() {
  const picked = selected.value;
  if (!picked.length) {
    ElMessage.warning('先勾选要送审的草稿课程');
    return
  }
  const ids = picked.map((row) => row.id);
  ElMessageBox.confirm(
    `确认把 ${ids.length} 门课程由「草稿」提交为「待上架」？上架时间与下架时间不变，送审后可在「待上架」页签继续核对。`,
    '批量送审确认',
    { type: 'warning', confirmButtonText: '确认送审', cancelButtonText: '再想想' }
  )
    .then(() => submitIds(ids))
    .catch(() => {});
}

function submitIds(ids) {
  submitting.value = true;
  call(URL_SUBMIT, { ids: ids.join(',') })
    .then((affected) => {
      const changed = num(affected);
      ElMessage.success(changed > 0 ? `已提交 ${changed} 门课程，状态变为待上架` : '所选课程已不在草稿态，未做变更');
      selectedIds.value = [];
      loadAll();
    })
    .catch((err) => {
      ElMessage.error(`送审失败：${(err && err.message) || '接口异常'}`);
    })
    .finally(() => {
      submitting.value = false;
    });
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[13] || (_cache[13] = createElementVNode("div", { class: "kc-head__main" }, [
        createElementVNode("h1", { class: "kc-head__title" }, "课程开发工作台"),
        createElementVNode("p", { class: "kc-head__sub" }, "左侧选课程类别，右侧按上架状态管理课程，勾选草稿批量送审，看章节与课件缺口、评价口碑")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          loading: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Plus),
          onClick: _cache[0] || (_cache[0] = $event => (openForm('add')))
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("新建课程", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "kc-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_4, "数据加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createVNode(_component_el_tabs, {
      modelValue: activeTab.value,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      class: "kc-tabs",
      onTabChange: onTabChange
    }, {
      default: withCtx(() => [
        (openBlock(), createElementBlock(Fragment, null, renderList(TABS, (tab) => {
          return createVNode(_component_el_tab_pane, {
            key: tab.name,
            name: tab.name,
            label: `${tab.label}(${stat[tab.key] || 0})`
          }, null, 8, ["name", "label"])
        }), 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createElementVNode("div", _hoisted_5, [
      withDirectives((openBlock(), createElementBlock("aside", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "kc-tree__title" }, "课程类别", -1)),
          createVNode(_component_el_button, {
            link: "",
            type: "primary",
            size: "small",
            icon: unref(Refresh),
            onClick: loadTree
          }, {
            default: withCtx(() => [...(_cache[15] || (_cache[15] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ]),
        createElementVNode("ul", _hoisted_8, [
          createElementVNode("li", null, [
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["kc-tree__node", { 'is-active': !activeCategoryId.value }]),
              onClick: _cache[2] || (_cache[2] = $event => (selectCategory('')))
            }, [
              _cache[17] || (_cache[17] = createElementVNode("span", { class: "kc-tree__name" }, "全部课程", -1)),
              createElementVNode("span", _hoisted_9, toDisplayString(stat.total), 1)
            ], 2)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(tree.value, (node) => {
            return (openBlock(), createElementBlock("li", {
              key: node.typeId
            }, [
              createElementVNode("button", {
                type: "button",
                class: normalizeClass(["kc-tree__node", { 'is-active': activeCategoryId.value === String(node.typeId) }]),
                onClick: $event => (selectCategory(String(node.typeId)))
              }, [
                createElementVNode("span", _hoisted_11, toDisplayString(node.typeName || '未分类'), 1),
                createElementVNode("span", _hoisted_12, toDisplayString(num(node.cnt)), 1)
              ], 10, _hoisted_10)
            ]))
          }), 128))
        ]),
        (!tree.value.length && !treeLoading.value)
          ? (openBlock(), createElementBlock("p", _hoisted_13, "当前上架状态下暂无类别数据"))
          : createCommentVNode("", true)
      ])), [
        [_directive_loading, treeLoading.value]
      ]),
      createElementVNode("section", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
            class: "kc-filter__input",
            placeholder: "搜索课程名称 / 课程编码",
            clearable: "",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(reload, ["enter"]),
            onClear: reload
          }, null, 8, ["modelValue", "prefix-icon"]),
          createVNode(_component_el_checkbox, {
            modelValue: onlyGap.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((onlyGap).value = $event)),
            class: "kc-filter__gap",
            onChange: reload
          }, {
            default: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createTextVNode("只看有缺口", -1)
            ]))]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            type: "primary",
            icon: unref(Search),
            onClick: reload
          }, {
            default: withCtx(() => [...(_cache[19] || (_cache[19] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }, 8, ["icon"]),
          createVNode(_component_el_button, { onClick: resetFilter }, {
            default: withCtx(() => [...(_cache[20] || (_cache[20] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }),
          createElementVNode("span", _hoisted_16, "共 " + toDisplayString(total.value) + " 门 · 每页 " + toDisplayString(PAGE_SIZE) + " 条", 1)
        ]),
        (selected.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              createElementVNode("span", _hoisted_18, [
                _cache[21] || (_cache[21] = createTextVNode(" 已选 ", -1)),
                createElementVNode("b", null, toDisplayString(selected.value.length), 1),
                createTextVNode(" 门草稿 · 合计 " + toDisplayString(selectedHours.value) + " 学时 ", 1)
              ]),
              createElementVNode("div", _hoisted_19, [
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: clearSelection
                }, {
                  default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                    createTextVNode("清空", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  loading: submitting.value,
                  onClick: askSubmit
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createTextVNode("批量送审", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_20, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            "element-loading-text": "正在加载课程",
            data: rows.value,
            "row-key": "id",
            size: "default",
            border: "",
            stripe: "",
            height: "100%",
            onSelectionChange: onSelectionChange
          }, {
            empty: withCtx(() => [
              createElementVNode("div", _hoisted_26, [
                createElementVNode("p", _hoisted_27, toDisplayString(emptyTitle.value), 1),
                createElementVNode("span", _hoisted_28, toDisplayString(emptyHint.value), 1),
                createElementVNode("div", _hoisted_29, [
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: resetFilter
                  }, {
                    default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                      createTextVNode("看全部课程", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: _cache[5] || (_cache[5] = $event => (openForm('add')))
                  }, {
                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                      createTextVNode("新建课程", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                type: "selection",
                width: "46",
                selectable: canSelect,
                fixed: "left"
              }),
              createVNode(_component_el_table_column, {
                label: "课程名称",
                "min-width": "210",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx((scope) => [
                  createElementVNode("button", {
                    type: "button",
                    class: "kc-link",
                    onClick: $event => (openForm('view', scope.row))
                  }, toDisplayString(scope.row.courseName), 9, _hoisted_21)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "courseCode",
                label: "课程编码",
                width: "132",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "课程类别",
                width: "104"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString(scope.row.typeName || '未分类'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "责任内训师",
                width: "112",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString(scope.row.teacherName || '未指定'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "章节学时 / 总学时",
                width: "152",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString(num(scope.row.chapterHours)) + " / " + toDisplayString(num(scope.row.totalHours)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "章节",
                width: "76",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString(num(scope.row.chapterCount)) + " 章", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "评价",
                width: "150"
              }, {
                default: withCtx((scope) => [
                  (num(scope.row.scoreCount) > 0)
                    ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createElementVNode("b", _hoisted_22, toDisplayString(num(scope.row.scoreAvg)), 1),
                        createElementVNode("span", _hoisted_23, "分 · " + toDisplayString(num(scope.row.scoreCount)) + " 条", 1)
                      ], 64))
                    : (openBlock(), createElementBlock("span", _hoisted_24, "暂无评价"))
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "缺口",
                width: "146"
              }, {
                default: withCtx((scope) => [
                  (cardBadges(scope.row).length)
                    ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(cardBadges(scope.row), (badge) => {
                        return (openBlock(), createElementBlock("span", {
                          key: badge.text,
                          class: normalizeClass(["kc-badge", 'is-' + badge.tone])
                        }, toDisplayString(badge.text), 3))
                      }), 128))
                    : (openBlock(), createElementBlock("span", _hoisted_25, "—"))
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "上架状态",
                width: "92",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(["kc-tag", 'tone-' + statusTone(scope.row.statusText)])
                  }, toDisplayString(scope.row.statusText), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "上架时间",
                width: "136"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString(fmt(scope.row.publishTime)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "188",
                fixed: "right"
              }, {
                default: withCtx((scope) => [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    size: "small",
                    onClick: $event => (openForm('edit', scope.row))
                  }, {
                    default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    size: "small",
                    onClick: $event => (goArrange(scope.row))
                  }, {
                    default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                      createTextVNode("编排章节", -1)
                    ]))]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_button, {
                    link: "",
                    size: "small",
                    class: normalizeClass(["kc-btn-preview", { 'is-disabled': scope.row.statusText !== '已上架' }]),
                    disabled: scope.row.statusText !== '已上架',
                    onClick: $event => (openPreview(scope.row))
                  }, {
                    default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                      createTextVNode("预览", -1)
                    ]))]),
                    _: 1
                  }, 8, ["class", "disabled", "onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createElementVNode("footer", _hoisted_30, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((page).value = $event)),
            "page-size": PAGE_SIZE,
            total: total.value,
            layout: "total, prev, pager, next, jumper",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[29] || (_cache[29] = createElementVNode("p", { class: "kc-modal__tip" }, "课程信息在平台生成表单里维护，保存后卡片与指标自动刷新；本页不自写表单。", -1)),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: form.path,
              mode: form.mode,
              id: form.id,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: chapter.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((chapter.visible) = $event)),
      title: chapter.title,
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[8] || (_cache[8] = $event => (chapter.visible = false))
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[9] || (_cache[9] = $event => (goArrange(chapter.course)))
        }, {
          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
            createTextVNode("去编排章节", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (chapter.kind === 'preview')
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 4,
              border: "",
              size: "small",
              class: "kc-preview"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "课程" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(chapter.course.courseName), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "编码" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(chapter.course.courseCode), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "适用厂区" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(chapter.course.plantName || '未填'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "适用岗位" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(chapter.course.applyPost || '未填'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "总学时" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(num(chapter.course.totalHours)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "章节数" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(num(chapter.course.chapterCount)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "评分" }, {
                  default: withCtx(() => [
                    (num(chapter.course.scoreCount) > 0)
                      ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createTextVNode(toDisplayString(num(chapter.course.scoreAvg)) + " 分（" + toDisplayString(num(chapter.course.scoreCount)) + " 条） ", 1)
                        ], 64))
                      : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createTextVNode("暂无评价")
                        ], 64))
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "上架时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmt(chapter.course.publishTime)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, {
                  label: "课程简介",
                  span: 4
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(chapter.course.courseIntro || '暂无简介'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: chapter.rows,
          size: "small",
          border: "",
          class: "kc-chapter-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "sortNo",
              label: "顺序",
              width: "70",
              align: "center"
            }),
            createVNode(_component_el_table_column, {
              prop: "chapterName",
              label: "章节名称",
              "min-width": "220",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "chapterHours",
              label: "学时",
              width: "80",
              align: "center"
            }),
            createVNode(_component_el_table_column, {
              prop: "studyType",
              label: "必修选修",
              width: "90",
              align: "center"
            }),
            createVNode(_component_el_table_column, {
              prop: "coursewareName",
              label: "课件名称",
              "min-width": "160",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "coursewareType",
              label: "课件类型",
              width: "90",
              align: "center"
            }),
            createVNode(_component_el_table_column, {
              label: "课件文件",
              width: "100",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass(num(scope.row.hasFile) ? 'kc-file is-ok' : 'kc-file is-miss')
                }, toDisplayString(num(scope.row.hasFile) ? '已挂接' : '缺文件'), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "chapterStatus",
              label: "章节状态",
              width: "100",
              align: "center"
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, chapter.loading]
        ]),
        (chapter.missCount)
          ? (openBlock(), createElementBlock("p", _hoisted_31, " 有 " + toDisplayString(chapter.missCount) + " 章已发布但未挂课件文件，去「编排章节」补登记 ", 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2d72c689"]]);

export { Page, Page as default };
