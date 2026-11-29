// Projects shown on the homepage, in display order. Adding one here adds its
// card to both languages and its SoftwareApplication entry to the JSON-LD.
import type { Lang } from "./site";

interface ProjectText {
  name: string;
  /** Other name for structured data (e.g. the name in the other language). */
  alternateName?: string;
  tagline: string;
  description: string;
  tags: string[];
  url: string;
  labels: { site: string };
  priceCurrency: string;
}

export interface Project {
  id: string;
  /** Icons in public/assets/img/projects/, for light and dark backgrounds. */
  icon: { light: string; dark: string };
  /** Tile colours behind the icon. */
  tile: { light: string; dark: string };
  download?: string;
  applicationCategory: string;
  operatingSystem: string;
  text: Record<Lang, ProjectText>;
}

export const PROJECTS: Project[] = [
  {
    id: "castbay",
    icon: { light: "/assets/img/projects/castbay-light.svg", dark: "/assets/img/projects/castbay-dark.svg" },
    tile: { light: "#F7F3FF", dark: "#181225" },
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android TV 8.0+",
    text: {
      en: {
        name: "castbay",
        alternateName: "映湾投屏",
        tagline: "Screen casting for Android TV",
        description: "Lets an Android TV receive AirPlay screen mirroring, music and video from iPhone, iPad and Mac, plus the cast button in video and music apps (DLNA). Free, open source, no ads.",
        tags: ["Android TV", "AirPlay", "DLNA", "Open source"],
        url: "https://castbay.yingwan.net/",
        labels: { site: "Visit website" },
        priceCurrency: "USD",
      },
      zh: {
        name: "映湾投屏",
        alternateName: "castbay",
        tagline: "Android 电视投屏接收器",
        description: "让 Android 电视接收 iPhone、iPad、Mac 的 AirPlay 屏幕镜像、音乐和视频，也支持视频和音乐 App 自带的投屏按钮（DLNA）。免费、开源、无广告。",
        tags: ["Android TV", "AirPlay", "DLNA", "开源"],
        url: "https://castbay.yingwan.net/zh/",
        labels: { site: "访问官网" },
        priceCurrency: "CNY",
      },
    },
  },
  {
    id: "castbay-tv-launcher",
    icon: { light: "/assets/img/projects/tv-launcher.svg", dark: "/assets/img/projects/tv-launcher.svg" },
    tile: { light: "#F5F0FF", dark: "#211638" },
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Android TV",
    text: {
      en: {
        name: "castbay tv launcher",
        alternateName: "映湾桌面",
        tagline: "A customizable home screen for Android TV",
        description: "A customizable Android TV home screen that puts your apps and settings within easy reach.",
        tags: ["Android TV", "Launcher", "Home screen"],
        url: "https://tv.yingwan.net/",
        labels: { site: "Visit website" },
        priceCurrency: "USD",
      },
      zh: {
        name: "映湾桌面",
        alternateName: "castbay tv launcher",
        tagline: "为 Android TV 打造的电视桌面",
        description: "可自定义的 Android TV 主屏幕，让常用应用和设置更容易找到。",
        tags: ["Android TV", "电视桌面", "主屏幕"],
        url: "https://tv.yingwan.net/",
        labels: { site: "访问官网" },
        priceCurrency: "CNY",
      },
    },
  },
  {
    id: "gamebay",
    icon: { light: "/assets/img/projects/gamebay-light.svg", dark: "/assets/img/projects/gamebay-dark.svg" },
    tile: { light: "#EAF0FF", dark: "#1D2633" },
    applicationCategory: "GameApplication",
    operatingSystem: "Web, Android TV",
    text: {
      en: {
        name: "gamebay",
        alternateName: "游乐湾",
        tagline: "A game platform for Android TV and the web",
        description: "Browse, discover and play lightweight games on Android TV or in a web browser, with support for TV remotes, gamepads and keyboards.",
        tags: ["Browser games", "Android TV", "Gamepad"],
        url: "https://gamebay.yingwan.net/",
        labels: { site: "Visit website" },
        priceCurrency: "USD",
      },
      zh: {
        name: "游乐湾",
        alternateName: "gamebay",
        tagline: "面向安卓电视和网页的小游戏平台",
        description: "在安卓电视或浏览器中浏览、发现并游玩轻量小游戏，支持电视遥控器、手柄和键盘操作。",
        tags: ["网页小游戏", "Android TV", "手柄"],
        url: "https://gamebay.yingwan.net/",
        labels: { site: "访问游乐湾" },
        priceCurrency: "CNY",
      },
    },
  },
];
