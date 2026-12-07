const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, createBlock, createCommentVNode, Fragment, renderList, withKeys, normalizeClass, withModifiers, withDirectives, vShow, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "px-desk",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "px-head" };
const _hoisted_3 = { class: "px-head__kpis" };
const _hoisted_4 = { class: "px-kpi px-kpi--todo" };
const _hoisted_5 = { class: "px-kpi__value" };
const _hoisted_6 = { class: "px-kpi px-kpi--issue" };
const _hoisted_7 = { class: "px-kpi__value" };
const _hoisted_8 = { class: "px-kpi px-kpi--overdue" };
const _hoisted_9 = { class: "px-kpi__value" };
const _hoisted_10 = { class: "px-kpi px-kpi--gap" };
const _hoisted_11 = { class: "px-kpi__value" };
const _hoisted_12 = { class: "px-kpi__foot" };
const _hoisted_13 = { class: "px-head__ops" };
const _hoisted_14 = { class: "px-head__time" };
const _hoisted_15 = { class: "px-alert__text" };
const _hoisted_16 = { class: "px-body" };
const _hoisted_17 = { class: "px-col px-col--queue" };
const _hoisted_18 = { class: "px-col__head" };
const _hoisted_19 = { class: "px-search" };
const _hoisted_20 = { class: "px-search__count" };
const _hoisted_21 = {
  key: 0,
  class: "px-skeleton"
};
const _hoisted_22 = {
  key: 0,
  class: "px-state px-state--error"
};
const _hoisted_23 = {
  key: 1,
  class: "px-state"
};
const _hoisted_24 = { class: "px-state__sub" };
const _hoisted_25 = { class: "px-state__ops" };
const _hoisted_26 = ["aria-selected", "data-index", "onClick"];
const _hoisted_27 = { class: "px-card__top" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "px-card__meta" };
const _hoisted_30 = { class: "px-card__code" };
const _hoisted_31 = { class: "px-card__foot" };
const _hoisted_32 = {
  key: 0,
  class: "px-badge"
};
const _hoisted_33 = {
  key: 1,
  class: "px-badge px-badge--gap"
};
const _hoisted_34 = {
  key: 2,
  class: "px-card__hint"
};
const _hoisted_35 = ["onClick"];
const _hoisted_36 = { class: "px-col__foot" };
const _hoisted_37 = { class: "px-col px-col--detail" };
const _hoisted_38 = {
  key: 0,
  class: "px-col__body px-detail"
};
const _hoisted_39 = { class: "px-skeleton px-skeleton--detail" };
const _hoisted_40 = {
  key: 1,
  class: "px-col__body px-state px-state--error"
};
const _hoisted_41 = {
  key: 2,
  class: "px-col__body px-state"
};
const _hoisted_42 = {
  key: 3,
  class: "px-col__body px-detail"
};
const _hoisted_43 = { class: "px-detail__head" };
const _hoisted_44 = { class: "px-detail__title-wrap" };
const _hoisted_45 = ["title"];
const _hoisted_46 = ["title"];
const _hoisted_47 = { class: "px-block" };
const _hoisted_48 = { class: "px-block__head" };
const _hoisted_49 = { class: "px-metrics" };
const _hoisted_50 = { class: "px-metric" };
const _hoisted_51 = { class: "px-metric" };
const _hoisted_52 = { class: "px-courses" };
const _hoisted_53 = {
  key: 1,
  class: "px-state px-state--inline"
};
const _hoisted_54 = { class: "px-block" };
const _hoisted_55 = { class: "px-metrics" };
const _hoisted_56 = { class: "px-metric" };
const _hoisted_57 = { class: "px-metric" };
const _hoisted_58 = { class: "px-metric" };
const _hoisted_59 = { class: "px-objbar" };
const _hoisted_60 = { class: "px-objbar__item" };
const _hoisted_61 = { class: "px-objbar__item" };
const _hoisted_62 = { class: "px-objbar__item" };
const _hoisted_63 = { class: "px-verdict__title" };
const _hoisted_64 = { class: "px-verdict__text" };
const _hoisted_65 = { class: "px-col px-col--action" };
const _hoisted_66 = { class: "px-col__head px-col__head--plain" };
const _hoisted_67 = { class: "px-col__hint" };
const _hoisted_68 = { class: "px-col__body px-action" };
const _hoisted_69 = {
  key: 0,
  class: "px-state"
};
const _hoisted_70 = { class: "px-status" };
const _hoisted_71 = { class: "px-status__row" };
const _hoisted_72 = { class: "px-status__row" };
const _hoisted_73 = { class: "px-status__row" };
const _hoisted_74 = { class: "px-status__value" };
const _hoisted_75 = { class: "px-status__row" };
const _hoisted_76 = { class: "px-status__value" };
const _hoisted_77 = { class: "px-actions" };
const _hoisted_78 = {
  key: 3,
  class: "px-actions__reason"
};
const _hoisted_79 = {
  key: 4,
  class: "px-actions__reason"
};
const _hoisted_80 = { class: "px-timeline" };
const _hoisted_81 = {
  key: 0,
  class: "px-skeleton px-skeleton--timeline"
};
const _hoisted_82 = {
  key: 1,
  class: "px-state px-state--inline px-state--error"
};
const _hoisted_83 = {
  key: 2,
  class: "px-timeline__list"
};
const _hoisted_84 = { class: "px-node__body" };
const _hoisted_85 = { class: "px-node__name" };
const _hoisted_86 = { class: "px-node__time" };
const TABLE = 'lc_peixunjihua_aqsctrain';
const PAGE_SIZE = 10;
const groupsCode = 'lc_pxgl_desk_groups';
const queueCode = 'lc_pxgl_desk_queue';
const detailCode = 'lc_pxgl_desk_detail';
const coursesCode = 'lc_pxgl_desk_courses';
const timelineCode = 'lc_pxgl_desk_timeline';
const submitCode = 'lc_pxgl_desk_act_submit';
const resubmitCode = 'lc_pxgl_desk_act_resubmit';
const issueCode = 'lc_pxgl_desk_act_issue';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const GROUPS = [
  { key: 'draft', label: '草稿', countKey: 'grp_draft' },
  { key: 'audit', label: '待审批', countKey: 'grp_audit' },
  { key: 'issue', label: '待下达', countKey: 'grp_issue' },
  { key: 'overdue', label: '超期未关闭', countKey: 'grp_overdue' }
];

