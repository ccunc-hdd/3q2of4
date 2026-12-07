const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, Fragment, renderList, createBlock, unref, createTextVNode, createCommentVNode, normalizeStyle, resolveDynamicComponent, withKeys, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "gk-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "gk-hero" };
const _hoisted_3 = { class: "gk-hero__main" };
const _hoisted_4 = { class: "gk-hero__title" };
const _hoisted_5 = { class: "gk-hero__chips" };
const _hoisted_6 = { class: "gk-chip" };
const _hoisted_7 = { class: "gk-chip gk-chip--ghost" };
const _hoisted_8 = { class: "gk-chip gk-chip--ghost" };
const _hoisted_9 = { class: "gk-hero__desc" };
const _hoisted_10 = { class: "gk-hero__side" };
const _hoisted_11 = { class: "gk-opt__name" };
const _hoisted_12 = { class: "gk-opt__meta" };
const _hoisted_13 = { class: "gk-hero__stamp" };
const _hoisted_14 = { class: "gk-alert__text" };
const _hoisted_15 = { class: "gk-alert__text" };
const _hoisted_16 = { class: "gk-body" };
const _hoisted_17 = { class: "gk-main" };
const _hoisted_18 = {
  key: 0,
  class: "gk-card gk-empty"
};
const _hoisted_19 = { class: "gk-card gk-progress" };
const _hoisted_20 = { class: "gk-progress__head" };
const _hoisted_21 = { class: "gk-progress__figure" };
const _hoisted_22 = { class: "gk-progress__num" };
const _hoisted_23 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--progress",
  "aria-label": "整体进度加载中"
};
const _hoisted_24 = {
  key: 1,
  class: "gk-state gk-state--error"
};
const _hoisted_25 = { class: "gk-state__sub" };
const _hoisted_26 = { class: "gk-bar" };
const _hoisted_27 = { class: "gk-stats" };
const _hoisted_28 = { class: "gk-stat__value" };
const _hoisted_29 = { class: "gk-stat__value" };
const _hoisted_30 = { class: "gk-stat" };
const _hoisted_31 = { class: "gk-stat__value" };
const _hoisted_32 = { class: "gk-stat" };
const _hoisted_33 = { class: "gk-stat__value" };
const _hoisted_34 = { class: "gk-card gk-course" };
const _hoisted_35 = { class: "gk-tab__label" };
const _hoisted_36 = { class: "gk-tab__count" };
const _hoisted_37 = { class: "gk-tab__summary" };
const _hoisted_38 = { class: "gk-tab__all" };
const _hoisted_39 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--table",
  "aria-label": "课程加载中"
};
const _hoisted_40 = {
  key: 1,
  class: "gk-state gk-state--error"
};
const _hoisted_41 = { class: "gk-state__sub" };
const _hoisted_42 = {
  key: 2,
  class: "gk-state"
};
const _hoisted_43 = { class: "gk-state__main" };
const _hoisted_44 = { class: "gk-table-wrap" };
const _hoisted_45 = { class: "gk-table" };
const _hoisted_46 = ["data-course", "onClick", "onKeydown"];
const _hoisted_47 = { class: "gk-col-name" };
const _hoisted_48 = { class: "gk-course__name" };
const _hoisted_49 = { class: "gk-course__meta" };
const _hoisted_50 = {
  key: 0,
  class: "gk-course__status"
};
const _hoisted_51 = { key: 1 };
const _hoisted_52 = { class: "gk-col-type" };
const _hoisted_53 = { class: "gk-col-progress" };
const _hoisted_54 = { class: "gk-cell-progress" };
const _hoisted_55 = { class: "gk-bar gk-bar--sm" };
const _hoisted_56 = { class: "gk-cell-progress__num" };
const _hoisted_57 = { class: "gk-col-learned" };
const _hoisted_58 = { class: "gk-hours" };
const _hoisted_59 = { class: "gk-col-require" };
const _hoisted_60 = { class: "gk-hours gk-hours--muted" };
const _hoisted_61 = { class: "gk-col-status" };
const _hoisted_62 = { class: "gk-col-action" };
const _hoisted_63 = { class: "gk-pager" };
const _hoisted_64 = { class: "gk-pager__total" };
const _hoisted_65 = { class: "gk-rail" };
const _hoisted_66 = { class: "gk-card gk-arrange" };
const _hoisted_67 = { class: "gk-card__head" };
const _hoisted_68 = { class: "gk-card__badge" };
const _hoisted_69 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--rail",
  "aria-label": "培训安排加载中"
};
const _hoisted_70 = {
  key: 1,
  class: "gk-state gk-state--error gk-state--sm"
};
const _hoisted_71 = {
  key: 2,
  class: "gk-arrange__list"
};
const _hoisted_72 = { class: "gk-arrange__item" };
const _hoisted_73 = { class: "gk-arrange__value" };
const _hoisted_74 = { class: "gk-arrange__item" };
const _hoisted_75 = { class: "gk-arrange__value" };
const _hoisted_76 = { class: "gk-arrange__item" };
const _hoisted_77 = { class: "gk-arrange__value" };
const _hoisted_78 = { class: "gk-arrange__item" };
const _hoisted_79 = { class: "gk-arrange__value" };
const _hoisted_80 = { class: "gk-arrange__item" };
const _hoisted_81 = { class: "gk-arrange__value" };
const _hoisted_82 = {
  key: 3,
  class: "gk-arrange__owner"
};
const _hoisted_83 = { key: 0 };
const _hoisted_84 = { class: "gk-card gk-todo" };
const _hoisted_85 = { class: "gk-card__head" };
const _hoisted_86 = { class: "gk-card__count" };
const _hoisted_87 = {
  key: 0,
  class: "gk-focus"
};
const _hoisted_88 = { class: "gk-focus__head" };
const _hoisted_89 = { class: "gk-focus__name" };
const _hoisted_90 = { class: "gk-focus__grid" };
const _hoisted_91 = {
  key: 1,
  class: "gk-skeleton gk-skeleton--rail",
  "aria-label": "待办加载中"
};
const _hoisted_92 = {
  key: 2,
  class: "gk-state gk-state--error gk-state--sm"
};
const _hoisted_93 = {
  key: 3,
  class: "gk-state gk-state--sm"
};
const _hoisted_94 = {
  key: 4,
  class: "gk-todo__list"
};
const _hoisted_95 = ["onClick", "onKeydown"];
const _hoisted_96 = { class: "gk-todo__name" };
const _hoisted_97 = { class: "gk-todo__meta" };
const _hoisted_98 = {
  key: 5,
  class: "gk-todo__hint"
};
const _hoisted_99 = { class: "gk-quick" };
const _hoisted_100 = ["disabled", "title"];
const _hoisted_101 = {
  key: 0,
  class: "gk-detail"
};
const _hoisted_102 = { class: "gk-detail__head" };
const _hoisted_103 = { class: "gk-detail__name" };
const PLAN_TABLE = 'lc_peixunjihua_aqsctrain';
const PAGE_SIZE = 10;


