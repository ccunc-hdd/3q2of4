const { ref, reactive, computed, onMounted, nextTick, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, createTextVNode, unref, createBlock, createCommentVNode, withKeys, withDirectives, withModifiers, createStaticVNode  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zj-desk",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "zj-head" };
const _hoisted_3 = { class: "zj-head__chips" };
const _hoisted_4 = { class: "zj-head__ops" };
const _hoisted_5 = { class: "zj-error__text" };
const _hoisted_6 = { class: "zj-col zj-col--courses" };
const _hoisted_7 = { class: "zj-col__head" };
const _hoisted_8 = { class: "zj-col__meta" };
const _hoisted_9 = {
  "element-loading-text": "正在加载课程",
  class: "zj-col__body"
};
const _hoisted_10 = {
  key: 0,
  class: "zj-skeleton"
};
const _hoisted_11 = {
  key: 1,
  class: "zj-empty"
};
const _hoisted_12 = ["aria-selected", "onClick", "onDblclick", "onKeydown"];
const _hoisted_13 = { class: "zj-card__line1" };
const _hoisted_14 = ["title"];
const _hoisted_15 = { class: "zj-card__line2" };
const _hoisted_16 = { class: "zj-card__count" };
const _hoisted_17 = {
  key: 0,
  class: "zj-card__miss"
};
const _hoisted_18 = {
  key: 1,
  class: "zj-card__ok"
};
const _hoisted_19 = { class: "zj-col__foot" };
const _hoisted_20 = { class: "zj-col__head zj-col__head--right" };
const _hoisted_21 = { class: "zj-cur" };
const _hoisted_22 = ["title"];
const _hoisted_23 = { class: "zj-cur__meta" };
const _hoisted_24 = { class: "zj-acts" };
const _hoisted_25 = {
  key: 0,
  class: "zj-skeleton"
};
const _hoisted_26 = {
  key: 1,
  class: "zj-empty"
};
const _hoisted_27 = { class: "zj-empty__hint" };
const _hoisted_28 = {
  key: 2,
  class: "zj-empty"
};
const _hoisted_29 = {
  key: 3,
  class: "zj-empty"
};
const _hoisted_30 = ["onDragstart", "onDragover", "onDrop"];
const _hoisted_31 = { class: "zj-row__no" };
const _hoisted_32 = ["title"];
const _hoisted_33 = { class: "zj-row__hours" };
const _hoisted_34 = ["disabled", "title", "onClick"];
const _hoisted_35 = { class: "zj-cell" };
const _hoisted_36 = { class: "zj-cell" };
const _hoisted_37 = { class: "zj-foot" };
const _hoisted_38 = { class: "zj-foot__calc" };
const PAGE_SIZE = 8;
const TABLE_COURSE = 'lc_kecheng_aqsctrain';
const TABLE_CHAPTER = 'lc_kechengzhangjie_aqsctrain';
const URL_STATS = '/api/lc/data-service/ds_kc_zjbp_stats';
const URL_COURSES = '/api/lc/data-service/ds_kc_zjbp_courses';
const URL_CHAPTERS = '/api/lc/data-service/ds_kc_zjbp_chapters';
const URL_FOOTER = '/api/lc/data-service/ds_kc_zjbp_footer';
const URL_PATCH = '/api/lc/data-service/ds_kc_zjbp_patch';
const URL_REORDER = '/api/lc/data-service/ds_kc_zjbp_reorder';
const URL_PUBLISH = '/api/lc/data-service/ds_kc_zjbp_publish';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Plus, Search, Document, Warning  } = window.ElementPlusIconsVue || {};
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


const STATUS_OPTIONS = ['全部', '待上架', '草稿', '已上架', '已下架'];
const CW_TYPES = ['视频', '文档', '音频', '直播'];
const route = useRoute();
const rightBody = ref(null);
const leftOpen = ref(false);

