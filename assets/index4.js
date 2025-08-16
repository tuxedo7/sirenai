import {
  e as k,
  r,
  E as z,
  a as b,
  i as A,
  j as e,
  f as t,
  v as o,
  F as f,
  k as C,
  g as p,
  u as _,
  D as K,
  x as h,
  z as E,
} from "./index.js";
const V =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Sirensnews.svg",
  B =
    "https://sirenai.s3.ap-northeast-1.amazonaws.com/assets/Sirensnews-zh.svg",
  m =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAABVpJREFUWEe1V21MU1cYfu5tSzsmEUYd5WMMELSCSoEuho8fDojZmMiPzR92LNPFRQebUCPRKdBe8QPnQitMg5mJbjL++GMRnSYGXYyiGPmeYhkKrFMoA4bGBVva3rucQlnByr04Of/a+5znec57znnP+1IQOHQ6gz9H4wOKozIBqAAuDKDkE9O5YQB9ANo4ir5OsexZhtE+FkJN8YGKyyoXi5xsMcuyuQMDf4ktlmE8efIUT5/+g/Fxu2u6VOoDX9/X8EagPxRBcgQFya0iEV3D0pyxrHT73dk0XmhAp9PJQPmXjY87Cru7e8Xd3X2w2x18fl3fJRIxohaHY+mSSKtUKq0GN/o1wzBWb5O9Gphc9fne3ofK9vZOwcIzBWQyH8THxyI8PMTkEIvf21/85R8zMc8ZKNl7JAkO5/mWljuK3t6HglbMB4qKCodKtcxCScRry0oLmj3x0wzs2/fd21abrbGhoVkxOEjO1asbCoUcqalqCycRp+0r2fbAzTxlYGLPA1qbm+8oe3rMr07ZgykyMgxq9UoTuNEE95n4z4DeaDCb+wtv3WqbF3E3qVq9EpGRod8yem0R+c9loGRvRZz9mb3p0qVrMqt1fF4NkBuSlfWug5OIlpUz2++7DOj0hu87Oro2d3X1zKu4mzw2NhpxcUtOMfrCTRTJcE6WHTh37rJM6D3nc5maqkZGejL2llV5hZIorFuX6aApahFVyhz5dOCR5VRDw7Tbwafh9btIRCM/7xNs2aLB1au3kJdf+kKelJREhIQF5VIk/C2tnZsf3H8uR8zJhK+vDIe/2Y3Vq1fhZmMr8vJKplK1NyKSG5KSlp8iBm7X199Qj44+mZOgJ1geGIDKSh3i45fBbO7Hhx99gbExr5l3alpgYADS05PbiIGhurrLcpvt5U4/WfnpHyugVC7G8PDf2KApRH//IO9ifHwkyMnJHKZ0eiN35swF3glkf51OdhqOkBw7Wobk5AQ4HE5s2boHjY2tvFxuwPr1WRBkgJzq4j352LnrEDo6TFMCe3bnQaPJcf2uPl6LqqofBIsT4KQBw9DZs/Vy99vujYHsb0Z6Csg2fbWNQUNDE9auTceh8p0uuMn0ABs0BbMeupm85KXMzs5wbUHrlSs3VSMjoy90T0JdValHWpraZeLosRrk5+W6ChHyW6MpgGmOSSwgYCEyM1OaiIGTzc2/bezp+XPW8JHDdrz6ABIT46bhTp/+GeWHqucUegKOjn4bCQmxJ6hSxvBx/8PBmhs3WnhJ/PxeR+1PRxAV9ZYLa7EM4f2sTXMKvVuEnKvg0KCNrlTMctxQXV29WEgqJne+ttaI0FAFdhQdwMWLV3mNzwSQVJydnWEV0XTw5GNkPHn37u8bOzvvCyILCQmCVvsZiooOCsLPBCmVUVixYukJRq/9fMKAriJ63O68d+HCr4Ki8FKqk5NkMinWrEmz0lL6nQP6ojseBYnhcF/fox23b3f8H37euatWqUiRamT0hVoCfq4ka2rqUL6qYnSmm8kHyHtJRsC7dBXREg7Xrl9vmpeiNCUlyeKg6eRyRku6KNfwWpZzdsf5trZOBV9u4I33JIAUo4mJyy0Qi2Yvy92EOp0hAhR10WzuV7a334PVahOqNQ1HrptKFYuIiDCTjWOzSQ04k4inNQs4aLPZtnZ19cpIqS4kTxABIhwTE4GYmEiHj4/YCO5xyZxaM0+Xu/WHl0sgLnA62dzBwWEZaVhGRh5jbOyZ6x0gg7wVfn4LsHDhAigUixAc/KaDpukacOx+xsuqPfl5u2OPbfHnaDqH4ti0ifYcEdPbc4r0cW0cxdVTLH4R2p7/C2/TK20f6NgoAAAAAElFTkSuQmCC",
  x =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAs1JREFUWEfNl9uLjWEUxn9PynFMRCiHDCIkREKGCzlGOUSm5NIf5VoRiSKHkQsjRjKZnCmHHAqZaMw4lZa9ZtY3fXvbe/Y3e+bbeWvf7O9913retda7nmeJjMvMRgNzgJnAVGACMDaO/wS+AV3AB+C1pN9ZTKvaJjNrBFYC84F3wFvgC/BVkjvGzMYFoOnALGAG8Ap4IMn3VlwVAZjZKGA1sBB4BDzMequI1hLAfw7kjqQ/5VCUBRC33g58BNqzOi51EJFZD0wBLkrqKd3zDwAz8/xuBTokPauWoizfzWwxsAK4Kulz+kwRADNrKDjeDdyQ5PkesWVmXhsbC2m9IKk7MTwAIHK+PwrnyYh5Thkys0XAcuBMUhNpAOuA8ZKu5eE8sWlmm4Bfkm77f30AzGwysKOA7qykHzkD8H5yqFAT5zwVCQDPTbekzjydp6KwCmiQdF3xZluAE7U+t6GCDp+HgeMOwBtNk6QrQzU0nP1m5k/9pQPw8HdJ8m5XtxW9YZoD2BvvvqhB5I3EzJw3NjiAI8DpvKu/TJt2Jj3oAI5KOpb3jcvZ7/P9PwDwFJxKuL1ekQimPOAR2AfclOTUW7cVrNvsALw3f5KUCwFVupGZLXWd4AAWAPMktdbt+v38s83VUtKK+9tiRiE5XKBF7T/Y0NPQI6ljuMaznDczV0eNktoSNnTluwc4mXcUovq9+15yxZwWJGuBMU6RWW5R6x4z2wx8l9Q+IEgiDS7DXZLdl/S0VgeDnQsCWlZWkgUIT8UuoC0nUdoMnE/L80qyfEuhJjpHqjeEGHUV1DqoLE9JJpfnO2PWu1UrU8Zzc7Hr1Hs5LccTX9VGszXepGI0e5z1hYRjz7WPZs8Lab07pNEsXUihmN1YU4xqPpw6b/QmkTEz5/ZJgKvr2TGgvgDulbt12n7V6TiVFpfTc2Py9VlvYsl43gu4qnoPvMkarb9khjMLCg/51wAAAABJRU5ErkJggg==",
  y = {
    class:
      "bg-primary-2 text-center py-28 pc:px-36 pad:px-36 px-8 flex flex-col items-center",
  },
  M = { class: "text-5xl font-segoe-lb" },
  O = { src: V },
  R = { src: B },
  D = {
    class:
      "flex items-center gap-16 text-white text-[1.5rem] font-segoe-lb mt-16",
  },
  U = { src: m },
  H = { src: x },
  W = e("span", null, "Latest", -1),
  J = { src: m },
  P = { src: x },
  q = e("span", null, "Older", -1),
  I = {
    class:
      "grid w-full max-w-pc-body grid-cols-3 mt-8 gap-5 pad:grid-cols-1 mobile:grid-cols-1",
  },
  N = ["onClick"],
  T = { class: "flex flex-col pc:px-4 pc:px-4 px-4 items-center" },
  Q = ["src"],
  Z = { class: "bg-[#121331] text-white py-1 px-4 rounded-[0.5rem] -mt-5" },
  j = { class: "font-segoe-sb text-white mt-6 mb-8" },
  G = e(
    "div",
    {
      class: "h-[1px] mx-4",
      style: { background: "rgba(255, 255, 255, 0.1)" },
    },
    null,
    -1
  ),
  F = k({
    __name: "index",
    setup(L) {
      const l = r(!0),
        c = r(!1),
        v = r("1"),
        d = r([]),
        i = r(localStorage.getItem("locale") || "en");
      z.on("setLocale", (a) => {
        i.value = a;
      });
      const g = (a) => {
          a == "1"
            ? ((l.value = !0), (c.value = !1))
            : a == "2" && ((l.value = !1), (c.value = !0)),
            d.value.reverse();
        },
        w = async (a) => {
          try {
            const n = await fetch(a);
            if (!n.ok) throw new Error("网络响应失败");
            const u = await n.json();
            v.value === "1" && (d.value = u.data.reverse());
          } catch (n) {
            console.error("获取 JSON 数据失败:", n);
          }
        };
      return (
        b(() => {
          w(
            "https://sirenai.s3.ap-northeast-1.amazonaws.com/news/newsData.json"
          );
        }),
        (a, n) => {
          const u = E("animate-onscroll");
          return (
            p(),
            A(
              f,
              null,
              [
                e("section", y, [
                  t(
                    (p(),
                    A("h1", M, [
                      t(e("img", O, null, 512), [[o, i.value === "en"]]),
                      t(e("img", R, null, 512), [[o, i.value === "zh"]]),
                    ])),
                    [[u, "animate__animated animate__fadeInUp"]]
                  ),
                  e("div", D, [
                    e(
                      "div",
                      {
                        class: "flex items-center gap-2",
                        onClick: n[0] || (n[0] = (s) => g("1")),
                      },
                      [
                        t(e("img", U, null, 512), [[o, l.value]]),
                        t(e("img", H, null, 512), [[o, !l.value]]),
                        W,
                      ]
                    ),
                    e(
                      "div",
                      {
                        class: "flex items-center gap-2",
                        onClick: n[1] || (n[1] = (s) => g("2")),
                      },
                      [
                        t(e("img", J, null, 512), [[o, c.value]]),
                        t(e("img", P, null, 512), [[o, !c.value]]),
                        q,
                      ]
                    ),
                  ]),
                  e("section", I, [
                    (p(!0),
                    A(
                      f,
                      null,
                      C(d.value, (s) =>
                        t(
                          (p(),
                          A(
                            "div",
                            {
                              key: s == null ? void 0 : s.pic,
                              class:
                                "bg-[rgba(255,255,255,0.1)] rounded-xl flex flex-col justify-between cursor-pointer",
                              onClick: (S) => _(K)(s == null ? void 0 : s.url),
                            },
                            [
                              e("div", T, [
                                e(
                                  "img",
                                  {
                                    src: s == null ? void 0 : s.image,
                                    alt: "",
                                    class: "rounded-[0.5rem] mt-4",
                                  },
                                  null,
                                  8,
                                  Q
                                ),
                                e("div", Z, h(s == null ? void 0 : s.title), 1),
                                e(
                                  "div",
                                  j,
                                  h(
                                    i.value === "en"
                                      ? s == null
                                        ? void 0
                                        : s.e_name
                                      : s == null
                                      ? void 0
                                      : s.c_name
                                  ),
                                  1
                                ),
                              ]),
                            ],
                            8,
                            N
                          )),
                          [[u, "animate__animated animate__fadeInUp"]]
                        )
                      ),
                      128
                    )),
                  ]),
                ]),
                G,
              ],
              64
            )
          );
        }
      );
    },
  });
export { F as default };
