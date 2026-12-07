const { reactive, ref, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeClass, createCommentVNode, withKeys, createBlock  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-header" };
const _hoisted_2 = { class: "m-navbar" };
const _hoisted_3 = { class: "m-navbar-inner" };
const _hoisted_4 = { class: "m-logo" };
const _hoisted_5 = ["src"];
const _hoisted_6 = {
  key: 1,
  class: "fa-solid fa-graduation-cap"
};
const _hoisted_7 = { class: "m-site-name" };
const _hoisted_8 = { class: "m-navbar-actions" };
const _hoisted_9 = { class: "m-btn-text" };
const _hoisted_10 = { class: "m-drawer" };
const _hoisted_11 = { class: "m-drawer-head" };
const _hoisted_12 = { class: "m-drawer-body" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "m-drawer-foot" };
const _hoisted_16 = { class: "m-foot-nick" };
const _hoisted_17 = { class: "m-captcha" };
const _hoisted_18 = ["src"];
const _hoisted_19 = { class: "m-form-actions" };
const LIST_ROUTE = '/dynamic/lc_nrfb/visitor-list';   // 内容发布游客端栏目列表页（与首页模板「更多」入口一致）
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

// 站点配置（sys.visitor.*，由管理端「基础配置」页维护）
const siteConf = reactive({ siteName: '', logo: '', bannerTitle: '', bannerSubtitle: '' });

// 登录态（登录组件复用宿主全局 store）
const userStore = window.__HC_STORES__ && window.__HC_STORES__.user;
const isLoggedIn = ref(false);
const nickName = ref('');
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

// 应用标识：登录态由 authGuard 写入 sessionStorage；游客首次进入无此值，改从路由 /app/{appKey} 提取
const appId = (() => {
  const bound = sessionStorage.getItem('App-Id');
  if (bound) return bound
  const m = route.path.match(/^\/app\/([^/]+)/);
  return (m && m[1]) || null
})();
const pageRoot = computed(() => {
  const idx = route.path.indexOf('/dynamic/');
  return idx > 0 ? route.path.slice(0, idx) : '/app/' + appId + '/portal'
});

// 抽屉菜单
const drawerVisible = ref(false);
// 导航数据：游客可见菜单 + 内容发布栏目（与电脑端头部取数完全一致）
const navItems = ref([]);
const nrfbCategories = ref([]);

// ---- 基础工具 ----
const apiUrl = (path) => (window.__HC_API_URL__ ? window.__HC_API_URL__(path) : path);

// 返回门户首页（/app/{appId}/portal 渲染手机端首页模板 visitor_home_m01）
// 移动端内容页路径为 …/portal/mobile/dynamic/…，pageRoot 会带上 /mobile 内容层，首页地址须去掉该层
const goHome = () => {
  drawerVisible.value = false;
  router.push(pageRoot.value.replace(/\/mobile$/, '') || '/portal');
};

// 注册入口：跳门户注册（若系统开启注册）
const goRegister = () => {
  // drawerVisible.value = false
  // router.push(`/app/${appId}/portal/register`)
};

// 已登录用户：个人中心
const goUserCenter = () => {
  drawerVisible.value = false;
  router.push(`/app/${appId}/user-mode`);
};

// 栏目点击：进入内容发布栏目列表页（visitor-list，category_id=栏目名，与首页模板「更多」跳转一致）
const goCategory = (cat) => {
  if (!cat) return
  if (cat.target) cat = cat.target;
  const name = cat.name || cat.node_name || cat.label || '';
  if (!name) return
  drawerVisible.value = false;
  router.push({ path: pageRoot.value + LIST_ROUTE, query: { category_id: name } });
};

// 游客菜单项点击：跳转其注册路径
const goGuestMenu = (menu) => {
  if (menu.isPub || menu.isCat) { goCategory(menu); return }
  if (menu.target && menu.target.route_path) menu = menu.target;
  const path = menu.path || '';
  if (!path) return
  let relativePath = path.startsWith('/') ? path.slice(1) : path;
  drawerVisible.value = false;
  router.push(`/app/${appId}/portal/${relativePath}`);
};

// 顶栏头像按钮：已登录进个人中心，未登录打开登录弹窗
const handleUserClick = () => {
  if (isLoggedIn.value) {
    goUserCenter();
  } else {
    openLogin();
  }
};

const openLogin = () => {
  drawerVisible.value = false;
  showLogin.value = true;
};

// 登录（与电脑端头部模板一致：表单校验通过后携带验证码提交，失败静默刷新验证码）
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
    drawerVisible.value = false;
    location.href = '/app/' + app + '/portal';
  });
};

