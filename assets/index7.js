import {
  e as n,
  C as d,
  i as r,
  j as t,
  x as e,
  u as i,
  g as a,
  D as c,
} from "./index.js";
import { _ as f } from "./_plugin-vue_export-helper.js";
const _ = { class: "flex flex-col items-center mobile:px-6 pad:px-6" },
  x = {
    class: "text-5xl font-segoe-lb mt-[10rem]",
    style: {
      background:
        "linear-gradient(to right, #ffffff, #ffb7f7, #9bedff, #ffffff)",
      "-webkit-background-clip": "text",
      color: "transparent",
    },
  },
  g = {
    class:
      "w-[73rem] mobile:w-full pad:w-full mt-2 text-2xl font-segoe-sb text-white text-center",
  },
  p = {
    class:
      "w-[73rem] mt-12 px-8 pt-10 pb-12 mobile:w-full mobile:rounded-3xl pad:w-full rounded-[2.5rem]",
    style: { background: "rgba(255, 255, 255, 0.1)" },
  },
  b = { class: "text-white font-segoe-lb text-3xl mb-4" },
  h = { class: "text-2xl text-white font-segoe-sb" },
  m = { class: "text-2xl text-white font-segoe-sb mt-6" },
  u = {
    class:
      "w-[73rem] mt-12 px-8 pt-10 pb-12 mobile:w-full mobile:rounded-3xl pad:w-full rounded-[2.5rem]",
    style: { background: "rgba(255, 255, 255, 0.1)" },
  },
  v = { class: "text-white font-segoe-lb text-3xl mb-4" },
  w = { class: "text-2xl text-white font-segoe-sb" },
  k = { class: "text-white font-segoe-lb text-3xl mb-4 pt-10" },
  y = { class: "text-2xl text-white font-segoe-sb" },
  $ = n({
    __name: "index",
    setup(B) {
      const { t: o } = d();
      return (s, l) => (
        a(),
        r("div", _, [
          t("div", x, e(s.$t("hiring.title")), 1),
          t("div", g, e(s.$t("hiring.content")), 1),
          t("div", p, [
            t("div", b, "1. " + e(s.$t("hiring.title_A")), 1),
            t("div", h, [
              t("div", null, "1.1 " + e(i(o)("hiring.topic")), 1),
              t("div", null, e(i(o)("hiring.text")), 1),
            ]),
            t("div", m, [
              t("div", null, "1.2 " + e(i(o)("hiring.topicA")), 1),
              t("div", null, e(i(o)("hiring.textA")), 1),
            ]),
          ]),
          t("div", u, [
            t("div", v, "2. " + e(s.$t("hiring.title_B")), 1),
            t("div", w, [t("div", null, e(s.$t("hiring.content_A")), 1)]),
            t("div", k, "3. " + e(s.$t("hiring.title_C")), 1),
            t("div", y, [
              t("div", null, [
                t(
                  "a",
                  {
                    class: "link",
                    onClick:
                      l[0] ||
                      (l[0] = (A) =>
                        i(c)(
                          "https://docs.google.com/forms/d/e/1FAIpQLSflw7g94vKK5Rx3fBHFiOa6TOpMNUvzlHJb36jSsgvHzqXyyg/viewform"
                        )),
                  },
                  e(s.$t("hiring.content_B")),
                  1
                ),
              ]),
            ]),
          ]),
        ])
      );
    },
  });
const I = f($, [["__scopeId", "data-v-0ba1561e"]]);
export { I as default };
