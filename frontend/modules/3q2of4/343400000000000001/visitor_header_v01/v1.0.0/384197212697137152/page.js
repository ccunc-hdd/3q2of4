const { reactive, ref, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode, normalizeClass, Fragment, renderList, createCommentVNode, normalizeStyle, createStaticVNode, createVNode, withCtx, withKeys, createBlock  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "hero-nav-wrapper" };
const _hoisted_2 = { class: "top-navbar" };
const _hoisted_3 = { class: "navbar-inner" };
const _hoisted_4 = { class: "system-logo" };
const _hoisted_5 = ["src"];
const _hoisted_6 = {
  key: 1,
  class: "fa-solid fa-graduation-cap"
};
const _hoisted_7 = { class: "system-name" };
const _hoisted_8 = { class: "navbar-menu" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = ["onMouseenter"];
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 0,
  class: "fa-solid fa-chevron-down nav-arrow"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "navbar-actions" };
const _hoisted_15 = { class: "user-nick" };
const _hoisted_16 = { class: "hero-section" };
const _hoisted_17 = { class: "hero-left" };
const _hoisted_18 = { class: "hero-title" };
const _hoisted_19 = { class: "hero-subtitle" };
const _hoisted_20 = {
  key: 0,
  class: "hero-buttons"
};
const _hoisted_21 = { class: "captcha-container" };
const _hoisted_22 = ["src"];
const _hoisted_23 = { class: "form-actions" };
const LIST_ROUTE = '/dynamic/lc_nrfb/visitor-list';   // 内容发布游客端栏目列表页（与首页 visitor_home_v01「更多」入口一致）
// 门户壳根前缀：当前路由 /dynamic/ 之前层级即 /app/{appId}/portal（列表/详情页也在 portal 壳下），缺省按 appId 拼装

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

// 站点配置（sys.visitor.*，由基础配置页维护）
const siteConf = reactive({ siteName: '', logo: '', bannerTitle: '', bannerSubtitle: '' });

// 导航模式：menu=有游客端菜单配置；none=未配置（退化显示内容发布栏目）
const navMode = ref('none');
const navItems = ref([]);          // 游客端可见菜单项（含子级）
const nrfbCategories = ref([]);    // 内容发布一级栏目（全部）
const bannerCats = computed(() => nrfbCategories.value.slice(-2));

// 顶栏展示项：
// 有配置：游客菜单前5（「内容发布」栏目已由独立下拉入口展示，不再重复拼接）；无配置：内容发布一级栏目前5
const showNavItems = computed(() => {
  if (navMode.value === 'menu') {
    return navItems.value.slice(0, 5)
  }
  return nrfbCategories.value.slice(0, 5).map(c => ({ label: c.name, icon: 'fa-solid fa-circle', target: c, isCat: true }))
});

const dropdownKey = ref('');
const showDropdown = (k) => { dropdownKey.value = k; };
const hideDropdown = () => { dropdownKey.value = ''; };

// 登录态（弹窗逻辑对齐系统登录页 login.vue：验证码动态开关 + 表单校验）
const userStore = window.__HC_STORES__ && window.__HC_STORES__.user;
const showLogin = ref(false);
const loginLoading = ref(false);
const loginRef = ref(null);
const captchaEnabled = ref(false);
const codeImg = ref('');
const loginForm = reactive({ username: '', password: '', code: '', uuid: '' });
const loginRules = {
  username: [{ required: true, trigger: 'blur', message: '请输入账号' }],
  password: [{ required: true, trigger: 'blur', message: '请输入密码' }],
  code: [{ required: true, trigger: 'change', message: '请输入验证码' }]
};
const isLoggedIn = ref(false);
const nickName = ref('');
const appId = (() => {
  // 应用标识：登录态由 authGuard 写入 sessionStorage；游客首次进入无此值，改从路由 /app/{appKey} 提取；
  const bound = sessionStorage.getItem('App-Id');
  if (bound) return bound
  const m = route.path.match(/^\/app\/([^/]+)/);
  return (m && m[1]) || null
})();
const pageRoot = computed(() => {
  const idx = route.path.indexOf('/dynamic/');
  return idx > 0 ? route.path.slice(0, idx) : '/app/' + appId + '/portal'
});