const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: null },
  mode: { type: String, default: 'view' }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Refresh,
  Reading,
  ChatDotRound,
  Service,
  Warning,
  CircleCheck,
  Clock,
  ArrowRight,
  Document,
  List
 } = window.ElementPlusIconsVue || {};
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


const props = __props;

const SERVICE = {
  head: '/api/lc/data-service/lc_pxjh_gk_head',
  courses: '/api/lc/data-service/lc_pxjh_gk_courses',
  plans: '/api/lc/data-service/lc_pxjh_gk_plans',
  todo: '/api/lc/data-service/lc_pxjh_gk_todo'
};

const route = useRoute();
const router = useRouter();
const identity = reactive({ userId: '', deptId: '', userName: '', ready: false, error: '' });
const entry = reactive({ planId: '' });

const plans = ref([]);
const extraPlan = ref(null);
const planPick = ref('');
const planId = ref('');
const plansLoading = ref(false);
const plansError = ref('');

const head = ref({});
const headLoading = ref(false);
const headError = ref('');

const courses = ref([]);
const coursesLoading = ref(false);
const coursesError = ref('');

const todo = ref([]);
const todoLoading = ref(false);
const todoError = ref('');

const activeType = ref('必修');
const page = ref(1);
const pageSize = ref(PAGE_SIZE);
const focusCourseId = ref('');
const stampText = ref('—');
const busy = ref(false);

const contact = reactive({ visible: false });
const detail = reactive({ visible: false, row: null });

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(num(value))))
}

function hoursText(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0'
  return String(Math.round(n * 10) / 10)
}

function nowStamp() {
  const d = new Date();
  const p = (v) => String(v).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function pickRows(payload) {
  if (Array.isArray(payload)) return payload
  const data = payload && payload.data !== undefined ? payload.data : payload;
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function readEntry() {
  const query = (route && route.query) || {};
  entry.planId = props.id !== null && props.id !== undefined && props.id !== ''
    ? String(props.id)
    : String(query.id || query.planId || query.plan_id || '');
}

function readIdentity() {
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      identity.deptId = user.deptId || '';
      identity.userName = user.nickName || user.userName || '';
      if (!identity.userId) {
        identity.ready = false;
        identity.error = '无法识别登录用户（userId 为空），本页不展示任何计划与学习数据，请重新登录或联系管理员';
        return false
      }
      identity.ready = true;
      identity.error = '';
      return true
    })
    .catch((err) => {
      identity.ready = false;
      identity.error = (err && err.message) || '登录信息读取失败';
      return false
    })
}

function loadPlans() {
  if (!identity.ready) return Promise.resolve([])
  plansLoading.value = true;
  plansError.value = '';
  return callService(SERVICE.plans, { userId: identity.userId, deptId: identity.deptId })
    .then((payload) => {
      plans.value = pickRows(payload);
      stampText.value = nowStamp();
      return plans.value
    })
    .catch((err) => {
      plansError.value = (err && err.message) || '计划清单读取失败';
      return []
    })
    .finally(() => {
      plansLoading.value = false;
    })
}

function loadHead() {
  if (!identity.ready) return Promise.resolve(null)
  headLoading.value = true;
  headError.value = '';
  return callService(SERVICE.head, { planId: planId.value, userId: identity.userId, page: 1, perPage: 10 })
    .then((payload) => {
      const row = pickRows(payload)[0] || null;
      if (!row) {
        head.value = {};
        headError.value = '未找到该培训计划（可能已删除或不在本人参训范围）';
        return null
      }
      head.value = row;
      if (!planPick.value) planPick.value = String(row.plan_id);
      if (!extraPlan.value || String(extraPlan.value.plan_id) !== String(row.plan_id)) {
        const known = plans.value.some((item) => String(item.plan_id) === String(row.plan_id));
        extraPlan.value = known ? null : { plan_id: row.plan_id, plan_name: row.plan_name, plan_status: row.plan_status, course_total: row.course_total };
      }
      stampText.value = nowStamp();
      return row
    })
    .catch((err) => {
      headError.value = (err && err.message) || '计划汇总读取失败';
      return null
    })
    .finally(() => {
      headLoading.value = false;
    })
}