const loading = ref(false);
const rightLoading = ref(false);
const publishing = ref(false);
const errorMsg = ref('');
const rightError = ref('');
const focusFlash = ref(false);
const savedId = ref('');
const rows = ref([]);
const total = ref(0);
const page = ref(1);
const keyword = ref('');
const statusText = ref('全部');
const chapters = ref([]);
const stats = reactive({ courseCnt: 0, pendingCnt: 0, chapterCnt: 0, publishedCnt: 0, missCnt: 0 });
const current = reactive({ id: '', courseName: '', statusText: '' });
const footer = reactive({ chapterCount: 0, publishedCount: 0, draftCount: 0, stoppedCount: 0, missCount: 0, chapterHours: 0, totalHours: 0, diffHours: 0, maxSort: 0 });
const chapterForm = reactive({ visible: false, title: '章节', mode: 'add', id: null, path: '' });
const courseForm = reactive({ visible: false, title: '课程', mode: 'edit', id: null, path: '' });

const dragIndex = ref(-1);
const overIndex = ref(-1);
const dropAfter = ref(false);
const addContext = ref({ ids: [], maxSort: 0 });
let seqRight = 0;

const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const pendingPublish = computed(() => {
  const rest = num(footer.chapterCount) - num(footer.stoppedCount) - num(footer.publishedCount);
  return rest > 0 ? rest : 0
});

const diffValue = computed(() => Math.round((num(footer.chapterHours) - num(footer.totalHours)) * 10) / 10);

const diffTone = computed(() => (diffValue.value > 0 ? 'over' : diffValue.value < 0 ? 'under' : 'even'));

const diffLabel = computed(() => {
  if (diffValue.value === 0) return '学时已对齐'
  return diffValue.value > 0 ? `多 ${diffValue.value.toFixed(1)} 学时` : `少 ${Math.abs(diffValue.value).toFixed(1)} 学时`
});

const chips = computed(() => [
  { key: 'course', label: '课程', value: num(stats.courseCnt), tone: 'plain' },
  { key: 'pending', label: '待上架', value: num(stats.pendingCnt), tone: 'warn' },
  { key: 'chapter', label: '章节', value: num(stats.chapterCnt), tone: 'plain' },
  { key: 'miss', label: '缺课件', value: num(stats.missCnt), tone: 'danger' }
]);

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function hours(value) {
  return num(value).toFixed(1)
}

function statusTone(status) {
  if (status === '待上架') return 'pending'
  if (status === '已发布' || status === '已上架') return 'done'
  if (status === '已停用' || status === '已下架') return 'off'
  return 'draft'
}

function cardTone(row) {
  return 'is-' + statusTone(row.statusText)
}

function hourTone(row) {
  const diff = Math.round((num(row.chapterHours) - num(row.totalHours)) * 10) / 10;
  if (!num(row.chapterCount)) return 'under'
  if (diff > 0) return 'over'
  if (diff < 0) return 'under'
  return 'even'
}

function hourLabel(row) {
  if (!num(row.chapterCount)) return '未编章节'
  const diff = Math.round((num(row.chapterHours) - num(row.totalHours)) * 10) / 10;
  if (diff === 0) return '学时对齐'
  return diff > 0 ? `学时多 ${diff.toFixed(1)}` : `学时少 ${Math.abs(diff).toFixed(1)}`
}

function isStop(row) {
  return row.chapterStatus === '已停用'
}

function isMiss(row) {
  return row.chapterStatus === '已发布' && num(row.hasFile) === 0
}