// ---- 基础工具 ----
const apiUrl = (path) => (window.__HC_API_URL__ ? window.__HC_API_URL__(path) : path);

function getParticleStyle(i) {
  const size = Math.random() * 5 + 2;
  return {
    width: size + 'px', height: size + 'px',
    left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
    animationDelay: Math.random() * 5 + 's', animationDuration: (Math.random() * 8 + 6) + 's',
    opacity: Math.random() * 0.5 + 0.2
  }
}

// 返回门户首页（/app/{appId}/portal 渲染游客端首页模板 visitor_home_v01）
const goHome = () => {
  router.push(pageRoot.value);
};

// 注册入口：跳门户注册（若系统开启注册）
const goRegister = () => {
  router.push(`/app/${appId}/portal/register`);
};

// 已登录用户：个人中心
const goUserCenter = () => {
  router.push(`/app/${appId}/user-mode`);
};

// 栏目点击：进入内容发布栏目列表页（visitor-list，category_id=栏目名，与首页 visitor_home_v01「更多」跳转一致）
const goCategory = (cat) => {
  if (!cat) return
  if (cat.target) cat = cat.target;
  const name = cat.name || cat.node_name || cat.label || '';
  if (!name) return
  router.push({ path: pageRoot.value + LIST_ROUTE, query: { category_id: name } });
};

// 游客菜单项点击：跳转其注册路径
const goGuestMenu = (menu) => {
  if (menu.isPub || menu.isCat) { goCategory(menu); return }
  if (menu.target && menu.target.route_path) menu = menu.target;
  const path = menu.path || '';
  if (!path) return
  let relativePath = path.startsWith('/') ? path.slice(1) : path;
  router.push(`/app/${appId}/portal/${relativePath}`);
};

// 登录（与 login.vue 一致：表单校验通过后携带验证码提交，失败静默刷新验证码，具体错误由后端全局提示）
const handleLogin = () => {
  if (!loginRef.value) return
  loginRef.value.validate(valid => {
    if (!valid) return
    if (!userStore) { ElMessage.error('登录组件不可用'); return }
    loginLoading.value = true;
    userStore.login({ username: loginForm.username, password: loginForm.password, code: loginForm.code, uuid: loginForm.uuid, appId: appId })
      .then(() => userStore.getInfo())
      .then(() => {
        isLoggedIn.value = true;
        nickName.value = userStore.nickName || userStore.name || loginForm.username;
        showLogin.value = false;
        loginLoading.value = false;
        ElMessage.success('登录成功，欢迎回来！');
      })
      .catch(() => {
        loginLoading.value = false;
        if (captchaEnabled.value) getCode();
      });
  });
};

// 拉取验证码：与系统登录页同用 /captchaImage，由接口动态返回该应用是否开启验证码（游客无登录态，须显式带 X-App-Id）
const getCode = async () => {
  try {
    const resp = await fetch(apiUrl('/captchaImage'), { headers: { 'X-App-Id': appId || '_MAIN_' } });
    const json = await resp.json();
    if (json.code === 200) {
      captchaEnabled.value = json.captchaEnabled === undefined ? true : json.captchaEnabled;
      if (captchaEnabled.value) {
        codeImg.value = 'data:image/gif;base64,' + json.img;
        loginForm.uuid = json.uuid;
        loginForm.code = '';
      }
    } else {
      captchaEnabled.value = false;
    }
  } catch (e) {
    // 验证码服务不可用时按未开启处理，仅校验账号密码
    captchaEnabled.value = false;
  }
};

// 打开弹窗时拉取最新验证码并清理上次校验痕迹（关闭再打开时旧验证码已失效）
watch(showLogin, (visible) => {
  if (!visible) return
  if (loginRef.value) loginRef.value.clearValidate();
  getCode();
});

// 退出
const handleLogout = () => {
  if (!userStore) return
  userStore.logOut().then((appId2) => {
    const app = appId2 || appId;
    ElMessage.success('已退出登录');
    isLoggedIn.value = false;
    nickName.value = '';
    location.href = '/app/' + app + '/portal';
  });
};