const STATUS_TONE = { 草稿: 'draft', 待审批: 'pending', 已下达: 'issued', 已关闭: 'closed' };
const AUDIT_TEXT = { 0: '待提交', 1: '审核中', 2: '已通过', 3: '已驳回' };
const AUDIT_TONE = { 0: 'draft', 1: 'pending', 2: 'done', 3: 'danger' };

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const loading = ref(false);
const errMsg = ref('');
const updatedAt = ref('');

const groups = reactive({
  plan_total: 0,
  grp_draft: 0,
  grp_audit: 0,
  grp_issue: 0,
  grp_overdue: 0,
  todo_total: 0,
  issued: 0,
  closed: 0,
  gap_course: 0,
  gap_object: 0
});

const activeGroup = ref('audit');
const keyword = ref('');
const page = ref(1);
const cards = ref([]);
const queueTotal = ref(0);
const queueLoading = ref(false);
const queueError = ref('');
const selectedId = ref('');
const listRef = ref(null);

const detail = ref(null);
const detailLoading = ref(false);
const detailError = ref('');
const courseRows = ref([]);
const showCourses = ref(false);

const timeline = ref([]);
const timelineLoading = ref(false);
const timelineError = ref('');
const acting = ref('');

const form = reactive({ visible: false, mode: 'view', id: null, title: '计划信息', path: '' });

const detailSeq = ref(0);
const timelineSeq = ref(0);

const gapTotal = computed(() => num(groups.gap_course) + num(groups.gap_object));

const verdict = computed(() => {
  const d = detail.value;
  if (!d) return { tone: 'idle', title: '未选计划', text: '选中左栏计划后给出齐备性结论' }
  const missing = [];
  if (num(d.course_valid) === 0) missing.push('有效课程');
  if (num(d.obj_count) === 0) missing.push('参训对象');
  if (missing.length) {
    return { tone: 'danger', title: '齐备性不足，不能送审', text: `缺 ${missing.join('、')}；补齐后「提交审批」才可用` }
  }
  if (String(d.audit_status) === '2') {
    return { tone: 'success', title: '课程与对象齐备，审批已通过', text: '可点右侧「下达」写下达时间并推进到已下达' }
  }
  if (d.plan_status === '已下达') {
    return { tone: 'success', title: '课程与对象齐备，计划已下达', text: '下达时间已记录，可在时间轴回看流转过程' }
  }
  if (d.plan_status === '已关闭') {
    return { tone: 'idle', title: '计划已关闭', text: '本页只读回看，不再提供送审与下达' }
  }
  return { tone: 'success', title: '课程与对象齐备，可以送审', text: `有效课程 ${num(d.course_valid)} 门、对象 ${num(d.obj_count)} 行，点右侧「提交审批」进入待审批` }
});

const canSubmit = computed(() => {
  const d = detail.value;
  if (!d || acting.value) return false
  return d.plan_status === '草稿' && num(d.course_valid) > 0 && num(d.obj_count) > 0
});

const canResubmit = computed(() => {
  const d = detail.value;
  if (!d || acting.value) return false
  return d.plan_status === '待审批' && String(d.audit_status) === '3'
});

const canIssue = computed(() => {
  const d = detail.value;
  if (!d || acting.value) return false
  return d.plan_status === '待审批' && String(d.audit_status) === '2'
});

