// Site-wide facts and the text that differs between the English and Chinese pages.

export const SITE = {
  url: "https://yingwan.net",
  name: { en: "Yingwan", zh: "映湾" },
  email: "public@yingwan.net",
  themeColor: "#211638",
  ogImage: { path: "/assets/img/og-image.png?v=2", width: 1200, height: 630 },
  logo: "/brand-assets/svg/yingwan-brand-light.svg",
  icp: "蜀ICP备2026077543号",
  icpUrl: "https://beian.miit.gov.cn/",
  // Bump when the page content changes; used as <lastmod> in the sitemap.
  updated: "2026-12-05",
};

export type Lang = "en" | "zh";

export const LANGS: Record<Lang, { path: string; hreflang: string; ogLocale: string }> = {
  en: { path: "/", hreflang: "en", ogLocale: "en_US" },
  zh: { path: "/zh/", hreflang: "zh-CN", ogLocale: "zh_CN" },
};

export const DEFAULT_LANG: Lang = "en";

export const UI = {
  en: {
    title: "Yingwan — Independent Software Studio",
    description: "Yingwan is an independent software studio building CastBay for Android TV, Yingwan Desktop, cadb (a lightweight C11 ADB client library), and GameBay.",
    ogDescription: "Independent software, made with care: TV casting, a home screen, a C11 ADB library, and games for the big screen.",
    ogImageAlt: "Yingwan independent software studio and its screen casting, TV launcher, and game platform",
    navLabel: "Main",
    navProjects: "Projects",
    studioLabel: "Independent software studio",
    heading: "Small software, made with care.",
    lead: "From screen casting and TV home screens to games you can play on the big screen.",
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
    title: "映湾 — 独立软件工作室",
    description: "映湾是一间独立软件工作室，打造映湾投屏、映湾桌面、轻量 C11 ADB 客户端库 cadb 和游乐湾。",
    ogDescription: "独立开发，用心打磨：电视投屏、电视桌面、C11 ADB 客户端库和大屏游戏。",
    ogImageAlt: "映湾独立软件工作室及其电视投屏、桌面和游戏产品",
    navLabel: "主导航",
    navProjects: "项目",
    studioLabel: "独立软件工作室",
    heading: "做小而用心的软件。",
    lead: "从电视投屏、桌面，到能在大屏上玩的游戏。",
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