// 读 sys.visitor.* 配置（匿名 config 接口，须带 X-App-Id）
const loadSiteConfig = async () => {
  const keys = [
    ['sys.visitor.siteName', 'siteName'],
    ['sys.visitor.logo', 'logo'],
    ['sys.visitor.bannerTitle', 'bannerTitle'],
    ['sys.visitor.bannerSubtitle', 'bannerSubtitle']
  ];
  const tasks = keys.map(async ([key, field]) => {
    try {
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
          items.push({ label: label, icon: 'fa-solid fa-circle m-dot', path: r.path });
        }
      });
    };
    walk(routers);
    navItems.value = items;
  } catch (e) {
    navItems.value = [];
  }
};

// 拉取内容发布一级栏目：与首页模板同源（visitor_lc_nrfb_cats 读栏目元数据 options，逗号分隔栏目名）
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
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", {
          class: "m-brand",
          onClick: goHome
        }, [
          createElementVNode("span", _hoisted_4, [
            (siteConf.logo)
              ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: siteConf.logo,
                  alt: "logo",
                  class: "m-logo-img"
                }, null, 8, _hoisted_5))
              : (openBlock(), createElementBlock("i", _hoisted_6))
          ]),
          createElementVNode("span", _hoisted_7, toDisplayString(siteConf.siteName || '在线学习'), 1)
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("button", {
            class: "m-icon-btn",
            onClick: handleUserClick
          }, [
            _cache[8] || (_cache[8] = createElementVNode("i", { class: "fa-solid fa-circle-user" }, null, -1)),
            createElementVNode("span", _hoisted_9, toDisplayString(isLoggedIn.value ? (nickName.value || '我的') : '登录'), 1)
          ]),
          createElementVNode("button", {
            class: "m-icon-btn m-menu-btn",
            onClick: _cache[0] || (_cache[0] = $event => (drawerVisible.value = true))
          }, [...(_cache[9] || (_cache[9] = [
            createElementVNode("i", { class: "fa-solid fa-bars" }, null, -1)
          ]))])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerVisible.value,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((drawerVisible).value = $event)),
      direction: "rtl",
      size: "78%",
      "with-header": false,
      "append-to-body": "",
      class: "m-drawer-wrap"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "m-drawer-title" }, [
              createElementVNode("i", { class: "fa-solid fa-compass" }),
              createTextVNode(" 导航菜单")
            ], -1)),
            createElementVNode("i", {
              class: "fa-solid fa-xmark m-drawer-close",
              onClick: _cache[1] || (_cache[1] = $event => (drawerVisible.value = false))
            })
          ]),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("div", {
              class: "m-drawer-item m-drawer-home",
              onClick: goHome
            }, [...(_cache[11] || (_cache[11] = [
              createElementVNode("i", { class: "fa-solid fa-house" }, null, -1),
              createElementVNode("span", null, "首页", -1)
            ]))]),
            (navItems.value.length)
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  _cache[12] || (_cache[12] = createElementVNode("div", { class: "m-drawer-group" }, [
                    createElementVNode("i", { class: "fa-solid fa-bars-staggered" }),
                    createTextVNode(" 快捷入口")
                  ], -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(navItems.value, (menu, mi) => {
                    return (openBlock(), createElementBlock("div", {
                      class: "m-drawer-item",
                      key: 'n' + mi,
                      onClick: $event => (goGuestMenu(menu))
                    }, [
                      createElementVNode("i", {
                        class: normalizeClass(menu.icon)
                      }, null, 2),
                      createElementVNode("span", null, toDisplayString(menu.label), 1)
                    ], 8, _hoisted_13))
                  }), 128))
                ], 64))
              : createCommentVNode("", true),
            (nrfbCategories.value.length)
              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  _cache[14] || (_cache[14] = createElementVNode("div", { class: "m-drawer-group" }, [
                    createElementVNode("i", { class: "fa-solid fa-folder-open" }),
                    createTextVNode(" 内容发布")
                  ], -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(nrfbCategories.value, (cat, ci) => {
                    return (openBlock(), createElementBlock("div", {
                      class: "m-drawer-item",
                      key: 'c' + ci,
                      onClick: $event => (goCategory(cat))
                    }, [
                      _cache[13] || (_cache[13] = createElementVNode("i", { class: "fa-solid fa-circle m-dot" }, null, -1)),
                      createElementVNode("span", null, toDisplayString(cat.name), 1)
                    ], 8, _hoisted_14))
                  }), 128))
                ], 64))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_15, [
            (!isLoggedIn.value)
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createElementVNode("button", {
                    class: "m-foot-btn primary",
                    onClick: openLogin
                  }, [...(_cache[15] || (_cache[15] = [
                    createElementVNode("i", { class: "fa-solid fa-sign-in-alt" }, null, -1),
                    createTextVNode(" 登录 ", -1)
                  ]))]),
                  createElementVNode("button", {
                    class: "m-foot-btn",
                    onClick: goRegister
                  }, [...(_cache[16] || (_cache[16] = [
                    createElementVNode("i", { class: "fa-solid fa-user-plus" }, null, -1),
                    createTextVNode(" 注册 ", -1)
                  ]))])
                ], 64))
              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createElementVNode("span", _hoisted_16, [
                    _cache[17] || (_cache[17] = createElementVNode("i", { class: "fa-solid fa-circle-user" }, null, -1)),
                    createTextVNode(" " + toDisplayString(nickName.value || '用户'), 1)
                  ]),
                  createElementVNode("button", {
                    class: "m-foot-btn",
                    onClick: goUserCenter
                  }, [...(_cache[18] || (_cache[18] = [
                    createElementVNode("i", { class: "fa-solid fa-user" }, null, -1),
                    createTextVNode(" 个人中心 ", -1)
                  ]))]),
                  createElementVNode("button", {
                    class: "m-foot-btn",
                    onClick: handleLogout
                  }, [...(_cache[19] || (_cache[19] = [
                    createElementVNode("i", { class: "fa-solid fa-right-from-bracket" }, null, -1),
                    createTextVNode(" 退出 ", -1)
                  ]))])
                ], 64))
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: showLogin.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((showLogin).value = $event)),
      title: "用户登录",
      width: "88%",
      "close-on-click-modal": false,
      "append-to-body": "",
      class: "m-login-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_form, {
          ref_key: "loginRef",
          ref: loginRef,
          model: loginForm,
          rules: loginRules,
          "label-position": "top"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              prop: "username",
              label: "账号"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: loginForm.username,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((loginForm.username) = $event)),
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
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((loginForm.password) = $event)),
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
                    createElementVNode("div", _hoisted_17, [
                      createVNode(_component_el_input, {
                        modelValue: loginForm.code,
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((loginForm.code) = $event)),
                        placeholder: "请输入验证码",
                        onKeyup: withKeys(handleLogin, ["enter"])
                      }, null, 8, ["modelValue"]),
                      createElementVNode("div", {
                        class: "m-captcha-img",
                        onClick: getCode,
                        title: "点击刷新验证码"
                      }, [
                        createElementVNode("img", {
                          src: codeImg.value,
                          alt: "验证码"
                        }, null, 8, _hoisted_18)
                      ])
                    ])
                  ]),
                  _: 1
                }))
              : createCommentVNode("", true),
            createElementVNode("div", _hoisted_19, [
              createVNode(_component_el_button, {
                onClick: _cache[6] || (_cache[6] = $event => (showLogin.value = false))
              }, {
                default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                  createTextVNode("取消", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                loading: loginLoading.value,
                onClick: handleLogin
              }, {
                default: withCtx(() => [...(_cache[21] || (_cache[21] = [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-cbf59450"]]);

export { Page, Page as default };