// 读 sys.visitor.* 配置（匿名 config 接口）
const loadSiteConfig = async () => {
  const keys = [
    ['sys.visitor.siteName', 'siteName'],
    ['sys.visitor.logo', 'logo'],
    ['sys.visitor.bannerTitle', 'bannerTitle'],
    ['sys.visitor.bannerSubtitle', 'bannerSubtitle']
  ];
  const tasks = keys.map(async ([key, field]) => {
    try {
      // 必须带 X-App-Id（游客无登录态时后端按默认库查不到应用配置），
      const resp = await fetch(apiUrl('/system/config/configKey/' + key), { headers: { 'X-App-Id': appId } });
      const json = await resp.json();
      if (json.code === 200 && json.msg && json.msg !== 'false') siteConf[field] = json.msg;
    } catch (e) { /* 配置缺失时使用默认文案 */ }
  });
  await Promise.all(tasks);
};

// 拉取游客端可见菜单（匿名 getGuestRouters）
const loadGuestMenus = async () => {
  try {
    const resp = await fetch(apiUrl('/getGuestRouters'));
    const json = await resp.json();
    const routers = (json && json.data) || [];
    const items = [];
    const walk = (list) => {
      list.forEach(r => {
        const meta = r.meta || {};
        const label = meta.title || r.name || '';
        if (!label) return
        const children = (r.children || []).filter(c => !(c.meta && c.meta.hidden));
        if (children.length) {
          walk(children);
        } else if (r.component && r.component !== 'Layout') {
          // 叶子可点击菜单
          items.push({ label: label, icon: 'fa-solid fa-circle', path: r.path });
        }
      });
    };
    walk(routers);
    navItems.value = items;
    navMode.value = items.length ? 'menu' : 'none';
  } catch (e) {
    navMode.value = 'none';
  }
};