function call(url, data) {
  return request({ url, method: 'post', data: data || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function pickRows(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function loadStats() {
  return call(URL_STATS, {}).then((data) => {
    const one = (Array.isArray(data) ? data[0] : data) || {};
    stats.courseCnt = num(one.courseCnt);
    stats.pendingCnt = num(one.pendingCnt);
    stats.chapterCnt = num(one.chapterCnt);
    stats.publishedCnt = num(one.publishedCnt);
    stats.missCnt = num(one.missCnt);
  })
}

function loadCourses(targetPage, keepFocus) {
  const onlyOnce = keepFocus ? '' : String((route.query && route.query.course_id) || '');
  return call(URL_COURSES, {
    keyword: keyword.value,
    status_text: statusText.value === '全部' ? '' : statusText.value,
    focus_id: onlyOnce,
    page: targetPage || page.value,
    perPage: PAGE_SIZE
  }).then((data) => {
    rows.value = pickRows(data);
    total.value = num(data && data.total);
  })
}

function reloadCourses() {
  page.value = 1;
  loadCourses(1, true).catch((err) => {
    errorMsg.value = (err && err.message) || '接口异常';
  });
}

function onPageChange(next) {
  page.value = next;
  loadCourses(next, true).catch((err) => {
    errorMsg.value = (err && err.message) || '接口异常';
  });
}

function clearFilter() {
  keyword.value = '';
  statusText.value = '全部';
  reloadCourses();
}

function stepCard(delta) {
  if (!rows.value.length) return
  const idx = rows.value.findIndex((row) => row.id === current.id);
  const next = Math.min(rows.value.length - 1, Math.max(0, (idx < 0 ? 0 : idx) + delta));
  selectCourse(rows.value[next]);
}

function selectCourse(row) {
  if (!row || !row.id) return
  if (row.id === current.id) return
  current.id = row.id;
  current.courseName = row.courseName;
  current.statusText = row.statusText;
  chapters.value = [];
  rightError.value = '';
  Object.assign(footer, {
    chapterCount: 0,
    publishedCount: 0,
    draftCount: 0,
    stoppedCount: 0,
    missCount: 0,
    chapterHours: 0,
    totalHours: 0,
    diffHours: 0,
    maxSort: 0
  });
  refreshRight();
  if (typeof window !== 'undefined' && window.innerWidth < 1280) leftOpen.value = false;
}

function refreshRight() {
  if (!current.id) return
  const token = ++seqRight;
  rightLoading.value = true;
  call(URL_CHAPTERS, { course_id: current.id })
    .then((data) => {
      if (token !== seqRight) return
      chapters.value = pickRows(data);
      rightError.value = '';
    })
    .catch((err) => {
      if (token !== seqRight) return
      rightError.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      if (token === seqRight) rightLoading.value = false;
    });
  call(URL_FOOTER, { course_id: current.id })
    .then((data) => {
      if (token !== seqRight) return
      const one = (Array.isArray(data) ? data[0] : data) || {};
      footer.chapterCount = num(one.chapterCount);
      footer.publishedCount = num(one.publishedCount);
      footer.draftCount = num(one.draftCount);
      footer.stoppedCount = num(one.stoppedCount);
      footer.missCount = num(one.missCount);
      footer.chapterHours = num(one.chapterHours);
      footer.totalHours = num(one.totalHours);
      footer.diffHours = num(one.diffHours);
      footer.maxSort = num(one.maxSort);
    })
    .catch((err) => {
      if (token !== seqRight) return
      rightError.value = (err && err.message) || '接口异常';
    });
}

function reloadAll() {
  loading.value = true;
  errorMsg.value = '';
  page.value = 1;
  Promise.all([loadStats(), loadCourses(1, false)])
    .then(() => {
      const first = rows.value[0];
      if (!first) return
      if (first.id === current.id) refreshRight();
      else selectCourse(first);
    })
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
      rows.value = [];
      total.value = 0;
    })
    .finally(() => {
      loading.value = false;
    });
}

function onDragStart(idx, event) {
  if (isStop(chapters.value[idx] || {})) {
    event.preventDefault();
    return
  }
  dragIndex.value = idx;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    try {
      event.dataTransfer.setData('text/plain', String(idx));
    } catch (err) {
      /* 部分内核禁止写 dataTransfer，忽略即可 */
    }
  }
}

function onDragOver(idx, event) {
  if (dragIndex.value < 0 || isStop(chapters.value[idx] || {})) return
  const rect = event.currentTarget.getBoundingClientRect();
  overIndex.value = idx;
  dropAfter.value = event.clientY - rect.top > rect.height / 2;
}

function onDrop(idx) {
  const from = dragIndex.value;
  if (from < 0 || from === idx) {
    onDragEnd();
    return
  }
  const moved = chapters.value[from];
  const target = chapters.value[idx];
  if (!moved || !target) {
    onDragEnd();
    return
  }
  const rest = chapters.value.filter((row) => row.id !== moved.id);
  let pos = rest.findIndex((row) => row.id === target.id);
  if (pos < 0) pos = rest.length;
  if (dropAfter.value) pos += 1;
  const next = rest.slice();
  next.splice(pos, 0, moved);
  chapters.value = next;
  onDragEnd();
  commitOrder(next);
}

function onDragEnd() {
  dragIndex.value = -1;
  overIndex.value = -1;
  dropAfter.value = false;
}

function commitOrder(list) {
  const courseId = current.id;
  if (!courseId || !list.length) return
  const token = ++seqRight;
  call(URL_REORDER, { course_id: courseId, order_ids: list.map((row) => row.id).join(',') })
    .then((affected) => {
      if (token !== seqRight) return
      ElMessage.success(`已保存新顺序：${num(affected)} 条章节 sort_no 重排为 10 步长`);
      refreshRight();
      loadCourses(page.value, true).catch(() => {});
    })
    .catch((err) => {
      if (token !== seqRight) return
      ElMessage.error(`排序未保存：${(err && err.message) || '接口异常'}`);
      refreshRight();
    });
}

function patchField(row, field) {
  if (!row || !row.id || isStop(row)) return
  const payload = { chapter_id: row.id };
  if (field === 'studyType') payload.study_type = row.studyType;
  if (field === 'coursewareType') payload.courseware_type = row.coursewareType;
  if (field === 'coursewareDuration') payload.courseware_duration = String(num(row.coursewareDuration));
  call(URL_PATCH, payload)
    .then(() => {
      savedId.value = row.id;
      if (typeof window !== 'undefined') {
        window.setTimeout(() => {
          if (savedId.value === row.id) savedId.value = '';
        }, 1200);
      }
    })
    .catch((err) => {
      ElMessage.error(`保存失败，已回滚：${(err && err.message) || '接口异常'}`);
      refreshRight();
    });
}

function askPublish() {
  const count = pendingPublish.value;
  if (!count) {
    ElMessage.warning('该课章节都已发布，没有可改的章节');
    return
  }
  ElMessageBox.confirm(
    `确认把「${current.courseName}」的 ${count} 条章节改为已发布？已停用的 ${num(footer.stoppedCount)} 条不会被覆盖，发布后可在章节行看到状态变化。`,
    '批量发布确认',
    { type: 'warning', confirmButtonText: '确认发布', cancelButtonText: '再想想' }
  )
    .then(() => doPublish())
    .catch(() => {});
}

function doPublish() {
  publishing.value = true;
  call(URL_PUBLISH, { course_id: current.id })
    .then((affected) => {
      ElMessage.success(`已发布 ${num(affected)} 条章节`);
      refreshRight();
      loadCourses(page.value, true).catch(() => {});
    })
    .catch((err) => {
      ElMessage.error(`批量发布失败：${(err && err.message) || '接口异常'}`);
    })
    .finally(() => {
      publishing.value = false;
    });
}

function openChapterAdd() {
  if (!current.id) {
    ElMessage.warning('先在左栏选一门课程');
    return
  }
  addContext.value = { ids: chapters.value.map((row) => row.id), maxSort: num(footer.maxSort) };
  chapterForm.mode = 'add';
  chapterForm.id = null;
  chapterForm.title = `新增章节 · ${current.courseName}`;
  chapterForm.path = `/app/${appKey.value}/dynamic/${TABLE_CHAPTER}/form`;
  chapterForm.visible = true;
}

function openChapterEdit(row) {
  if (!row || !row.id) return
  chapterForm.mode = 'edit';
  chapterForm.id = row.id;
  chapterForm.title = `章节表单 · ${row.chapterName}`;
  chapterForm.path = `/app/${appKey.value}/dynamic/${TABLE_CHAPTER}/form`;
  chapterForm.visible = true;
}

function openCourse(row) {
  if (!row || !row.id) return
  courseForm.mode = 'edit';
  courseForm.id = row.id;
  courseForm.title = `课程表单 · ${row.courseName || current.courseName}`;
  courseForm.path = `/app/${appKey.value}/dynamic/${TABLE_COURSE}/form`;
  courseForm.visible = true;
}

function onChapterSaved(entryId) {
  const wasAdd = chapterForm.mode === 'add';
  chapterForm.visible = false;
  if (!wasAdd) {
    refreshRight();
    return
  }
  const newId = entryId ? String(entryId) : '';
  if (!newId) {
    ElMessage.warning('章节已保存，但没有取到新章节 id，请在课程表单里核对关联');
    refreshRight();
    return
  }
  const orderIds = addContext.value.ids.concat(newId);
  request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: {
      mainTable: TABLE_COURSE,
      mainId: current.id,
      fieldName: 'chapters',
      relateTable: TABLE_CHAPTER,
      relateIds: [newId]
    }
  })
    .then(() => call(URL_REORDER, { course_id: current.id, order_ids: orderIds.join(',') }))
    .then(() => {
      ElMessage.success('章节已新增，sort_no 已按 10 步长排到末尾');
      refreshRight();
      loadCourses(page.value, true).catch(() => {});
    })
    .catch((err) => {
      ElMessage.warning(`章节已保存，但排到末尾失败：${(err && err.message) || '接口异常'}`);
      refreshRight();
    });
}

