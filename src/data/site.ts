// Site-wide facts and the text that differs between the English and Chinese pages.

export const SITE = {
  url: "https://yingwan.net",
  name: { en: "Yingwan", zh: "映湾" },
  email: "public@yingwan.net",
  themeColor: "#211638",
  ogImage: { path: "/assets/img/og-image.png", width: 1200, height: 630 },
  logo: "/brand-assets/svg/yingwan-brand-light.svg",
  // Bump when the page content changes; used as <lastmod> in the sitemap.
  updated: "2026-12-02",
};

export type Lang = "en" | "zh";

export const LANGS: Record<Lang, { path: string; hreflang: string; ogLocale: string }> = {
  en: { path: "/", hreflang: "en", ogLocale: "en_US" },
  zh: { path: "/zh/", hreflang: "zh-CN", ogLocale: "zh_CN" },
};

export const DEFAULT_LANG: Lang = "en";

export const UI = {
  en: {
    title: "Yingwan: castbay, castbay tv launcher and gamebay",
    description: "Discover screen casting for Android TV, a customizable TV launcher, and games for Android TV and the web.",
    ogDescription: "Explore Yingwan: castbay, castbay tv launcher, and gamebay.",
    ogImageAlt: "Yingwan: castbay, castbay tv launcher, and gamebay",
    navLabel: "Main",
    navProjects: "Projects",
    heading: "Yingwan projects",
    lead: "Thoughtful software for screens, homes and play.",
    rights: "All rights reserved.",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    legalUpdated: "Last updated: ",
    backHome: "Back to home",
    switchTo: "zh" as Lang,
    switchLabel: "中文",
  },
  zh: {
    title: "映湾：映湾投屏、映湾桌面与游乐湾",
    description: "了解映湾的产品：映湾投屏、映湾桌面，以及面向安卓电视和网页的游乐湾游戏平台。",
    ogDescription: "映湾产品一览：映湾投屏、映湾桌面和游乐湾。",
    ogImageAlt: "映湾及其映湾投屏、映湾桌面和游乐湾产品",
    navLabel: "主导航",
    navProjects: "项目",
    heading: "映湾产品",
    lead: "为屏幕、家庭与游玩打造的软件。",
    rights: "保留所有权利。",
    contact: "联系邮箱",
    privacy: "隐私政策",
    terms: "服务条款",
    legalUpdated: "最后更新：",
    backHome: "返回首页",
    switchTo: "en" as Lang,
    switchLabel: "English",
  },
} satisfies Record<Lang, unknown>;
