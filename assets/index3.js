import {
  e as I,
  r as m,
  E as v,
  i as s,
  j as t,
  f as a,
  m as p,
  v as h,
  y as i,
  x as r,
  F as x,
  k as z,
  u as d,
  g as n,
  D as b,
  z as U,
  I as S,
} from "./index.js";
const $ =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/agent-mobile.svg",
  V =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Agentfunctions_personalities.svg",
  B =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Agentfunctions_personalities-zh.svg",
  w =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOBAMAAADtZjDiAAAAFVBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAASAQCkAAAABnRSTlMAf9/Pt7MIDNJ0AAAAPklEQVQI12NgYE4DAQTNoqSkBqRBQAxCMwLFIVyhNDA3kSkNzBUA0iAuA5AGcYE0mMvAagzmgjUBuWBDIFwA5wUOohOlGzAAAAAASUVORK5CYII=",
  j =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/HotTopicSummaryPicks.svg",
  D =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/HotTopicSummaryPicks-zh.svg",
  E = "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Frame.png",
  T =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Analysis-mobile.svg",
  M =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/TokenValue_SecurityAnalysis.svg",
  C =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/TokenValue_SecurityAnalysis-zh.svg",
  F = "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Frame-1.png",
  N = "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Mask-1.png",
  O = "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Mask-2.png",
  Q = { class: "film" },
  R = { class: "overflow-hidden flex justify-center" },
  L = { class: "text-5xl font-segoe-lb" },
  P = { key: 0, class: "mobile w-[20rem]", src: $ },
  G = { key: 1, class: "pc pad", src: V },
  Y = { src: B },
  q = { class: "font-segoe-sb text-[1.5rem] text-white mt-4" },
  H = {
    class:
      "grid w-full max-w-pc-body grid-cols-2 mt-12 gap-6 mobile:grid-cols-1",
  },
  K = { class: "flex flex-col items-center" },
  J = { class: "relative flex justify-center overflow-hidden" },
  W = ["src"],
  Z = { class: "pc absolute bottom-5" },
  X = t("img", { src: w, class: "absolute right-2 top-2" }, null, -1),
  tt = { class: "mobile absolute bottom-5" },
  et = t("img", { src: w, class: "w-3 absolute right-2 top-2" }, null, -1),
  st = { class: "font-segoe-lb text-4xl text-white mt-6" },
  at = { class: "font-segoe-lb text-4xl text-white" },
  nt = { class: "px-10 font-segoe-sb text-white mt-6 mb-16" },
  ot = {
    class: "font-segoe-lb text-center text-5xl relative md:whitespace-nowrap",
  },
  it = { src: j },
  rt = { src: D },
  ct = {
    class:
      "text-white text-[1.5rem] mt-5 font-segoe-sb text-center md:whitespace-nowrap",
  },
  lt = { class: "py-12 section-container" },
  _t = {
    class:
      "flex flex-col mobile:items-center pc:flex-row max-w-pc-body justify-between rounded-[1.25rem] bg-[rgba(255,255,255,0.1)]",
  },
  mt = {
    class:
      "w-[28.5625rem] h-[21.8125rem] shrink-0 bottom-0 relative self-center",
  },
  pt = {
    src: E,
    alt: "",
    class:
      "absolute pc:right-0 bottom-0 m-auto -right-0 w-[37.5625rem] h-[21.8125rem]",
  },
  ht = {
    class:
      "flex-col px-8 py-10 mobile:px-12 justify-center items-center flex pc:items-start",
  },
  dt = {
    class: "text-[2rem] text-white font-segoe-lb text-center pc:text-left",
  },
  ut = {
    class: "text-white text-lg mt-5 font-segoe-sb text-center pc:text-left",
  },
  gt = {
    class: "font-segoe-lb text-center text-5xl relative md:whitespace-nowrap",
  },
  ft = { key: 0, class: "mobile", src: T },
  At = { key: 1, class: "pc pad", src: M },
  vt = { src: C },
  xt = {
    class:
      "text-white text-[1.5rem] mt-5 font-segoe-sb text-center md:whitespace-nowrap",
  },
  bt = { class: "py-12 section-container" },
  wt = {
    class:
      "flex flex-col mobile:items-center pc:flex-row max-w-pc-body justify-between rounded-[1.25rem] bg-[rgba(255,255,255,0.1)]",
  },
  yt = {
    class:
      "flex-col px-8 py-10 mobile:px-12 justify-center items-center flex pc:items-start",
  },
  kt = {
    class: "text-[2rem] text-white font-segoe-lb text-center pc:text-left",
  },
  It = {
    class: "text-white text-lg mt-5 font-segoe-sb text-center pc:text-left",
  },
  zt = {
    class:
      "w-[28.5625rem] h-[21.8125rem] shrink-0 bottom-0 relative self-center",
  },
  Ut = {
    src: F,
    alt: "",
    class:
      "absolute pc:right-0 bottom-0 m-auto -right-0 w-[37.5625rem] h-[21.8125rem]",
  },
  St = t(
    "div",
    {
      class: "h-[1px] mx-4",
      style: { background: "rgba(255, 255, 255, 0.1)" },
    },
    null,
    -1
  ),
  Bt = I({
    __name: "index",
    setup($t) {
      S();
      const g = m(null),
        f = m(null),
        A = m(null),
        u = { agent: g, curated: f, valuation: A },
        c = m(localStorage.getItem("locale") || "en");
      v.on("setLocale", (e) => {
        c.value = e;
      });
      const y = (e) => {
        var _, o, l;
        e == "agent"
          ? (_ = u.agent.value) == null ||
            _.scrollIntoView({ behavior: "smooth", block: "start" })
          : e == "curated"
          ? (o = u.curated.value) == null ||
            o.scrollIntoView({ behavior: "smooth", block: "start" })
          : e == "valuation" &&
            ((l = u.valuation.value) == null ||
              l.scrollIntoView({ behavior: "smooth", block: "start" }));
      };
      return (
        v.on("locate", (e) => {
          y(e);
        }),
        (e, _) => {
          const o = U("animate-onscroll");
          return (
            n(),
            s(
              x,
              null,
              [
                t("div", Q, [
                  t("div", R, [
                    t(
                      "section",
                      {
                        ref_key: "agent",
                        ref: g,
                        class:
                          "bg-primary-2 text-center py-28 px-8 flex flex-col items-center",
                      },
                      [
                        a(
                          (n(),
                          s("h1", L, [
                            c.value === "en" ? (n(), s("img", P)) : p("", !0),
                            c.value === "en" ? (n(), s("img", G)) : p("", !0),
                            a(t("img", Y, null, 512), [[h, c.value === "zh"]]),
                          ])),
                          [[o, "animate__animated animate__fadeInUp"]]
                        ),
                        a(
                          (n(), s("p", q, [i(r(e.$t("hisiren.content")), 1)])),
                          [[o, "animate__animated animate__fadeInUp"]]
                        ),
                        t("section", H, [
                          (n(!0),
                          s(
                            x,
                            null,
                            z(
                              [
                                {
                                  title: e.$t("hisiren.avatar_left"),
                                  titleA: e.$t("hisiren.avatar_left_title"),
                                  pic: d(N),
                                  tip: e.$t("hisiren.avatar_tips"),
                                },
                                {
                                  title: e.$t("hisiren.avatar_right"),
                                  titleA: e.$t("hisiren.avatar_right_title"),
                                  pic: d(O),
                                  tip: e.$t("hisiren.avatar_tipsA"),
                                },
                              ],
                              (l) =>
                                a(
                                  (n(),
                                  s(
                                    "div",
                                    {
                                      key: l.title,
                                      class:
                                        "bg-[rgba(255,255,255,0.1)] rounded-3xl flex flex-col justify-between",
                                    },
                                    [
                                      t("div", K, [
                                        t("div", J, [
                                          t(
                                            "img",
                                            {
                                              src: l.pic,
                                              class:
                                                "hover:scale-110 transition-all duration-500",
                                              alt: "",
                                            },
                                            null,
                                            8,
                                            W
                                          ),
                                          t("div", Z, [
                                            t(
                                              "div",
                                              {
                                                class:
                                                  "hover:scale-110 relative text-[1.5rem] font-segoe-lb button cursor-pointer",
                                                onClick:
                                                  _[0] ||
                                                  (_[0] = (k) =>
                                                    d(b)(
                                                      "https://siren-dapp.vercel.app/"
                                                    )),
                                              },
                                              [X, i(" Start ")]
                                            ),
                                          ]),
                                          t("div", tt, [
                                            t(
                                              "div",
                                              {
                                                class:
                                                  "hover:scale-110 relative text-[1.4rem] font-segoe-lb buttonA cursor-pointer",
                                                onClick:
                                                  _[1] ||
                                                  (_[1] = (k) =>
                                                    d(b)(
                                                      "https://siren-dapp.vercel.app/"
                                                    )),
                                              },
                                              [et, i(" Start ")]
                                            ),
                                          ]),
                                        ]),
                                        a(
                                          (n(),
                                          s("h1", st, [i(r(l.title), 1)])),
                                          [
                                            [
                                              o,
                                              "animate__animated animate__fadeInUp",
                                            ],
                                          ]
                                        ),
                                        a(
                                          (n(),
                                          s("h1", at, [i(r(l.titleA), 1)])),
                                          [
                                            [
                                              o,
                                              "animate__animated animate__fadeInUp",
                                            ],
                                          ]
                                        ),
                                        t("div", nt, r(l.tip), 1),
                                      ]),
                                    ]
                                  )),
                                  [[o, "animate__animated animate__fadeInUp"]]
                                )
                            ),
                            128
                          )),
                        ]),
                      ],
                      512
                    ),
                  ]),
                  t(
                    "section",
                    {
                      ref_key: "curated",
                      ref: f,
                      class:
                        "pc:pt-28 pt-20 bg-primary-1 p-8 section-container relative z-10",
                    },
                    [
                      a(
                        (n(),
                        s("h1", ot, [
                          a(t("img", it, null, 512), [[h, c.value === "en"]]),
                          a(t("img", rt, null, 512), [[h, c.value === "zh"]]),
                        ])),
                        [[o, "animate__animated animate__fadeInUp"]]
                      ),
                      a((n(), s("p", ct, [i(r(e.$t("hisiren.picks")), 1)])), [
                        [o, "animate__animated animate__fadeInUp"],
                      ]),
                      t("section", lt, [
                        t("div", _t, [
                          t("div", mt, [
                            a(t("img", pt, null, 512), [
                              [o, "animate__animated animate__fadeInUp"],
                            ]),
                          ]),
                          t("div", ht, [
                            a(
                              (n(),
                              s("h1", dt, [
                                i(r(e.$t("hisiren.make_content")), 1),
                              ])),
                              [[o, "animate__animated animate__fadeInUp"]]
                            ),
                            a(
                              (n(),
                              s("p", ut, [
                                i(r(e.$t("hisiren.wake_up_content")), 1),
                              ])),
                              [[o, "animate__animated animate__fadeInUp"]]
                            ),
                          ]),
                        ]),
                      ]),
                    ],
                    512
                  ),
                  t(
                    "section",
                    {
                      ref_key: "valuation",
                      ref: A,
                      class:
                        "pc:pt-28 pt-20 bg-primary-2 p-8 section-container relative z-10",
                    },
                    [
                      a(
                        (n(),
                        s("h1", gt, [
                          c.value === "en" ? (n(), s("img", ft)) : p("", !0),
                          c.value === "en" ? (n(), s("img", At)) : p("", !0),
                          a(t("img", vt, null, 512), [[h, c.value === "zh"]]),
                        ])),
                        [[o, "animate__animated animate__fadeInUp"]]
                      ),
                      a(
                        (n(),
                        s("p", xt, [i(r(e.$t("hisiren.make_content")), 1)])),
                        [[o, "animate__animated animate__fadeInUp"]]
                      ),
                      t("section", bt, [
                        t("div", wt, [
                          t("div", yt, [
                            a(
                              (n(),
                              s("h1", kt, [i(r(e.$t("hisiren.enter")), 1)])),
                              [[o, "animate__animated animate__fadeInUp"]]
                            ),
                            a(
                              (n(),
                              s("p", It, [
                                i(r(e.$t("hisiren.enter_content")), 1),
                              ])),
                              [[o, "animate__animated animate__fadeInUp"]]
                            ),
                          ]),
                          t("div", zt, [
                            a(t("img", Ut, null, 512), [
                              [o, "animate__animated animate__fadeInUp"],
                            ]),
                          ]),
                        ]),
                      ]),
                    ],
                    512
                  ),
                ]),
                St,
              ],
              64
            )
          );
        }
      );
    },
  });
export { Bt as default };