const blockReason = computed(() => {
  const d = detail.value;
  if (!d) return ''
  if (d.plan_status === '已下达' || d.plan_status === '已关闭') return ''
  if (d.plan_status === '待审批' && String(d.audit_status) === '2') return ''
  if (d.plan_status === '待审批' && String(d.audit_status) === '3') return ''
  if (d.plan_status === '待审批') return '审批中：等厂区安全负责人在待办里审批通过后才能下达'
  if (num(d.course_valid) === 0) return '缺有效课程：先到生成表单「计划课程」页签挂课'
  if (num(d.obj_count) === 0) return '缺参训对象：先到「参训对象圈定工作台」圈定对象'
  return ''
});

const emptyQueueTitle = computed(() => {
  const hit = GROUPS.find((g) => g.key === activeGroup.value);
  const label = hit ? hit.label : '本组';
  if (keyword.value) return `没有匹配「${keyword.value}」的计划`
  if (activeGroup.value === 'issue') return '暂无审批通过待下达的计划'
  return `${label}组暂无计划`
});

const emptyQueueHint = computed(() => {
  if (keyword.value) return '换一个计划名称或编号片段，或清空搜索看本组全部'
  if (activeGroup.value === 'issue') return '计划需先审批通过（审批状态=已通过）才会进入本组'
  if (activeGroup.value === 'overdue') return '没有「结束日期已过且未关闭」的计划，说明督办压力小'
  return '切到其它组看看，或点「刷新」取最新待办'
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function dateOnly(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 10)
}

function fmtTime(value) {
  if (!value) return ''
  return String(value).replace('T', ' ').slice(0, 16)
}

function statusTone(status) {
  return STATUS_TONE[status] || 'draft'
}

function auditText(value) {
  return AUDIT_TEXT[String(value)] || '待提交'
}

function auditTone(value) {
  return AUDIT_TONE[String(value)] || 'draft'
}

function pickRows(res) {
  if (Array.isArray(res)) return res
  const data = res && res.data !== undefined ? res.data : res;
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function callService(code, body) {
  return request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function nowLabel() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `更新于 ${p(d.getHours())}:${p(d.getMinutes())}`
}

function loadGroups() {
  return callService(groupsCode, {}).then((data) => {
    const one = pickRows(data)[0] || {};
    Object.keys(groups).forEach((key) => {
      groups[key] = num(one[key]);
    });
  })
}

function loadQueue(keepSelection) {
  queueLoading.value = true;
  queueError.value = '';
  const body = {
    grp: activeGroup.value,
    keyword: keyword.value.trim(),
    page: page.value,
    perPage: PAGE_SIZE
  };
  return callService(queueCode, body)
    .then((data) => {
      cards.value = pickRows(data);
      queueTotal.value = num(data && data.total !== undefined ? data.total : cards.value.length);
      const stillThere = keepSelection && cards.value.some((c) => String(c.id) === String(selectedId.value));
      if (stillThere) {
        return loadDetail(selectedId.value)
      }
      if (cards.value.length) {
        return selectPlan(cards.value[0])
      }
      selectedId.value = '';
      detail.value = null;
      courseRows.value = [];
      timeline.value = [];
      return null
    })
    .catch((err) => {
      queueError.value = (err && err.message) || '接口异常';
      cards.value = [];
      queueTotal.value = 0;
    })
    .finally(() => {
      queueLoading.value = false;
    })
}

function loadDetail(planId) {
  if (!planId) return Promise.resolve()
  const seq = ++detailSeq.value;
  detailLoading.value = true;
  detailError.value = '';
  return Promise.all([
    callService(detailCode, { planId }),
    callService(coursesCode, { planId })
  ])
    .then(([detailData, courseData]) => {
      if (seq !== detailSeq.value) return
      const rows = pickRows(detailData);
      detail.value = rows.find((r) => String(r.id) === String(planId)) || rows[0] || null;
      courseRows.value = pickRows(courseData).filter((r) => String(r.plan_id) === String(planId));
    })
    .catch((err) => {
      if (seq !== detailSeq.value) return
      detailError.value = (err && err.message) || '接口异常';
      detail.value = null;
      courseRows.value = [];
    })
    .finally(() => {
      if (seq === detailSeq.value) detailLoading.value = false;
    })
}

function loadTimeline(planId) {
  if (!planId) return Promise.resolve()
  const seq = ++timelineSeq.value;
  timelineLoading.value = true;
  timelineError.value = '';
  return callService(timelineCode, { planId })
    .then((data) => {
      if (seq !== timelineSeq.value) return
      timeline.value = pickRows(data).filter((r) => String(r.plan_id) === String(planId));
    })
    .catch((err) => {
      if (seq !== timelineSeq.value) return
      timelineError.value = (err && err.message) || '接口异常';
      timeline.value = [];
    })
    .finally(() => {
      if (seq === timelineSeq.value) timelineLoading.value = false;
    })
}

function selectPlan(card) {
  if (!card) return
  if (String(card.id) === String(selectedId.value) && detail.value) return
  selectedId.value = card.id;
  showCourses.value = false;
  detail.value = null;
  courseRows.value = [];
  timeline.value = [];
  loadDetail(card.id);
  loadTimeline(card.id);
  nextTick(() => {
    const hit = listRef.value && listRef.value.querySelector('.px-card.is-active');
    if (hit && hit.scrollIntoView) hit.scrollIntoView({ block: 'nearest' });
  });
}

function onListKeydown(event) {
  if (!cards.value.length) return
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
  event.preventDefault();
  const index = cards.value.findIndex((c) => String(c.id) === String(selectedId.value));
  const next = event.key === 'ArrowDown'
    ? Math.min(cards.value.length - 1, index + 1)
    : Math.max(0, index - 1);
  selectPlan(cards.value[next]);
}

function switchGroup(key) {
  if (activeGroup.value === key) return
  activeGroup.value = key;
  page.value = 1;
  loadQueue(false);
}

function onGroupChange() {
  page.value = 1;
  loadQueue(false);
}

function reloadQueue() {
  page.value = 1;
  loadQueue(true);
}

function onPageChange() {
  loadQueue(false);
}

function loadAll() {
  loading.value = true;
  errMsg.value = '';
  Promise.all([loadGroups(), loadQueue(true)])
    .then(() => {
      updatedAt.value = nowLabel();
    })
    .catch((err) => {
      errMsg.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      loading.value = false;
    });
}

function afterWrite(message) {
  return Promise.all([loadGroups(), loadQueue(true), loadTimeline(selectedId.value)])
    .then(() => {
      updatedAt.value = nowLabel();
      ElMessage.success(message);
    })
    .catch((err) => {
      ElMessage.warning(`已提交，但刷新失败：${(err && err.message) || '接口异常'}`);
    })
}

function confirmAction(title, text) {
  return ElMessageBox.confirm(text, title, {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '再想想'
  }).then(() => true).catch(() => false)
}

function doSubmit() {
  const d = detail.value;
  if (!d || !canSubmit.value) {
    ElMessage.warning(blockReason.value || '当前计划不满足提交条件');
    return
  }
  confirmAction('提交审批', `提交「${d.plan_name}」审批？提交后进入待审批，需厂区安全负责人审批通过才能下达。`).then((ok) => {
    if (!ok) return
    acting.value = 'submit';
    callService(submitCode, { planId: d.id })
      .then((data) => {
        const affected = num(data);
        if (!affected) {
          ElMessage.warning('计划状态已变化（可能已被他人提交），已重新取数');
          return loadAll()
        }
        return afterWrite('已提交审批，进入待审批')
      })
      .catch((err) => ElMessage.error(`提交失败：${(err && err.message) || '接口异常'}`))
      .finally(() => {
        acting.value = '';
      });
  });
}

function doResubmit() {
  const d = detail.value;
  if (!d || !canResubmit.value) return
  confirmAction('驳回后重提', `把「${d.plan_name}」重回审核中？计划状态仍为待审批，审批节点会重新计时。`).then((ok) => {
    if (!ok) return
    acting.value = 'resubmit';
    callService(resubmitCode, { planId: d.id })
      .then((data) => {
        if (!num(data)) {
          ElMessage.warning('该计划已不在驳回态，已重新取数');
          return loadAll()
        }
        return afterWrite('已重提，审批状态回到审核中')
      })
      .catch((err) => ElMessage.error(`重提失败：${(err && err.message) || '接口异常'}`))
      .finally(() => {
        acting.value = '';
      });
  });
}

function doIssue() {
  const d = detail.value;
  if (!d || !canIssue.value) return
  confirmAction('下达计划', `下达「${d.plan_name}」？下达后写入下达时间、计划状态变为已下达，卡片移出「待下达」组。`).then((ok) => {
    if (!ok) return
    acting.value = 'issue';
    callService(issueCode, { planId: d.id })
      .then((data) => {
        if (!num(data)) {
          ElMessage.warning('该计划未处于「审批通过待下达」，已重新取数');
          return loadAll()
        }
        return afterWrite('已下达，下达时间已写入')
      })
      .catch((err) => ElMessage.error(`下达失败：${(err && err.message) || '接口异常'}`))
      .finally(() => {
        acting.value = '';
      });
  });
}

function openForm(mode, row) {
  const target = row || detail.value;
  form.mode = mode;
  form.id = target && target.id;
  form.title = mode === 'edit' ? '继续编制计划' : '查看计划';
  form.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  form.visible = true;
}

function onFormSaved() {
  form.visible = false;
  loadAll();
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_collapse_transition = resolveComponent("el-collapse-transition");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[17] || (_cache[17] = createElementVNode("div", { class: "px-head__main" }, [
        createElementVNode("h1", { class: "px-head__title" }, "培训管理工作台"),
        createElementVNode("p", { class: "px-head__sub" }, "左栏按四组收计划，中栏核对课程与参训对象齐备性，右栏送审、下达并回看流转")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "px-kpi__label" }, "待办合计", -1)),
          createElementVNode("b", _hoisted_5, toDisplayString(num(groups.todo_total)), 1),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "px-kpi__foot" }, "草稿 + 待审批 + 已下达", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "px-kpi__label" }, "待下达", -1)),
          createElementVNode("b", _hoisted_7, toDisplayString(num(groups.grp_issue)), 1),
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "px-kpi__foot" }, "审批通过待下达", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "px-kpi__label" }, "超期未关闭", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(num(groups.grp_overdue)), 1),
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "px-kpi__foot" }, "结束日期已过且未关闭", -1))
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "px-kpi__label" }, "齐备性缺口", -1)),
          createElementVNode("b", _hoisted_11, toDisplayString(gapTotal.value), 1),
          createElementVNode("span", _hoisted_12, "缺课程 " + toDisplayString(num(groups.gap_course)) + " · 缺对象 " + toDisplayString(num(groups.gap_object)), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("span", _hoisted_14, toDisplayString(updatedAt.value), 1),
        createVNode(_component_el_button, {
          class: "px-refresh",
          size: "small",
          loading: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (errMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "px-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_15, "数据加载失败：" + toDisplayString(errMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_16, [
      createElementVNode("section", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          createVNode(_component_el_tabs, {
            modelValue: activeGroup.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeGroup).value = $event)),
            class: "px-tabs",
            onTabChange: onGroupChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(GROUPS, (tab) => {
                return createVNode(_component_el_tab_pane, {
                  key: tab.key,
                  name: tab.key,
                  label: `${tab.label} ${num(groups[tab.countKey])}`
                }, null, 8, ["name", "label"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_19, [
            createVNode(_component_el_input, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
              size: "small",
              placeholder: "搜计划名称 / 编号",
              clearable: "",
              onKeyup: withKeys(reloadQueue, ["enter"]),
              onClear: reloadQueue
            }, null, 8, ["modelValue"]),
            createElementVNode("span", _hoisted_20, "本页 " + toDisplayString(cards.value.length) + " 条", 1)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "listRef",
          ref: listRef,
          class: "px-col__body px-list",
          tabindex: "0",
          onKeydown: onListKeydown
        }, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: 'sk' + n,
                    class: "px-skeleton__row"
                  })
                }), 64))
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (queueError.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_22, [
                      _cache[20] || (_cache[20] = createElementVNode("i", { class: "px-state__icon" }, "!", -1)),
                      createElementVNode("p", null, "队列加载失败：" + toDisplayString(queueError.value), 1),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: reloadQueue
                      }, {
                        default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!cards.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_23, [
                        _cache[23] || (_cache[23] = createElementVNode("i", { class: "px-state__icon" }, "∅", -1)),
                        createElementVNode("p", null, toDisplayString(emptyQueueTitle.value), 1),
                        createElementVNode("span", _hoisted_24, toDisplayString(emptyQueueHint.value), 1),
                        createElementVNode("div", _hoisted_25, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: reloadQueue
                          }, {
                            default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                              createTextVNode("刷新", -1)
                            ]))]),
                            _: 1
                          }),
                          (activeGroup.value !== 'audit')
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                size: "small",
                                type: "primary",
                                plain: "",
                                onClick: _cache[2] || (_cache[2] = $event => (switchGroup('audit')))
                              }, {
                                default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                                  createTextVNode("切到待审批", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ])
                      ]))
                    : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (card, index) => {
                  return (openBlock(), createElementBlock("article", {
                    key: card.id,
                    class: normalizeClass(["px-card", { 'is-active': String(card.id) === String(selectedId.value), 'is-overdue': num(card.overdue_days) > 0 }]),
                    role: "button",
                    "aria-selected": String(card.id) === String(selectedId.value),
                    "data-index": index,
                    onClick: $event => (selectPlan(card))
                  }, [
                    createElementVNode("div", _hoisted_27, [
                      createElementVNode("span", {
                        class: "px-card__name",
                        title: card.plan_name
                      }, toDisplayString(card.plan_name), 9, _hoisted_28),
                      createElementVNode("span", {
                        class: normalizeClass(["px-tag", 'px-tag--' + statusTone(card.plan_status)])
                      }, toDisplayString(card.plan_status), 3)
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("span", _hoisted_30, toDisplayString(card.plan_code), 1),
                      createElementVNode("span", null, toDisplayString(card.train_type_name || '未分类'), 1),
                      createElementVNode("span", null, toDisplayString(dateOnly(card.start_date)) + " 起", 1),
                      createElementVNode("span", null, toDisplayString(num(card.require_hours)) + " 学时", 1)
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      (num(card.overdue_days) > 0)
                        ? (openBlock(), createElementBlock("span", _hoisted_32, "超期 " + toDisplayString(num(card.overdue_days)) + " 天", 1))
                        : createCommentVNode("", true),
                      (num(card.course_valid) === 0)
                        ? (openBlock(), createElementBlock("span", _hoisted_33, "缺课程"))
                        : (openBlock(), createElementBlock("span", _hoisted_34, "课程 " + toDisplayString(num(card.course_valid)) + " 门 · 对象 " + toDisplayString(num(card.obj_count)) + " 行", 1)),
                      (card.plan_status === '草稿')
                        ? (openBlock(), createElementBlock("button", {
                            key: 3,
                            class: "px-link",
                            type: "button",
                            onClick: withModifiers($event => (openForm('edit', card)), ["stop"])
                          }, "继续编制", 8, _hoisted_35))
                        : createCommentVNode("", true)
                    ])
                  ], 10, _hoisted_26))
                }), 128))
              ], 64))
        ], 544),
        createElementVNode("div", _hoisted_36, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            "page-size": PAGE_SIZE,
            total: queueTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_37, [
        (detailLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              createElementVNode("div", _hoisted_39, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: 'dk' + n,
                    class: "px-skeleton__row"
                  })
                }), 64))
              ])
            ]))
          : (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                _cache[25] || (_cache[25] = createElementVNode("i", { class: "px-state__icon" }, "!", -1)),
                createElementVNode("p", null, "计划详情加载失败：" + toDisplayString(detailError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: _cache[4] || (_cache[4] = $event => (loadDetail(selectedId.value)))
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!detail.value)
              ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[26] || (_cache[26] = [
                  createElementVNode("i", { class: "px-state__icon" }, "←", -1),
                  createElementVNode("p", null, "从左侧选择一条计划", -1),
                  createElementVNode("span", { class: "px-state__sub" }, "选中后这里显示计划要点、课程与参训对象齐备性", -1)
                ]))]))
              : (openBlock(), createElementBlock("div", _hoisted_42, [
                  createElementVNode("div", _hoisted_43, [
                    createElementVNode("div", _hoisted_44, [
                      createElementVNode("h2", {
                        class: "px-detail__title",
                        title: detail.value.plan_name
                      }, toDisplayString(detail.value.plan_name), 9, _hoisted_45),
                      createElementVNode("span", {
                        class: normalizeClass(["px-tag", 'px-tag--' + statusTone(detail.value.plan_status)])
                      }, toDisplayString(detail.value.plan_status), 3),
                      createElementVNode("span", {
                        class: normalizeClass(["px-tag px-tag--audit", 'px-tag--' + auditTone(detail.value.audit_status)])
                      }, toDisplayString(auditText(detail.value.audit_status)), 3)
                    ]),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[5] || (_cache[5] = $event => (openForm('view', detail.value)))
                    }, {
                      default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                        createTextVNode("查看计划", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  createVNode(_component_el_descriptions, {
                    class: "px-desc",
                    column: 3,
                    size: "small",
                    border: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "计划编号" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.plan_code || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "培训类型" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.train_type_name || '未分类'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "培训依据" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.train_basis_name || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "所属厂区" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.plan_plant_name || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "参训范围" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.scope_desc || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "责任人" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.owner_name || '未指派'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "起止日期" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(dateOnly(detail.value.start_date)) + " ~ " + toDisplayString(dateOnly(detail.value.end_date)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "要求学时" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(num(detail.value.require_hours)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "计划完成" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(dateOnly(detail.value.plan_finish_date) || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, {
                        label: "下达时间",
                        span: 2
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(fmtTime(detail.value.issue_time) || '未下达'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "计划附件" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.attachment ? '已上传' : '未上传'), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  (detail.value.plan_remark)
                    ? (openBlock(), createElementBlock("p", {
                        key: 0,
                        class: "px-detail__remark",
                        title: detail.value.plan_remark
                      }, toDisplayString(detail.value.plan_remark), 9, _hoisted_46))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_47, [
                    createElementVNode("div", _hoisted_48, [
                      _cache[28] || (_cache[28] = createElementVNode("span", { class: "px-block__title" }, "课程齐备性", -1)),
                      createElementVNode("button", {
                        class: "px-link",
                        type: "button",
                        onClick: _cache[6] || (_cache[6] = $event => (showCourses.value = !showCourses.value))
                      }, toDisplayString(showCourses.value ? '收起课程明细' : '展开课程明细'), 1)
                    ]),
                    createElementVNode("div", _hoisted_49, [
                      createElementVNode("div", {
                        class: normalizeClass(["px-metric", { 'is-danger': num(detail.value.course_valid) === 0 }])
                      }, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.course_valid)), 1),
                        _cache[29] || (_cache[29] = createElementVNode("span", null, "有效课程", -1))
                      ], 2),
                      createElementVNode("div", _hoisted_50, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.course_must)), 1),
                        _cache[30] || (_cache[30] = createElementVNode("span", null, "必修门数", -1))
                      ]),
                      createElementVNode("div", _hoisted_51, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.course_hours)), 1),
                        _cache[31] || (_cache[31] = createElementVNode("span", null, "学时合计", -1))
                      ]),
                      createElementVNode("div", {
                        class: normalizeClass(["px-metric", { 'is-muted': num(detail.value.course_removed) === 0 }])
                      }, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.course_removed)), 1),
                        _cache[32] || (_cache[32] = createElementVNode("span", null, "已移除", -1))
                      ], 2)
                    ]),
                    createVNode(_component_el_collapse_transition, null, {
                      default: withCtx(() => [
                        withDirectives(createElementVNode("div", _hoisted_52, [
                          (courseRows.value.length)
                            ? (openBlock(), createBlock(_component_el_table, {
                                key: 0,
                                data: courseRows.value,
                                size: "small",
                                border: "",
                                "empty-text": "该计划还没有有效课程，先在生成表单的「计划课程」页签挂课"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_table_column, {
                                    prop: "course_order",
                                    label: "顺序",
                                    width: "60",
                                    align: "center"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "course_name",
                                    label: "课程",
                                    "min-width": "200",
                                    "show-overflow-tooltip": ""
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "study_type",
                                    label: "必修选修",
                                    width: "88",
                                    align: "center"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "require_hours",
                                    label: "要求学时",
                                    width: "88",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "link_time",
                                    label: "挂接时间",
                                    width: "128"
                                  }, {
                                    default: withCtx((scope) => [
                                      createTextVNode(toDisplayString(fmtTime(scope.row.link_time) || '—'), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["data"]))
                            : (openBlock(), createElementBlock("div", _hoisted_53, [...(_cache[33] || (_cache[33] = [
                                createElementVNode("p", null, "该计划还没有有效课程", -1),
                                createElementVNode("span", { class: "px-state__sub" }, "「提交审批」会被置灰，先在生成表单的「计划课程」页签挂课", -1)
                              ]))]))
                        ], 512), [
                          [vShow, showCourses.value]
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  createElementVNode("div", _hoisted_54, [
                    _cache[41] || (_cache[41] = createElementVNode("div", { class: "px-block__head" }, [
                      createElementVNode("span", { class: "px-block__title" }, "参训对象齐备性"),
                      createElementVNode("span", { class: "px-block__hint" }, "对象维护在「参训对象圈定工作台」，本页只读核对")
                    ], -1)),
                    createElementVNode("div", _hoisted_55, [
                      createElementVNode("div", {
                        class: normalizeClass(["px-metric", { 'is-danger': num(detail.value.obj_count) === 0 }])
                      }, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_count)), 1),
                        _cache[34] || (_cache[34] = createElementVNode("span", null, "对象行数", -1))
                      ], 2),
                      createElementVNode("div", _hoisted_56, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_batch)), 1),
                        _cache[35] || (_cache[35] = createElementVNode("span", null, "批次", -1))
                      ]),
                      createElementVNode("div", _hoisted_57, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_plant)), 1),
                        _cache[36] || (_cache[36] = createElementVNode("span", null, "覆盖厂区", -1))
                      ]),
                      createElementVNode("div", _hoisted_58, [
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_person)), 1),
                        _cache[37] || (_cache[37] = createElementVNode("span", null, "应参训人数", -1))
                      ])
                    ]),
                    createElementVNode("div", _hoisted_59, [
                      createElementVNode("span", _hoisted_60, [
                        _cache[38] || (_cache[38] = createTextVNode("待参训 ", -1)),
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_pending)), 1)
                      ]),
                      createElementVNode("span", _hoisted_61, [
                        _cache[39] || (_cache[39] = createTextVNode("已纳入 ", -1)),
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_included)), 1)
                      ]),
                      createElementVNode("span", _hoisted_62, [
                        _cache[40] || (_cache[40] = createTextVNode("已移出 ", -1)),
                        createElementVNode("b", null, toDisplayString(num(detail.value.obj_removed)), 1)
                      ])
                    ])
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["px-verdict", 'px-verdict--' + verdict.value.tone])
                  }, [
                    createElementVNode("b", _hoisted_63, toDisplayString(verdict.value.title), 1),
                    createElementVNode("span", _hoisted_64, toDisplayString(verdict.value.text), 1)
                  ], 2)
                ]))
      ]),
      createElementVNode("section", _hoisted_65, [
        createElementVNode("div", _hoisted_66, [
          _cache[42] || (_cache[42] = createElementVNode("span", { class: "px-col__title" }, "动作与流转", -1)),
          createElementVNode("span", _hoisted_67, toDisplayString(detail.value ? detail.value.plan_code : '未选计划'), 1)
        ]),
        createElementVNode("div", _hoisted_68, [
          (!detail.value)
            ? (openBlock(), createElementBlock("div", _hoisted_69, [...(_cache[43] || (_cache[43] = [
                createElementVNode("i", { class: "px-state__icon" }, "·", -1),
                createElementVNode("p", null, "未选计划", -1),
                createElementVNode("span", { class: "px-state__sub" }, "选中左栏计划后可送审、下达并查看流转", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_70, [
                  createElementVNode("div", _hoisted_71, [
                    _cache[44] || (_cache[44] = createElementVNode("span", { class: "px-status__label" }, "审批状态", -1)),
                    createElementVNode("span", {
                      class: normalizeClass(["px-tag", 'px-tag--' + auditTone(detail.value.audit_status)])
                    }, toDisplayString(auditText(detail.value.audit_status)), 3)
                  ]),
                  createElementVNode("div", _hoisted_72, [
                    _cache[45] || (_cache[45] = createElementVNode("span", { class: "px-status__label" }, "计划状态", -1)),
                    createElementVNode("span", {
                      class: normalizeClass(["px-tag", 'px-tag--' + statusTone(detail.value.plan_status)])
                    }, toDisplayString(detail.value.plan_status), 3)
                  ]),
                  createElementVNode("div", _hoisted_73, [
                    _cache[46] || (_cache[46] = createElementVNode("span", { class: "px-status__label" }, "下达时间", -1)),
                    createElementVNode("span", _hoisted_74, toDisplayString(fmtTime(detail.value.issue_time) || '未下达'), 1)
                  ]),
                  createElementVNode("div", _hoisted_75, [
                    _cache[47] || (_cache[47] = createElementVNode("span", { class: "px-status__label" }, "最近动作", -1)),
                    createElementVNode("span", _hoisted_76, toDisplayString(fmtTime(detail.value.update_time) || '无记录'), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_77, [
                  (detail.value.plan_status === '草稿')
                    ? (openBlock(), createBlock(_component_el_button, {
                        key: 0,
                        class: "px-btn px-btn--primary",
                        type: "primary",
                        loading: acting.value === 'submit',
                        disabled: !canSubmit.value,
                        onClick: doSubmit
                      }, {
                        default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                          createTextVNode("提交审批", -1)
                        ]))]),
                        _: 1
                      }, 8, ["loading", "disabled"]))
                    : createCommentVNode("", true),
                  (String(detail.value.audit_status) === '3')
                    ? (openBlock(), createBlock(_component_el_button, {
                        key: 1,
                        class: "px-btn",
                        type: "warning",
                        loading: acting.value === 'resubmit',
                        disabled: !canResubmit.value,
                        onClick: doResubmit
                      }, {
                        default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                          createTextVNode("驳回后重提", -1)
                        ]))]),
                        _: 1
                      }, 8, ["loading", "disabled"]))
                    : createCommentVNode("", true),
                  (detail.value.plan_status === '待审批')
                    ? (openBlock(), createBlock(_component_el_button, {
                        key: 2,
                        class: "px-btn",
                        type: "success",
                        loading: acting.value === 'issue',
                        disabled: !canIssue.value,
                        onClick: doIssue
                      }, {
                        default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                          createTextVNode("下达", -1)
                        ]))]),
                        _: 1
                      }, 8, ["loading", "disabled"]))
                    : createCommentVNode("", true),
                  (blockReason.value)
                    ? (openBlock(), createElementBlock("span", _hoisted_78, toDisplayString(blockReason.value), 1))
                    : (detail.value.plan_status === '已下达' || detail.value.plan_status === '已关闭')
                      ? (openBlock(), createElementBlock("span", _hoisted_79, toDisplayString(detail.value.plan_status) + "计划只读，流转已结束 ", 1))
                      : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_80, [
                  _cache[54] || (_cache[54] = createElementVNode("div", { class: "px-timeline__title" }, "流转时间轴", -1)),
                  (timelineLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_81, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                          return createElementVNode("div", {
                            key: 'tl' + n,
                            class: "px-skeleton__dot"
                          })
                        }), 64))
                      ]))
                    : (timelineError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_82, [
                          _cache[52] || (_cache[52] = createElementVNode("p", null, "时间轴加载失败", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[7] || (_cache[7] = $event => (loadTimeline(selectedId.value)))
                          }, {
                            default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createElementBlock("ul", _hoisted_83, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (node) => {
                            return (openBlock(), createElementBlock("li", {
                              key: node.node_key,
                              class: normalizeClass(["px-node", 'px-node--' + node.node_state])
                            }, [
                              _cache[53] || (_cache[53] = createElementVNode("span", { class: "px-node__dot" }, null, -1)),
                              createElementVNode("div", _hoisted_84, [
                                createElementVNode("b", _hoisted_85, toDisplayString(node.node_name), 1),
                                createElementVNode("span", _hoisted_86, toDisplayString(node.node_time), 1)
                              ])
                            ], 2))
                          }), 128))
                        ]))
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[55] || (_cache[55] = createElementVNode("p", { class: "px-modal__tip" }, "计划信息在平台生成表单里维护：保存后左栏卡片与中栏齐备性自动刷新，本页不自写表单，也不直接改主记录。", -1)),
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
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0a015dc8"]]);

export { Page, Page as default };