function loadCourses() {
  if (!identity.ready) return Promise.resolve([])
  coursesLoading.value = true;
  coursesError.value = '';
  return callService(SERVICE.courses, { planId: planId.value, userId: identity.userId, page: 1, perPage: 200 })
    .then((payload) => {
      courses.value = pickRows(payload);
      ensureTab();
      stampText.value = nowStamp();
      return courses.value
    })
    .catch((err) => {
      coursesError.value = (err && err.message) || '课程进度读取失败';
      return []
    })
    .finally(() => {
      coursesLoading.value = false;
    })
}

function loadTodo() {
  if (!identity.ready) return Promise.resolve([])
  todoLoading.value = true;
  todoError.value = '';
  return callService(SERVICE.todo, { planId: planId.value, userId: identity.userId, page: 1, perPage: 10 })
    .then((payload) => {
      todo.value = pickRows(payload);
      return todo.value
    })
    .catch((err) => {
      todoError.value = (err && err.message) || '待办读取失败';
      return []
    })
    .finally(() => {
      todoLoading.value = false;
    })
}

function loadAll() {
  return Promise.all([loadHead(), loadCourses(), loadTodo()])
}

function boot() {
  page.value = 1;
  focusCourseId.value = '';
  return readIdentity().then((ready) => {
    if (!ready) return false
    readEntry();
    return loadPlans().then(() => {
      const fromEntry = plans.value.find((item) => String(item.plan_id) === String(entry.planId));
      planId.value = entry.planId || (fromEntry ? String(fromEntry.plan_id) : '') || String((plans.value[0] || {}).plan_id || '');
      planPick.value = planId.value;
      if (!planId.value) return false
      return loadAll()
    })
  })
}

function reloadAll() {
  if (!identity.ready) return
  busy.value = true;
  loadPlans()
    .then(() => loadAll())
    .finally(() => {
      busy.value = false;
    });
}

function onPlanPick(value) {
  if (!value || String(value) === String(planId.value)) return
  planId.value = String(value);
  planPick.value = String(value);
  page.value = 1;
  focusCourseId.value = '';
  activeType.value = '必修';
  loadAll();
}

function ensureTab() {
  const must = courses.value.filter((row) => row.study_type === '必修').length;
  const elect = courses.value.filter((row) => row.study_type === '选修').length;
  if (activeType.value === '必修' && !must && elect) activeType.value = '选修';
  if (activeType.value === '选修' && !elect && must) activeType.value = '必修';
}

const typeTabs = computed(() => {
  const build = (key, icon) => {
    const rows = courses.value.filter((row) => row.study_type === key);
    const learned = rows.reduce((acc, row) => acc + num(row.learned_hours), 0);
    const require = rows.reduce((acc, row) => acc + num(row.require_hours), 0);
    return { key, count: rows.length, icon, learned, require }
  };
  return [build('必修', List), build('选修', Reading)]
});

const filteredRows = computed(() => courses.value.filter((row) => row.study_type === activeType.value));

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filteredRows.value.slice(start, start + pageSize.value)
});

const planOptions = computed(() => {
  const list = plans.value.slice();
  if (extraPlan.value && !list.some((item) => String(item.plan_id) === String(extraPlan.value.plan_id))) {
    list.unshift(extraPlan.value);
  }
  return list
});

const pageEmpty = computed(() => identity.ready && !plansLoading.value && !planId.value);

const overallPercent = computed(() => clamp(head.value.overall_progress));

const overallTone = computed(() => toneOf(overallPercent.value));

const heroDesc = computed(() => head.value.summary || head.value.plan_remark || '本页按计划要求与本人实际学习情况对照展示；课程进度、学时与完成状态均为只读汇总。');

const rangeText = computed(() => {
  const a = head.value.start_date || '';
  const b = head.value.end_date || '';
  if (!a && !b) return '未填'
  return `${a || '未填'} ~ ${b || '未填'}`
});

const statusChipClass = computed(() => {
  const s = head.value.plan_status;
  if (s === '已下达') return 'gk-chip--doing'
  if (s === '已关闭') return 'gk-chip--done'
  if (s === '待审批') return 'gk-chip--wait'
  return 'gk-chip--ghost'
});

const todoPending = computed(() => todo.value.filter((row) => Number(row.pending) === 1).slice(0, 3));

const focusCourse = computed(() => {
  if (!focusCourseId.value) return null
  return courses.value.find((row) => String(row.course_id) === String(focusCourseId.value)) || null
});

const focusGap = computed(() => {
  if (!focusCourse.value) return 0
  return Math.max(0, num(focusCourse.value.require_hours) - num(focusCourse.value.learned_hours))
});

function toneOf(value) {
  const p = clamp(value);
  if (p >= 100) return 'ok'
  if (p >= 60) return 'warn'
  return 'normal'
}

function statusTone(status) {
  if (status === '已完成') return 'ok'
  if (status === '已中断') return 'danger'
  if (status === '学习中') return 'doing'
  return 'idle'
}

function gapOf(row) {
  return Math.max(0, num(row.require_hours) - num(row.learned_hours))
}

function isFocus(row) {
  return !!focusCourseId.value && String(row.course_id) === String(focusCourseId.value)
}