function onCourseSaved() {
  courseForm.visible = false;
  loadCourses(page.value, true).catch(() => {});
  refreshRight();
  loadStats().catch(() => {});
}

onMounted(() => {
  reloadAll();
  const focus = String((route.query && route.query.focus) || '');
  if (focus === 'chapters') {
    nextTick(() => {
      focusFlash.value = true;
      if (rightBody.value && rightBody.value.scrollIntoView) {
        rightBody.value.scrollIntoView({ block: 'nearest' });
      }
      if (typeof window !== 'undefined') {
        window.setTimeout(() => {
          focusFlash.value = false;
        }, 1200);
      }
    });
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[11] || (_cache[11] = createElementVNode("div", { class: "zj-head__main" }, [
        createElementVNode("h1", { class: "zj-head__title" }, "章节编排工作台"),
        createElementVNode("p", { class: "zj-head__sub" }, " 左栏选课程，右栏编排该课章节：拖动行首改学习顺序并写回 sort_no，必修选修与课件行内即改即落库，缺课件标红，页脚核对学时差 ")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
          return (openBlock(), createElementBlock("span", {
            key: chip.key,
            class: normalizeClass(["zj-chip", 'is-' + chip.tone])
          }, [
            createElementVNode("em", null, toDisplayString(chip.label), 1),
            createElementVNode("b", null, toDisplayString(chip.value), 1)
          ], 2))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_4, [
        createVNode(_component_el_button, {
          class: "zj-toggle",
          size: "small",
          onClick: _cache[0] || (_cache[0] = $event => (leftOpen.value = !leftOpen.value))
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode("课程列表", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          icon: unref(Refresh),
          loading: loading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[10] || (_cache[10] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "zj-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_5, "课程列表加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("main", {
      class: normalizeClass(["zj-body", { 'is-left-open': leftOpen.value }])
    }, [
      createElementVNode("section", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            class: "zj-search",
            size: "small",
            placeholder: "课程名称 / 编码",
            clearable: "",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(reloadCourses, ["enter"]),
            onClear: reloadCourses
          }, null, 8, ["modelValue", "prefix-icon"]),
          createVNode(_component_el_select, {
            modelValue: statusText.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((statusText).value = $event)),
            class: "zj-status",
            size: "small",
            onChange: reloadCourses
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_OPTIONS, (item) => {
                return createVNode(_component_el_option, {
                  key: item,
                  label: item,
                  value: item
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("span", _hoisted_8, "共 " + toDisplayString(total.value) + " 门 · 每页 " + toDisplayString(PAGE_SIZE) + " 条", 1)
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_9, [
          (loading.value && !rows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_10, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "zj-skeleton__card"
                  })
                }), 64))
              ]))
            : (!rows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_11, [
                  createVNode(_component_el_icon, { class: "zj-empty__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Document))
                    ]),
                    _: 1
                  }),
                  _cache[14] || (_cache[14] = createElementVNode("p", { class: "zj-empty__title" }, "没有符合条件的课程", -1)),
                  _cache[15] || (_cache[15] = createElementVNode("span", { class: "zj-empty__hint" }, "换一个关键字，或把状态切回「全部」", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: clearFilter
                  }, {
                    default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(rows.value, (row) => {
                  return (openBlock(), createElementBlock("article", {
                    key: row.id,
                    class: normalizeClass(["zj-card", [cardTone(row), { 'is-active': current.id === row.id }]]),
                    tabindex: "0",
                    "aria-selected": current.id === row.id ? 'true' : 'false',
                    onClick: $event => (selectCourse(row)),
                    onDblclick: $event => (openCourse(row)),
                    onKeydown: [
                      _cache[3] || (_cache[3] = withKeys(withModifiers($event => (stepCard(-1)), ["prevent"]), ["up"])),
                      _cache[4] || (_cache[4] = withKeys(withModifiers($event => (stepCard(1)), ["prevent"]), ["down"])),
                      withKeys(withModifiers($event => (openCourse(row)), ["prevent"]), ["enter"])
                    ]
                  }, [
                    createElementVNode("div", _hoisted_13, [
                      createElementVNode("span", {
                        class: "zj-card__name",
                        title: row.courseName
                      }, toDisplayString(row.courseName), 9, _hoisted_14),
                      createElementVNode("span", {
                        class: normalizeClass(["zj-tag", 'tone-' + statusTone(row.statusText)])
                      }, toDisplayString(row.statusText), 3)
                    ]),
                    createElementVNode("div", _hoisted_15, [
                      createElementVNode("span", _hoisted_16, [
                        createTextVNode(toDisplayString(num(row.chapterCount)) + " 章", 1),
                        createElementVNode("em", null, " / 已发布 " + toDisplayString(num(row.publishedCount)), 1)
                      ]),
                      (num(row.missCount))
                        ? (openBlock(), createElementBlock("span", _hoisted_17, "缺课件 " + toDisplayString(num(row.missCount)), 1))
                        : (openBlock(), createElementBlock("span", _hoisted_18, "课件齐")),
                      createElementVNode("span", {
                        class: normalizeClass(["zj-card__diff", 'is-' + hourTone(row)])
                      }, toDisplayString(hourLabel(row)), 3)
                    ])
                  ], 42, _hoisted_12))
                }), 128))
        ])), [
          [_directive_loading, loading.value]
        ]),
        createElementVNode("footer", _hoisted_19, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "page-size": PAGE_SIZE,
            total: total.value,
            small: "",
            layout: "total, prev, pager, next",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", {
        class: normalizeClass(["zj-col zj-col--chapters", { 'is-focus': focusFlash.value }])
      }, [
        createElementVNode("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("b", {
              class: "zj-cur__name",
              title: current.courseName
            }, toDisplayString(current.courseName || '未选择课程'), 9, _hoisted_22),
            (current.statusText)
              ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["zj-tag", 'tone-' + statusTone(current.statusText)])
                }, toDisplayString(current.statusText), 3))
              : createCommentVNode("", true),
            createElementVNode("span", _hoisted_23, toDisplayString(num(footer.chapterCount)) + " 章 · 已发布 " + toDisplayString(num(footer.publishedCount)) + " · 待改 " + toDisplayString(pendingPublish.value), 1)
          ]),
          createElementVNode("div", _hoisted_24, [
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              icon: unref(Plus),
              disabled: !current.id,
              onClick: openChapterAdd
            }, {
              default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                createTextVNode("新增章节", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              loading: publishing.value,
              disabled: !current.id || pendingPublish.value === 0,
              onClick: askPublish
            }, {
              default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                createTextVNode("批量发布", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !current.id,
              onClick: _cache[5] || (_cache[5] = $event => (openCourse(current)))
            }, {
              default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                createTextVNode("打开课程", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              icon: unref(Refresh),
              disabled: !current.id,
              onClick: refreshRight
            }, {
              default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                createTextVNode("刷新", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled"])
          ])
        ]),
        withDirectives((openBlock(), createElementBlock("div", {
          ref_key: "rightBody",
          ref: rightBody,
          "element-loading-text": "正在加载章节",
          class: "zj-col__body zj-rows"
        }, [
          (rightLoading.value && !chapters.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_25, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "zj-skeleton__row"
                  })
                }), 64))
              ]))
            : (rightError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createVNode(_component_el_icon, { class: "zj-empty__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[21] || (_cache[21] = createElementVNode("p", { class: "zj-empty__title" }, "章节加载失败", -1)),
                  createElementVNode("span", _hoisted_27, toDisplayString(rightError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: refreshRight
                  }, {
                    default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!current.id)
                ? (openBlock(), createElementBlock("div", _hoisted_28, [
                    createVNode(_component_el_icon, { class: "zj-empty__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Document))
                      ]),
                      _: 1
                    }),
                    _cache[22] || (_cache[22] = createElementVNode("p", { class: "zj-empty__title" }, "还没有选择课程", -1)),
                    _cache[23] || (_cache[23] = createElementVNode("span", { class: "zj-empty__hint" }, "在左栏点一门课，右栏就会列出它的章节", -1))
                  ]))
                : (!chapters.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_29, [
                      createVNode(_component_el_icon, { class: "zj-empty__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Document))
                        ]),
                        _: 1
                      }),
                      _cache[25] || (_cache[25] = createElementVNode("p", { class: "zj-empty__title" }, "这门课还没有章节", -1)),
                      _cache[26] || (_cache[26] = createElementVNode("span", { class: "zj-empty__hint" }, "先新增章节，再回来拖顺序、补课件", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        type: "primary",
                        onClick: openChapterAdd
                      }, {
                        default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                          createTextVNode("新增章节", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                      _cache[28] || (_cache[28] = createStaticVNode("<div class=\"zj-rows__head\" data-v-069e236d><span class=\"zj-handle\" data-v-069e236d>序</span><span class=\"zj-row__no\" data-v-069e236d>顺序</span><span class=\"zj-row__name\" data-v-069e236d>章节名称</span><span class=\"zj-row__hours\" data-v-069e236d>学时</span><span class=\"zj-cell\" data-v-069e236d>必修选修</span><span class=\"zj-cell\" data-v-069e236d>课件类型</span><span class=\"zj-cell zj-cell--num\" data-v-069e236d>时长</span><span class=\"zj-cell\" data-v-069e236d>课件文件</span><span class=\"zj-cell\" data-v-069e236d>状态</span><span class=\"zj-cell\" data-v-069e236d>操作</span></div>", 1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(chapters.value, (row, idx) => {
                        return (openBlock(), createElementBlock("div", {
                          key: row.id,
                          class: normalizeClass(["zj-row", [
                isMiss(row) ? 'is-miss' : '',
                isStop(row) ? 'is-stop' : '',
                dragIndex.value === idx ? 'is-drag' : '',
                overIndex.value === idx && dropAfter.value === false ? 'is-over-up' : '',
                overIndex.value === idx && dropAfter.value === true ? 'is-over-down' : '',
                savedId.value === row.id ? 'is-saved' : ''
              ]]),
                          draggable: "true",
                          onDragstart: $event => (onDragStart(idx, $event)),
                          onDragover: withModifiers($event => (onDragOver(idx, $event)), ["prevent"]),
                          onDrop: withModifiers($event => (onDrop(idx)), ["prevent"]),
                          onDragend: onDragEnd
                        }, [
                          createElementVNode("span", {
                            class: normalizeClass(["zj-handle", { 'is-off': isStop(row) }]),
                            title: "按住拖动调整学习顺序"
                          }, "⠿", 2),
                          createElementVNode("span", _hoisted_31, toDisplayString(num(row.sortNo)), 1),
                          createElementVNode("span", {
                            class: "zj-row__name",
                            title: row.chapterName
                          }, toDisplayString(row.chapterName), 9, _hoisted_32),
                          createElementVNode("span", _hoisted_33, toDisplayString(num(row.chapterHours)) + " 学时", 1),
                          createVNode(_component_el_select, {
                            modelValue: row.studyType,
                            "onUpdate:modelValue": $event => ((row.studyType) = $event),
                            class: "zj-cell",
                            size: "small",
                            disabled: isStop(row),
                            onChange: $event => (patchField(row, 'studyType'))
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_option, {
                                label: "必修",
                                value: "必修"
                              }),
                              createVNode(_component_el_option, {
                                label: "选修",
                                value: "选修"
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"]),
                          createVNode(_component_el_select, {
                            modelValue: row.coursewareType,
                            "onUpdate:modelValue": $event => ((row.coursewareType) = $event),
                            class: "zj-cell",
                            size: "small",
                            disabled: isStop(row),
                            onChange: $event => (patchField(row, 'coursewareType'))
                          }, {
                            default: withCtx(() => [
                              (openBlock(), createElementBlock(Fragment, null, renderList(CW_TYPES, (type) => {
                                return createVNode(_component_el_option, {
                                  key: type,
                                  label: type,
                                  value: type
                                }, null, 8, ["label", "value"])
                              }), 64))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"]),
                          createVNode(_component_el_input_number, {
                            modelValue: row.coursewareDuration,
                            "onUpdate:modelValue": $event => ((row.coursewareDuration) = $event),
                            class: "zj-cell zj-cell--num",
                            size: "small",
                            min: 0,
                            max: 600,
                            controls: false,
                            disabled: isStop(row),
                            onChange: $event => (patchField(row, 'coursewareDuration'))
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"]),
                          createElementVNode("button", {
                            class: normalizeClass(["zj-cell zj-file", num(row.hasFile) ? 'is-ok' : 'is-miss']),
                            disabled: isStop(row),
                            title: num(row.hasFile) ? '课件文件已挂接' : '已发布但没有课件文件，点这里补登记',
                            onClick: $event => (openChapterEdit(row))
                          }, toDisplayString(num(row.hasFile) ? '已挂接' : '缺文件'), 11, _hoisted_34),
                          createElementVNode("span", _hoisted_35, [
                            createElementVNode("span", {
                              class: normalizeClass(["zj-tag", 'tone-' + statusTone(row.chapterStatus)])
                            }, toDisplayString(row.chapterStatus), 3)
                          ]),
                          createElementVNode("span", _hoisted_36, [
                            createVNode(_component_el_button, {
                              link: "",
                              type: "primary",
                              size: "small",
                              onClick: $event => (openChapterEdit(row))
                            }, {
                              default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                                createTextVNode("编辑", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 42, _hoisted_30))
                      }), 128))
                    ], 64))
        ])), [
          [_directive_loading, rightLoading.value]
        ]),
        createElementVNode("footer", _hoisted_37, [
          createElementVNode("div", _hoisted_38, [
            createElementVNode("span", null, [
              _cache[29] || (_cache[29] = createTextVNode("章节学时合计 ", -1)),
              createElementVNode("b", null, toDisplayString(hours(footer.chapterHours)), 1)
            ]),
            createElementVNode("span", null, [
              _cache[30] || (_cache[30] = createTextVNode("课程总学时 ", -1)),
              createElementVNode("b", null, toDisplayString(hours(footer.totalHours)), 1)
            ]),
            createElementVNode("span", {
              class: normalizeClass(["zj-diff", 'is-' + diffTone.value])
            }, toDisplayString(diffLabel.value), 3)
          ]),
          createVNode(_component_el_button, {
            size: "small",
            disabled: !current.id || diffValue.value === 0,
            onClick: _cache[6] || (_cache[6] = $event => (openCourse(current)))
          }, {
            default: withCtx(() => [...(_cache[31] || (_cache[31] = [
              createTextVNode("去改总学时", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 2)
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: chapterForm.visible,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((chapterForm.visible) = $event)),
      title: chapterForm.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[32] || (_cache[32] = createElementVNode("p", { class: "zj-dialog__tip" }, " 章节信息在平台生成表单里维护；新增保存后会挂到当前课程并排到末尾（sort_no 按 10 步长），本页不自写表单。 ", -1)),
        (chapterForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: chapterForm.path,
              mode: chapterForm.mode,
              id: chapterForm.id,
              onSuccess: onChapterSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: courseForm.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((courseForm.visible) = $event)),
      title: courseForm.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[33] || (_cache[33] = createElementVNode("p", { class: "zj-dialog__tip" }, "课程总学时与上架状态在课程生成表单里维护，保存后页脚学时差与左卡状态即时刷新。", -1)),
        (courseForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: courseForm.path,
              mode: courseForm.mode,
              id: courseForm.id,
              onSuccess: onCourseSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-069e236d"]]);

export { Page, Page as default };
