var script = {
  data() {
    return {
      faith: {
        devotion: 0
      }
    }
  },
  methods: {
    startRandomizer() {
      anime({
        targets: this.faith,
        devotion: function() {
          return anime.random(0, 100)
        },
        duration: 1000,
        delay: 1000,
        round: 1,
        easing: 'easeInOutCubic',
        complete: () => {
          this.startRandomizer();
        }
      });
    }
  },
  mounted() {
    this.startRandomizer();
  }
};

function normalizeComponent(template, style, script, scopeId, isFunctionalTemplate, moduleIdentifier /* server only */, shadowMode, createInjector, createInjectorSSR, createInjectorShadow) {
    if (typeof shadowMode !== 'boolean') {
        createInjectorSSR = createInjector;
        createInjector = shadowMode;
        shadowMode = false;
    }
    // Vue.extend constructor export interop.
    const options = typeof script === 'function' ? script.options : script;
    // render functions
    if (template && template.render) {
        options.render = template.render;
        options.staticRenderFns = template.staticRenderFns;
        options._compiled = true;
        // functional template
        if (isFunctionalTemplate) {
            options.functional = true;
        }
    }
    // scopedId
    if (scopeId) {
        options._scopeId = scopeId;
    }
    let hook;
    if (moduleIdentifier) {
        // server build
        hook = function (context) {
            // 2.3 injection
            context =
                context || // cached call
                    (this.$vnode && this.$vnode.ssrContext) || // stateful
                    (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext); // functional
            // 2.2 with runInNewContext: true
            if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
                context = __VUE_SSR_CONTEXT__;
            }
            // inject component styles
            if (style) {
                style.call(this, createInjectorSSR(context));
            }
            // register component module identifier for async chunk inference
            if (context && context._registeredComponents) {
                context._registeredComponents.add(moduleIdentifier);
            }
        };
        // used by ssr in case component is cached and beforeCreate
        // never gets called
        options._ssrRegister = hook;
    }
    else if (style) {
        hook = shadowMode
            ? function (context) {
                style.call(this, createInjectorShadow(context, this.$root.$options.shadowRoot));
            }
            : function (context) {
                style.call(this, createInjector(context));
            };
    }
    if (hook) {
        if (options.functional) {
            // register for functional component in vue file
            const originalRender = options.render;
            options.render = function renderWithStyleInjection(h, context) {
                hook.call(context);
                return originalRender(h, context);
            };
        }
        else {
            // inject component registration as beforeCreate hook
            const existing = options.beforeCreate;
            options.beforeCreate = existing ? [].concat(existing, hook) : [hook];
        }
    }
    return script;
}

const isOldIE = typeof navigator !== 'undefined' &&
    /msie [6-9]\\b/.test(navigator.userAgent.toLowerCase());
function createInjector(context) {
    return (id, style) => addStyle(id, style);
}
let HEAD;
const styles = {};
function addStyle(id, css) {
    const group = isOldIE ? css.media || 'default' : id;
    const style = styles[group] || (styles[group] = { ids: new Set(), styles: [] });
    if (!style.ids.has(id)) {
        style.ids.add(id);
        let code = css.source;
        if (css.map) {
            // https://developer.chrome.com/devtools/docs/javascript-debugging
            // this makes source maps inside style tags work properly in Chrome
            code += '\n/*# sourceURL=' + css.map.sources[0] + ' */';
            // http://stackoverflow.com/a/26603875
            code +=
                '\n/*# sourceMappingURL=data:application/json;base64,' +
                    btoa(unescape(encodeURIComponent(JSON.stringify(css.map)))) +
                    ' */';
        }
        if (!style.element) {
            style.element = document.createElement('style');
            style.element.type = 'text/css';
            if (css.media)
                style.element.setAttribute('media', css.media);
            if (HEAD === undefined) {
                HEAD = document.head || document.getElementsByTagName('head')[0];
            }
            HEAD.appendChild(style.element);
        }
        if ('styleSheet' in style.element) {
            style.styles.push(code);
            style.element.styleSheet.cssText = style.styles
                .filter(Boolean)
                .join('\n');
        }
        else {
            const index = style.ids.size - 1;
            const textNode = document.createTextNode(code);
            const nodes = style.element.childNodes;
            if (nodes[index])
                style.element.removeChild(nodes[index]);
            if (nodes.length)
                style.element.insertBefore(textNode, nodes[index]);
            else
                style.element.appendChild(textNode);
        }
    }
}

/* script */
const __vue_script__ = script;