function switchType(key) {
  if (activeType.value === key) return
  activeType.value = key;
  page.value = 1;
}

function onTabClick() {
  page.value = 1;
}

function onPageChange(value) {
  page.value = Number(value) || 1;
}

function focusRow(row) {
  focusCourseId.value = String(row.course_id);
}

function focusTodo(item) {
  focusCourseId.value = String(item.course_id);
  if (item.study_type && item.study_type !== activeType.value) {
    activeType.value = item.study_type;
    ElMessage.info(`已切到「${item.study_type}课程」页签`);
  }
  const index = filteredRows.value.findIndex((row) => String(row.course_id) === String(item.course_id));
  if (index >= 0) page.value = Math.floor(index / pageSize.value) + 1;
  window.setTimeout(() => {
    const el = document.querySelector(`[data-course="${item.course_id}"]`);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, 60);
}

function locateUnfinished() {
  const hit = courses.value.find((row) => clamp(row.progress) < 100);
  if (!hit) {
    ElMessage.success('本计划课程已全部完成');
    return
  }
  focusTodo(hit);
}

function openCourse(row) {
  detail.row = row;
  detail.visible = true;
}

function goStudy(row) {
  router.push({ path: '/dynamic/lc_xuexijilu_aqsctrain/kczj-xx', query: { courseId: String(row.course_id) } });
}

function goQa() {
  router.push('/dynamic/lc_xuexiwenda_aqsctrain/list');
}

function goMyPlans() {
  router.push(`/dynamic/${PLAN_TABLE}/wdjh-list`);
}

function openContact() {
  if (!head.value.owner_name) {
    ElMessage.warning('该计划未登记责任人，暂时联系不到培训师');
    return
  }
  contact.visible = true;
}

onMounted(() => {
  boot();
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[7] || (_cache[7] = createElementVNode("p", { class: "gk-hero__crumbs" }, "学习中心 · 培训计划", -1)),
        createElementVNode("h1", _hoisted_4, toDisplayString(head.value.plan_name || '培训计划培训概况'), 1),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("span", _hoisted_6, toDisplayString(head.value.train_type_name || '培训类型未填'), 1),
          createElementVNode("span", {
            class: normalizeClass(["gk-chip", statusChipClass.value])
          }, toDisplayString(head.value.plan_status || '状态未填'), 3),
          createElementVNode("span", _hoisted_7, toDisplayString(head.value.plan_code || '编号未填'), 1),
          createElementVNode("span", _hoisted_8, toDisplayString(head.value.scope_desc || '参训范围未填'), 1)
        ]),
        createElementVNode("p", _hoisted_9, toDisplayString(heroDesc.value), 1)
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_select, {
          modelValue: planPick.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((planPick).value = $event)),
          class: "gk-plan-select",
          filterable: "",
          placeholder: "选择培训计划",
          loading: plansLoading.value,
          disabled: !identity.ready || !planOptions.value.length,
          onChange: onPlanPick
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(planOptions.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item.plan_id,
                value: String(item.plan_id),
                label: item.plan_name
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_11, toDisplayString(item.plan_name), 1),
                  createElementVNode("span", _hoisted_12, toDisplayString(item.plan_status) + " · " + toDisplayString(item.course_total || 0) + " 门课", 1)
                ]),
                _: 2
              }, 1032, ["value", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "loading", "disabled"]),
        createElementVNode("span", _hoisted_13, "数据截至 " + toDisplayString(stampText.value), 1),
        createVNode(_component_el_button, {
          class: "gk-refresh",
          loading: busy.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[8] || (_cache[8] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (identity.error)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "gk-alert",
          type: "warning",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_14, toDisplayString(identity.error), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: boot
            }, {
              default: withCtx(() => [...(_cache[9] || (_cache[9] = [
                createTextVNode("重新识别", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    (plansError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 1,
          class: "gk-alert",
          type: "warning",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_15, "本人计划清单读取失败：" + toDisplayString(plansError.value) + "。已按当前计划继续显示。", 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: loadPlans
            }, {
              default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_16, [
      createElementVNode("main", _hoisted_17, [
        (pageEmpty.value)
          ? (openBlock(), createElementBlock("section", _hoisted_18, [
              createVNode(_component_el_icon, { class: "gk-empty__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Reading))
                ]),
                _: 1
              }),
              _cache[12] || (_cache[12] = createElementVNode("p", { class: "gk-empty__main" }, "还没有可查看的培训计划", -1)),
              _cache[13] || (_cache[13] = createElementVNode("p", { class: "gk-empty__sub" }, "当前账号没有已下达/已关闭、且本部门在参训范围内的计划；可到「我的培训计划」查看任务。", -1)),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: goMyPlans
              }, {
                default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                  createTextVNode("去我的培训计划", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("section", _hoisted_19, [
                createElementVNode("div", _hoisted_20, [
                  _cache[15] || (_cache[15] = createElementVNode("div", null, [
                    createElementVNode("h2", { class: "gk-card__title" }, "整体学习进度"),
                    createElementVNode("p", { class: "gk-card__sub" }, "按每章最高进度聚合后取各课程平均；要求学时与已学学时同源")
                  ], -1)),
                  createElementVNode("div", _hoisted_21, [
                    createElementVNode("span", _hoisted_22, toDisplayString(headLoading.value && !head.value.plan_id ? '—' : overallPercent.value), 1),
                    _cache[14] || (_cache[14] = createElementVNode("span", { class: "gk-progress__unit" }, "%", -1))
                  ])
                ]),
                (headLoading.value && !head.value.plan_id)
                  ? (openBlock(), createElementBlock("div", _hoisted_23, [...(_cache[16] || (_cache[16] = [
                      createElementVNode("i", { class: "gk-skeleton__bar" }, null, -1),
                      createElementVNode("i", { class: "gk-skeleton__line" }, null, -1)
                    ]))]))
                  : (headError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_24, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Warning))
                          ]),
                          _: 1
                        }),
                        _cache[18] || (_cache[18] = createElementVNode("p", { class: "gk-state__main" }, "计划汇总没取到", -1)),
                        createElementVNode("p", _hoisted_25, toDisplayString(headError.value), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: loadHead
                        }, {
                          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("span", {
                            class: normalizeClass(["gk-bar__fill", 'is-' + overallTone.value]),
                            style: normalizeStyle({ width: overallPercent.value + '%' })
                          }, null, 6)
                        ]),
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("button", {
                            type: "button",
                            class: "gk-stat",
                            onClick: locateUnfinished
                          }, [
                            createElementVNode("span", _hoisted_28, toDisplayString(num(head.value.course_total)), 1),
                            _cache[19] || (_cache[19] = createElementVNode("span", { class: "gk-stat__label" }, "课程数", -1))
                          ]),
                          createElementVNode("button", {
                            type: "button",
                            class: "gk-stat",
                            onClick: locateUnfinished
                          }, [
                            createElementVNode("span", _hoisted_29, toDisplayString(num(head.value.done_total)), 1),
                            _cache[20] || (_cache[20] = createElementVNode("span", { class: "gk-stat__label" }, "完成数", -1))
                          ]),
                          createElementVNode("div", _hoisted_30, [
                            createElementVNode("span", _hoisted_31, [
                              createTextVNode(toDisplayString(hoursText(head.value.require_hours)), 1),
                              _cache[21] || (_cache[21] = createElementVNode("em", null, "h", -1))
                            ]),
                            _cache[22] || (_cache[22] = createElementVNode("span", { class: "gk-stat__label" }, "要求学时", -1))
                          ]),
                          createElementVNode("div", _hoisted_32, [
                            createElementVNode("span", _hoisted_33, [
                              createTextVNode(toDisplayString(hoursText(head.value.learned_hours)), 1),
                              _cache[23] || (_cache[23] = createElementVNode("em", null, "h", -1))
                            ]),
                            _cache[24] || (_cache[24] = createElementVNode("span", { class: "gk-stat__label" }, "已学学时", -1))
                          ])
                        ])
                      ], 64))
              ]),
              createElementVNode("section", _hoisted_34, [
                createVNode(_component_el_tabs, {
                  modelValue: activeType.value,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeType).value = $event)),
                  class: "gk-tabs",
                  onTabClick: onTabClick
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(typeTabs.value, (tab) => {
                      return (openBlock(), createBlock(_component_el_tab_pane, {
                        key: tab.key,
                        name: tab.key
                      }, {
                        label: withCtx(() => [
                          createElementVNode("span", _hoisted_35, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(tab.icon)))
                              ]),
                              _: 2
                            }, 1024),
                            createElementVNode("span", null, toDisplayString(tab.key) + "课程", 1),
                            createElementVNode("b", _hoisted_36, toDisplayString(tab.count), 1)
                          ])
                        ]),
                        default: withCtx(() => [
                          createElementVNode("p", _hoisted_37, [
                            createTextVNode(" 本计划" + toDisplayString(tab.key) + "课程 " + toDisplayString(tab.count) + " 门 · 要求合计 " + toDisplayString(hoursText(tab.require)) + "h · 已学合计 " + toDisplayString(hoursText(tab.learned)) + "h ", 1),
                            createElementVNode("span", _hoisted_38, "计划共 " + toDisplayString(num(head.value.course_total)) + " 门课，已完成 " + toDisplayString(num(head.value.done_total)) + " 门", 1)
                          ])
                        ]),
                        _: 2
                      }, 1032, ["name"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                (coursesLoading.value && !courses.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_39, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                        return createElementVNode("i", {
                          key: n,
                          class: "gk-skeleton__row"
                        })
                      }), 64))
                    ]))
                  : (coursesError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_40, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Warning))
                          ]),
                          _: 1
                        }),
                        _cache[26] || (_cache[26] = createElementVNode("p", { class: "gk-state__main" }, "课程进度没取到", -1)),
                        createElementVNode("p", _hoisted_41, toDisplayString(coursesError.value), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: loadCourses
                        }, {
                          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!filteredRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_42, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Document))
                            ]),
                            _: 1
                          }),
                          createElementVNode("p", _hoisted_43, "本计划没有" + toDisplayString(activeType.value) + "课程", 1),
                          _cache[27] || (_cache[27] = createElementVNode("p", { class: "gk-state__sub" }, "换一个页签看看，或到「我的培训计划」确认计划课程是否已挂接", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[2] || (_cache[2] = $event => (switchType(activeType.value === '必修' ? '选修' : '必修')))
                          }, {
                            default: withCtx(() => [
                              createTextVNode("切换到" + toDisplayString(activeType.value === '必修' ? '选修' : '必修'), 1)
                            ]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                          createElementVNode("div", _hoisted_44, [
                            createElementVNode("table", _hoisted_45, [
                              _cache[32] || (_cache[32] = createElementVNode("thead", null, [
                                createElementVNode("tr", null, [
                                  createElementVNode("th", { class: "gk-col-name" }, "课程名称"),
                                  createElementVNode("th", { class: "gk-col-type" }, "类型"),
                                  createElementVNode("th", { class: "gk-col-progress" }, "学习进度"),
                                  createElementVNode("th", { class: "gk-col-learned" }, "已学学时"),
                                  createElementVNode("th", { class: "gk-col-require" }, "要求学时"),
                                  createElementVNode("th", { class: "gk-col-status" }, "完成状态"),
                                  createElementVNode("th", { class: "gk-col-action" }, "操作")
                                ])
                              ], -1)),
                              createElementVNode("tbody", null, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(pagedRows.value, (row) => {
                                  return (openBlock(), createElementBlock("tr", {
                                    key: row.course_id,
                                    class: normalizeClass(["gk-row", { 'is-focus': isFocus(row) }]),
                                    tabindex: "0",
                                    "data-course": row.course_id,
                                    onClick: $event => (focusRow(row)),
                                    onKeydown: withKeys(withModifiers($event => (focusRow(row)), ["prevent"]), ["enter"])
                                  }, [
                                    createElementVNode("td", _hoisted_47, [
                                      createElementVNode("div", _hoisted_48, toDisplayString(row.course_name), 1),
                                      createElementVNode("div", _hoisted_49, [
                                        createElementVNode("span", null, toDisplayString(num(row.chapter_count)) + " 章", 1),
                                        (row.course_status && row.course_status !== '已上架')
                                          ? (openBlock(), createElementBlock("span", _hoisted_50, toDisplayString(row.course_status), 1))
                                          : createCommentVNode("", true),
                                        (row.last_time)
                                          ? (openBlock(), createElementBlock("span", _hoisted_51, "最近 " + toDisplayString(row.last_time), 1))
                                          : createCommentVNode("", true)
                                      ])
                                    ]),
                                    createElementVNode("td", _hoisted_52, [
                                      createElementVNode("span", {
                                        class: normalizeClass(["gk-tag", row.study_type === '必修' ? 'gk-tag--must' : 'gk-tag--elect'])
                                      }, toDisplayString(row.study_type || '未标'), 3)
                                    ]),
                                    createElementVNode("td", _hoisted_53, [
                                      createElementVNode("div", _hoisted_54, [
                                        createElementVNode("span", _hoisted_55, [
                                          createElementVNode("span", {
                                            class: normalizeClass(["gk-bar__fill", 'is-' + toneOf(row.progress)]),
                                            style: normalizeStyle({ width: clamp(row.progress) + '%' })
                                          }, null, 6)
                                        ]),
                                        createElementVNode("b", _hoisted_56, toDisplayString(clamp(row.progress)) + "%", 1)
                                      ])
                                    ]),
                                    createElementVNode("td", _hoisted_57, [
                                      createVNode(_component_el_tooltip, {
                                        content: '有效学时（会话累计）' + hoursText(row.session_hours) + ' h',
                                        placement: "top"
                                      }, {
                                        default: withCtx(() => [
                                          createElementVNode("span", _hoisted_58, [
                                            createTextVNode(toDisplayString(hoursText(row.learned_hours)), 1),
                                            _cache[28] || (_cache[28] = createElementVNode("em", null, "h", -1))
                                          ])
                                        ]),
                                        _: 2
                                      }, 1032, ["content"])
                                    ]),
                                    createElementVNode("td", _hoisted_59, [
                                      createElementVNode("span", _hoisted_60, [
                                        createTextVNode(toDisplayString(hoursText(row.require_hours)), 1),
                                        _cache[29] || (_cache[29] = createElementVNode("em", null, "h", -1))
                                      ])
                                    ]),
                                    createElementVNode("td", _hoisted_61, [
                                      createElementVNode("span", {
                                        class: normalizeClass(["gk-tag", 'gk-tag--' + statusTone(row.finish_status)])
                                      }, [
                                        (row.finish_status === '已完成')
                                          ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                                              default: withCtx(() => [
                                                createVNode(unref(CircleCheck))
                                              ]),
                                              _: 1
                                            }))
                                          : (row.finish_status === '已中断')
                                            ? (openBlock(), createBlock(_component_el_icon, { key: 1 }, {
                                                default: withCtx(() => [
                                                  createVNode(unref(Warning))
                                                ]),
                                                _: 1
                                              }))
                                            : (openBlock(), createBlock(_component_el_icon, { key: 2 }, {
                                                default: withCtx(() => [
                                                  createVNode(unref(Clock))
                                                ]),
                                                _: 1
                                              })),
                                        createTextVNode(" " + toDisplayString(row.finish_status || '未开始'), 1)
                                      ], 2)
                                    ]),
                                    createElementVNode("td", _hoisted_62, [
                                      createVNode(_component_el_button, {
                                        size: "small",
                                        onClick: withModifiers($event => (openCourse(row)), ["stop"])
                                      }, {
                                        default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                                          createTextVNode("详情", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["onClick"]),
                                      createVNode(_component_el_button, {
                                        size: "small",
                                        type: "primary",
                                        plain: "",
                                        class: "gk-go",
                                        onClick: withModifiers($event => (goStudy(row)), ["stop"])
                                      }, {
                                        default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                                          createTextVNode("去学习", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["onClick"])
                                    ])
                                  ], 42, _hoisted_46))
                                }), 128))
                              ])
                            ])
                          ]),
                          createElementVNode("div", _hoisted_63, [
                            createElementVNode("span", _hoisted_64, "每页 " + toDisplayString(pageSize.value) + " 条 · 共 " + toDisplayString(filteredRows.value.length) + " 条", 1),
                            createVNode(_component_el_pagination, {
                              small: "",
                              background: "",
                              layout: "prev, pager, next",
                              "page-size": pageSize.value,
                              total: filteredRows.value.length,
                              "current-page": page.value,
                              onCurrentChange: onPageChange
                            }, null, 8, ["page-size", "total", "current-page"])
                          ])
                        ], 64))
              ])
            ], 64))
      ]),
      createElementVNode("aside", _hoisted_65, [
        createElementVNode("section", _hoisted_66, [
          createElementVNode("div", _hoisted_67, [
            _cache[33] || (_cache[33] = createElementVNode("h2", { class: "gk-card__title" }, "培训安排", -1)),
            createElementVNode("span", _hoisted_68, toDisplayString(head.value.plan_status || '未下达'), 1)
          ]),
          (headLoading.value && !head.value.plan_id)
            ? (openBlock(), createElementBlock("div", _hoisted_69, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    class: "gk-skeleton__line"
                  })
                }), 64))
              ]))
            : (headError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_70, [
                  _cache[35] || (_cache[35] = createElementVNode("p", { class: "gk-state__main" }, "安排没取到", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadHead
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("ul", _hoisted_71, [
                  createElementVNode("li", _hoisted_72, [
                    _cache[36] || (_cache[36] = createElementVNode("span", { class: "gk-arrange__dot" }, null, -1)),
                    _cache[37] || (_cache[37] = createElementVNode("span", { class: "gk-arrange__label" }, "下达时间", -1)),
                    createElementVNode("b", _hoisted_73, toDisplayString(head.value.issue_time || '未下达'), 1)
                  ]),
                  createElementVNode("li", _hoisted_74, [
                    _cache[38] || (_cache[38] = createElementVNode("span", { class: "gk-arrange__dot" }, null, -1)),
                    _cache[39] || (_cache[39] = createElementVNode("span", { class: "gk-arrange__label" }, "培训周期", -1)),
                    createElementVNode("b", _hoisted_75, toDisplayString(rangeText.value), 1)
                  ]),
                  createElementVNode("li", _hoisted_76, [
                    _cache[40] || (_cache[40] = createElementVNode("span", { class: "gk-arrange__dot" }, null, -1)),
                    _cache[41] || (_cache[41] = createElementVNode("span", { class: "gk-arrange__label" }, "要求学时", -1)),
                    createElementVNode("b", _hoisted_77, toDisplayString(hoursText(head.value.plan_require_hours)) + " 学时", 1)
                  ]),
                  createElementVNode("li", _hoisted_78, [
                    _cache[42] || (_cache[42] = createElementVNode("span", { class: "gk-arrange__dot" }, null, -1)),
                    _cache[43] || (_cache[43] = createElementVNode("span", { class: "gk-arrange__label" }, "培训依据", -1)),
                    createElementVNode("b", _hoisted_79, toDisplayString(head.value.train_basis_name || '未填'), 1)
                  ]),
                  createElementVNode("li", _hoisted_80, [
                    _cache[44] || (_cache[44] = createElementVNode("span", { class: "gk-arrange__dot" }, null, -1)),
                    _cache[45] || (_cache[45] = createElementVNode("span", { class: "gk-arrange__label" }, "参训范围", -1)),
                    createElementVNode("b", _hoisted_81, toDisplayString(head.value.scope_desc || '未填'), 1)
                  ])
                ])),
          (!headLoading.value && head.value.plan_id)
            ? (openBlock(), createElementBlock("p", _hoisted_82, [
                createTextVNode(" 计划责任人：" + toDisplayString(head.value.owner_name || '未登记'), 1),
                (head.value.owner_dept)
                  ? (openBlock(), createElementBlock("span", _hoisted_83, "（" + toDisplayString(head.value.owner_dept) + "）", 1))
                  : createCommentVNode("", true)
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("section", _hoisted_84, [
          createElementVNode("div", _hoisted_85, [
            _cache[46] || (_cache[46] = createElementVNode("h2", { class: "gk-card__title" }, "我的待办", -1)),
            createElementVNode("span", _hoisted_86, toDisplayString(todoPending.value.length), 1)
          ]),
          (focusCourse.value)
            ? (openBlock(), createElementBlock("div", _hoisted_87, [
                createElementVNode("div", _hoisted_88, [
                  _cache[47] || (_cache[47] = createElementVNode("span", { class: "gk-focus__label" }, "当前定位", -1)),
                  createElementVNode("b", _hoisted_89, toDisplayString(focusCourse.value.course_name), 1)
                ]),
                createElementVNode("div", _hoisted_90, [
                  createElementVNode("span", null, [
                    _cache[48] || (_cache[48] = createTextVNode("要求 ", -1)),
                    createElementVNode("b", null, toDisplayString(hoursText(focusCourse.value.require_hours)) + "h", 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[49] || (_cache[49] = createTextVNode("已学 ", -1)),
                    createElementVNode("b", null, toDisplayString(hoursText(focusCourse.value.learned_hours)) + "h", 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[50] || (_cache[50] = createTextVNode("缺口 ", -1)),
                    createElementVNode("b", null, toDisplayString(hoursText(focusGap.value)) + "h", 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[51] || (_cache[51] = createTextVNode("状态 ", -1)),
                    createElementVNode("b", null, toDisplayString(focusCourse.value.finish_status), 1)
                  ])
                ])
              ]))
            : createCommentVNode("", true),
          (todoLoading.value && !todo.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_91, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    class: "gk-skeleton__line"
                  })
                }), 64))
              ]))
            : (todoError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_92, [
                  _cache[53] || (_cache[53] = createElementVNode("p", { class: "gk-state__main" }, "待办没取到", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadTodo
                  }, {
                    default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!todoPending.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_93, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleCheck))
                      ]),
                      _: 1
                    }),
                    _cache[54] || (_cache[54] = createElementVNode("p", { class: "gk-state__main" }, "本计划课程已全部完成", -1)),
                    _cache[55] || (_cache[55] = createElementVNode("p", { class: "gk-state__sub" }, "可在左侧课程表回看各门课进度", -1))
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_94, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(todoPending.value, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: item.course_id,
                        class: normalizeClass(["gk-todo__item", { 'is-focus': isFocus(item) }]),
                        tabindex: "0",
                        onClick: $event => (focusTodo(item)),
                        onKeydown: withKeys(withModifiers($event => (focusTodo(item)), ["prevent"]), ["enter"])
                      }, [
                        createElementVNode("span", {
                          class: normalizeClass(["gk-todo__type", item.study_type === '必修' ? 'is-must' : 'is-elect'])
                        }, toDisplayString(item.study_type), 3),
                        createElementVNode("b", _hoisted_96, toDisplayString(item.course_name), 1),
                        createElementVNode("span", _hoisted_97, "完成剩余 " + toDisplayString(Math.max(0, 100 - clamp(item.progress))) + "% · 缺 " + toDisplayString(hoursText(gapOf(item))) + "h", 1),
                        createVNode(_component_el_icon, { class: "gk-todo__arrow" }, {
                          default: withCtx(() => [
                            createVNode(unref(ArrowRight))
                          ]),
                          _: 1
                        })
                      ], 42, _hoisted_95))
                    }), 128))
                  ])),
          (todoPending.value.length)
            ? (openBlock(), createElementBlock("p", _hoisted_98, "按「已中断 / 学习中 / 未开始」与进度升序，最多显示 3 条。"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("section", _hoisted_99, [
          createElementVNode("button", {
            type: "button",
            class: "gk-quick__btn",
            onClick: goQa
          }, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(ChatDotRound))
              ]),
              _: 1
            }),
            _cache[56] || (_cache[56] = createElementVNode("span", null, "学习问答", -1))
          ]),
          createElementVNode("button", {
            type: "button",
            class: "gk-quick__btn",
            disabled: !head.value.owner_name,
            title: head.value.owner_name ? '查看计划责任人' : '计划未登记责任人',
            onClick: openContact
          }, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Service))
              ]),
              _: 1
            }),
            _cache[57] || (_cache[57] = createElementVNode("span", null, "联系培训师", -1))
          ], 8, _hoisted_100)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: contact.visible,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((contact.visible) = $event)),
      title: "联系培训师",
      width: "480px",
      class: "gk-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[3] || (_cache[3] = $event => (contact.visible = false))
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "计划名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(head.value.plan_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "计划责任人" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(head.value.owner_name || '未登记'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属部门" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(head.value.owner_dept || '未填'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "联系电话" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(head.value.owner_phone || '未填'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[59] || (_cache[59] = createElementVNode("p", { class: "gk-dialog__hint" }, "责任人数据取自培训计划 `owner_ref` 关系，只读展示；本页不写库、不新窗口打开。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detail.visible,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((detail.visible) = $event)),
      title: "课程详情",
      width: "640px",
      class: "gk-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[5] || (_cache[5] = $event => (detail.visible = false))
        }, {
          default: withCtx(() => [...(_cache[60] || (_cache[60] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        _cache[61] || (_cache[61] = createElementVNode("p", { class: "gk-dialog__hint" }, "只读查看本计划课程的汇总字段；课程资料维护归课程资源管理，本页不写库。", -1)),
        (detail.row)
          ? (openBlock(), createElementBlock("div", _hoisted_101, [
              createElementVNode("div", _hoisted_102, [
                createElementVNode("b", _hoisted_103, toDisplayString(detail.row.course_name), 1),
                createElementVNode("span", {
                  class: normalizeClass(["gk-tag", detail.row.study_type === '必修' ? 'gk-tag--must' : 'gk-tag--elect'])
                }, toDisplayString(detail.row.study_type), 3),
                createElementVNode("span", {
                  class: normalizeClass(["gk-tag", 'gk-tag--' + statusTone(detail.row.finish_status)])
                }, toDisplayString(detail.row.finish_status), 3)
              ]),
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "学习进度" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(clamp(detail.row.progress)) + "%", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "完成状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(detail.row.finish_status), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "要求学时" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(hoursText(detail.row.require_hours)) + " h", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "已学学时" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(hoursText(detail.row.learned_hours)) + " h", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "学时缺口" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(hoursText(gapOf(detail.row))) + " h", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "会话累计有效学时" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(hoursText(detail.row.session_hours)) + " h", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "章节数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num(detail.row.chapter_count)) + " 章（" + toDisplayString(num(detail.row.finished_chapter)) + " 章标记完成）", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "最近学习" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(detail.row.last_time || '未开始'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "课程状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(detail.row.course_status || '未填'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "课程总学时" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(hoursText(detail.row.course_hours)) + " h", 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-cee15f46"]]);

export { Page, Page as default };