// 拉取内容发布一级栏目：与首页 visitor_home_v01 同源（visitor_lc_nrfb_cats 读栏目元数据 options，逗号分隔栏目名）
const loadNrfbCategories = async () => {
  try {
    const resp = await fetch(apiUrl('/api/lc/data-service/visitor_lc_nrfb_cats'), { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-App-Id': appId }, body: '{}' });
    const json = await resp.json();
    const data = json && (json.data !== undefined ? json.data : json);
    const list = Array.isArray(data) ? data : ((data && data.rows) || []);
    const first = list && list[0];
    const options = String(first && first.options != null ? first.options : '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
    nrfbCategories.value = options.map(name => ({ id: name, name: name }));
  } catch (e) {
    nrfbCategories.value = [];
  }
};

onMounted(async () => {
  // 恢复登录态（token 已存在时展示昵称）
  if (userStore && userStore.token) {
    isLoggedIn.value = true;
    try {
      if (!userStore.nickName) await userStore.getInfo();
      nickName.value = userStore.nickName || userStore.name || '';
    } catch (e) { /* 令牌失效则保持未登录展示 */ }
  }
  await Promise.all([loadSiteConfig(), loadGuestMenus(), loadNrfbCategories()]);
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", {
          class: "navbar-left",
          onClick: goHome
        }, [
          createElementVNode("span", _hoisted_4, [
            (siteConf.logo)
              ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: siteConf.logo,
                  alt: "logo",
                  class: "logo-img"
                }, null, 8, _hoisted_5))
              : (openBlock(), createElementBlock("i", _hoisted_6))
          ]),
          createElementVNode("span", _hoisted_7, toDisplayString(siteConf.siteName || ''), 1)
        ]),
        createElementVNode("nav", _hoisted_8, [
          createElementVNode("div", {
            class: "nav-item",
            onMouseenter: _cache[0] || (_cache[0] = $event => (showDropdown('home'))),
            onMouseleave: hideDropdown
          }, [
            createElementVNode("span", {
              class: "nav-label",
              onClick: goHome
            }, [...(_cache[10] || (_cache[10] = [
              createElementVNode("i", { class: "fa-solid fa-house" }, null, -1),
              createTextVNode(" 首页 ", -1)
            ]))])
          ], 32),
          (navMode.value === 'menu')
            ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "nav-item",
                onMouseenter: _cache[1] || (_cache[1] = $event => (showDropdown('pub'))),
                onMouseleave: hideDropdown
              }, [
                _cache[12] || (_cache[12] = createElementVNode("span", { class: "nav-label" }, [
                  createElementVNode("i", { class: "fa-solid fa-folder-open" }),
                  createTextVNode(" 内容发布 "),
                  createElementVNode("i", { class: "fa-solid fa-chevron-down nav-arrow" })
                ], -1)),
                createElementVNode("div", {
                  class: normalizeClass(["dropdown-panel", { 'dropdown-visible': dropdownKey.value === 'pub' }])
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(nrfbCategories.value, (cat, ci) => {
                    return (openBlock(), createElementBlock("div", {
                      class: "dropdown-item",
                      key: ci,
                      onClick: $event => (goCategory(cat))
                    }, [
                      _cache[11] || (_cache[11] = createElementVNode("i", { class: "fa-solid fa-circle" }, null, -1)),
                      createTextVNode(" " + toDisplayString(cat.name), 1)
                    ], 8, _hoisted_9))
                  }), 128))
                ], 2)
              ], 32))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(showNavItems.value, (menu, mi) => {
            return (openBlock(), createElementBlock("div", {
              class: "nav-item",
              key: 'n' + mi,
              onMouseenter: $event => (showDropdown('m' + mi)),
              onMouseleave: hideDropdown
            }, [
              createElementVNode("span", {
                class: "nav-label",
                onClick: $event => (goGuestMenu(menu))
              }, [
                createElementVNode("i", {
                  class: normalizeClass(menu.icon)
                }, null, 2),
                createTextVNode(" " + toDisplayString(menu.label) + " ", 1),
                (menu.children && menu.children.length)
                  ? (openBlock(), createElementBlock("i", _hoisted_12))
                  : createCommentVNode("", true)
              ], 8, _hoisted_11),
              (menu.children && menu.children.length)
                ? (openBlock(), createElementBlock("div", {
                    key: 0,
                    class: normalizeClass(["dropdown-panel", { 'dropdown-visible': dropdownKey.value === 'm' + mi }])
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(menu.children, (sub, si) => {
                      return (openBlock(), createElementBlock("div", {
                        class: "dropdown-item",
                        key: si,
                        onClick: $event => (goGuestMenu(sub))
                      }, [
                        createElementVNode("i", {
                          class: normalizeClass(sub.icon)
                        }, null, 2),
                        createTextVNode(" " + toDisplayString(sub.label), 1)
                      ], 8, _hoisted_13))
                    }), 128))
                  ], 2))
                : createCommentVNode("", true)
            ], 40, _hoisted_10))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_14, [
          (!isLoggedIn.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("button", {
                  class: "btn-login",
                  onClick: _cache[2] || (_cache[2] = $event => (showLogin.value = true))
                }, [...(_cache[13] || (_cache[13] = [
                  createElementVNode("i", { class: "fa-solid fa-sign-in-alt" }, null, -1),
                  createTextVNode(" 登录 ", -1)
                ]))]),
                createElementVNode("button", {
                  class: "btn-register",
                  onClick: goRegister
                }, [...(_cache[14] || (_cache[14] = [
                  createElementVNode("i", { class: "fa-solid fa-user-plus" }, null, -1),
                  createTextVNode(" 注册 ", -1)
                ]))])
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("span", _hoisted_15, [
                  _cache[15] || (_cache[15] = createElementVNode("i", { class: "fa-solid fa-circle-user" }, null, -1)),
                  createTextVNode(" " + toDisplayString(nickName.value || '用户'), 1)
                ]),
                createElementVNode("button", {
                  class: "btn-login",
                  onClick: goUserCenter
                }, [...(_cache[16] || (_cache[16] = [
                  createElementVNode("i", { class: "fa-solid fa-user" }, null, -1),
                  createTextVNode(" 个人中心 ", -1)
                ]))]),
                createElementVNode("button", {
                  class: "btn-register",
                  onClick: handleLogout
                }, [...(_cache[17] || (_cache[17] = [
                  createElementVNode("i", { class: "fa-solid fa-right-from-bracket" }, null, -1),
                  createTextVNode(" 退出 ", -1)
                ]))])
              ], 64))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_16, [
      _cache[20] || (_cache[20] = createElementVNode("div", { class: "hero-bg-grid" }, null, -1)),
      (openBlock(), createElementBlock(Fragment, null, renderList(14, (i) => {
        return createElementVNode("div", {
          class: "hero-particles",
          key: 'p' + i,
          style: normalizeStyle(getParticleStyle())
        }, null, 4)
      }), 64)),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("h1", _hoisted_18, toDisplayString(siteConf.bannerTitle || '在线学习考试系统'), 1),
        createElementVNode("p", _hoisted_19, toDisplayString(siteConf.bannerSubtitle || '企业培训与考试一体化解决方案'), 1),
        (bannerCats.value.length >= 2)
          ? (openBlock(), createElementBlock("div", _hoisted_20, [
              createElementVNode("button", {
                class: "btn-hero-primary",
                onClick: _cache[3] || (_cache[3] = $event => (goCategory(bannerCats.value[0])))
              }, [
                _cache[18] || (_cache[18] = createElementVNode("i", { class: "fa-solid fa-book-open" }, null, -1)),
                createTextVNode(" " + toDisplayString(bannerCats.value[0].name), 1)
              ]),
              createElementVNode("button", {
                class: "btn-hero-secondary",
                onClick: _cache[4] || (_cache[4] = $event => (goCategory(bannerCats.value[1])))
              }, [
                _cache[19] || (_cache[19] = createElementVNode("i", { class: "fa-solid fa-pen-to-square" }, null, -1)),
                createTextVNode(" " + toDisplayString(bannerCats.value[1].name), 1)
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _cache[21] || (_cache[21] = createStaticVNode("<div class=\"hero-right\" data-v-b0751db1><div class=\"tech-animation\" data-v-b0751db1><div class=\"orbit orbit-1\" data-v-b0751db1></div><div class=\"orbit orbit-2\" data-v-b0751db1></div><div class=\"orbit orbit-3\" data-v-b0751db1></div><div class=\"core-sphere\" data-v-b0751db1><i class=\"fa-solid fa-brain\" data-v-b0751db1></i></div><div class=\"data-ring ring-a\" data-v-b0751db1></div><div class=\"data-ring ring-b\" data-v-b0751db1></div><div class=\"floating-dot dot-1\" data-v-b0751db1></div><div class=\"floating-dot dot-2\" data-v-b0751db1></div><div class=\"floating-dot dot-3\" data-v-b0751db1></div><div class=\"floating-dot dot-4\" data-v-b0751db1></div><div class=\"neon-line line-1\" data-v-b0751db1></div><div class=\"neon-line line-2\" data-v-b0751db1></div></div></div>", 1))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: showLogin.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((showLogin).value = $event)),
      title: "用户登录",
      width: "400px",
      "close-on-click-modal": false,
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createVNode(_component_el_form, {
          ref_key: "loginRef",
          ref: loginRef,
          model: loginForm,
          rules: loginRules,
          "label-position": "top",
          class: "dialog-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              prop: "username",
              label: "账号"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: loginForm.username,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((loginForm.username) = $event)),
                  placeholder: "请输入账号",
                  clearable: "",
                  onKeyup: withKeys(handleLogin, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              prop: "password",
              label: "密码"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: loginForm.password,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((loginForm.password) = $event)),
                  type: "password",
                  placeholder: "请输入密码",
                  "show-password": "",
                  onKeyup: withKeys(handleLogin, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            (captchaEnabled.value)
              ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 0,
                  prop: "code",
                  label: "验证码"
                }, {
                  default: withCtx(() => [
                    createElementVNode("div", _hoisted_21, [
                      createVNode(_component_el_input, {
                        modelValue: loginForm.code,
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((loginForm.code) = $event)),
                        placeholder: "请输入验证码",
                        onKeyup: withKeys(handleLogin, ["enter"])
                      }, null, 8, ["modelValue"]),
                      createElementVNode("div", {
                        class: "captcha-img",
                        onClick: getCode,
                        title: "点击刷新验证码"
                      }, [
                        createElementVNode("img", {
                          src: codeImg.value,
                          alt: "验证码"
                        }, null, 8, _hoisted_22)
                      ])
                    ])
                  ]),
                  _: 1
                }))
              : createCommentVNode("", true),
            createElementVNode("div", _hoisted_23, [
              createVNode(_component_el_button, {
                onClick: _cache[8] || (_cache[8] = $event => (showLogin.value = false))
              }, {
                default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                  createTextVNode("取消", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                loading: loginLoading.value,
                onClick: handleLogin
              }, {
                default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                  createTextVNode("登录", -1)
                ]))]),
                _: 1
              }, 8, ["loading"])
            ])
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b0751db1"]]);

export { Page, Page as default };