/* template */
var __vue_render__ = function() {
  var _vm = this;
  var _h = _vm.$createElement;
  var _c = _vm._self._c || _h;
  return _c("section", { staticClass: "flex items-center justify-center" }, [
    _vm._m(0),
    _vm._v(" "),
    _c(
      "div",
      {
        staticClass:
          "absolute origin-top text-white transform -rotate-90 -translate-x-1/2 translate-y-1/2 left-0 p-6 text-xl md:text-2xl lg:text-3xl"
      },
      [_vm._v("\n    FAITH\n  ")]
    ),
    _vm._v(" "),
    _c(
      "div",
      {
        staticClass:
          "absolute origin-top text-white transform rotate-90 translate-x-1/2 translate-y-1/2 right-0 p-6 text-xl md:text-2xl lg:text-3xl"
      },
      [_vm._v("\n    " + _vm._s(_vm.faith.devotion) + "\n  ")]
    ),
    _vm._v(" "),
    _c("div", {
      staticClass: "absolute w-full h-px transform -translate-y-1/2",
      style: {
        background: "#555555",
        top: "calc((" + _vm.faith.devotion + " / 100) * 50% + 25%)"
      }
    }),
    _vm._v(" "),
    _c(
      "div",
      {
        staticClass:
          "absolute bottom-0 p-6 md:p-8 lg:p-10 text-xl md:text-2xl lg:text-3xl text-white"
      },
      [
        _vm._v(
          "\n    You have " +
            _vm._s(_vm.faith.devotion) +
            "% faith in Hurts.\n  "
        )
      ]
    ),
    _vm._v(" "),
    _c("div", { staticClass: "relative", staticStyle: { height: "50%" } }, [
      _c("img", {
        staticClass: "block",
        staticStyle: { height: "100%" },
        attrs: {
          src: "https://assets.codepen.io/141041/faith-gray.png",
          alt: "Faith"
        }
      }),
      _vm._v(" "),
      _c(
        "div",
        {
          staticClass: "absolute devotion left-0 overflow-hidden top-0",
          style: { height: _vm.faith.devotion + "%" }
        },
        [
          _c("img", {
            attrs: { src: "https://assets.codepen.io/141041/faith-white.png" }
          })
        ]
      )
    ])
  ])
};
var __vue_staticRenderFns__ = [
  function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c("div", { staticClass: "absolute p-6 md:p-8 lg:p-10 top-0" }, [
      _c("img", {
        staticClass: "block h-4 md:h-6 lg:h-8",
        attrs: {
          src: "https://assets.codepen.io/141041/HURTS.png",
          alt: "Hurts"
        }
      })
    ])
  }
];
__vue_render__._withStripped = true;

  /* style */
  const __vue_inject_styles__ = function (inject) {
    if (!inject) return
    inject("data-v-d99c57be_0", { source: "\nhtml, body, section{\n  height: 100%;\n  width: 100%;\n}\nbody{\n  background: black;\n}\n", map: {"version":3,"sources":["/tmp/codepen/vuejs/src/pen.vue"],"names":[],"mappings":";AAwEA;EACA,YAAA;EACA,WAAA;AACA;AAEA;EACA,iBAAA;AACA","file":"pen.vue","sourcesContent":["<template>\n  <section class=\"flex items-center justify-center\">\n    <div class=\"absolute p-6 md:p-8 lg:p-10 top-0\">\n      <img src=\"https://assets.codepen.io/141041/HURTS.png\" alt=\"Hurts\" class=\"block h-4 md:h-6 lg:h-8\" />\n    </div>\n    \n    <div class=\"absolute origin-top text-white transform -rotate-90 -translate-x-1/2 translate-y-1/2 left-0 p-6 text-xl md:text-2xl lg:text-3xl\">\n      FAITH\n    </div>\n    \n    <div class=\"absolute origin-top text-white transform rotate-90 translate-x-1/2 translate-y-1/2 right-0 p-6 text-xl md:text-2xl lg:text-3xl\">\n      {{ faith.devotion }}\n    </div>\n    \n    <div class=\"absolute w-full h-px transform -translate-y-1/2\" :style=\"{ background: '#555555', top: `calc((${faith.devotion} / 100) * 50% + 25%)` }\"></div>\n    \n    <div class=\"absolute bottom-0 p-6 md:p-8 lg:p-10 text-xl md:text-2xl lg:text-3xl text-white\">\n      You have {{ faith.devotion }}% faith in Hurts.\n    </div>\n    \n    <div class=\"relative\" style=\"height:50%\">\n      <img src=\"https://assets.codepen.io/141041/faith-gray.png\" alt=\"Faith\" class=\"block\" style=\"height:100%\" />\n      \n      <div class=\"absolute devotion left-0 overflow-hidden top-0\" :style=\"{ height: `${faith.devotion}%` }\">\n        <img src=\"https://assets.codepen.io/141041/faith-white.png\"  />\n      </div>\n    </div>\n  </section>\n</template>\n\n<script>\nexport default {\n  data() {\n    return {\n      faith: {\n        devotion: 0\n      }\n    }\n  },\n  methods: {\n    startRandomizer() {\n      anime({\n        targets: this.faith,\n        devotion: function() {\n          return anime.random(0, 100)\n        },\n        duration: 1000,\n        delay: 1000,\n        round: 1,\n        easing: 'easeInOutCubic',\n        complete: () => {\n          this.startRandomizer()\n        }\n      })\n    }\n  },\n  mounted() {\n    this.startRandomizer()\n  }\n}\n</script>\n\n<style>\n  html, body, section{\n    height: 100%;\n    width: 100%;\n  }\n  \n  body{\n    background: black;\n  }\n</style>"]}, media: undefined });

  };
  /* scoped */
  const __vue_scope_id__ = undefined;
  /* module identifier */
  const __vue_module_identifier__ = undefined;
  /* functional template */
  const __vue_is_functional_template__ = false;
  /* style inject SSR */
  
  /* style inject shadow dom */
  

  
  const __vue_component__ = /*#__PURE__*/normalizeComponent(
    { render: __vue_render__, staticRenderFns: __vue_staticRenderFns__ },
    __vue_inject_styles__,
    __vue_script__,
    __vue_scope_id__,
    __vue_is_functional_template__,
    __vue_module_identifier__,
    false,
    createInjector,
    undefined,
    undefined
  );

export default __vue_component__;