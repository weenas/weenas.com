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
  status: string;
  previewAlt: string;
  previewCaption: string;
  url: string;
  labels: { site: string };
  priceCurrency: string;
}

export interface Project {
  id: string;
  /** Icons in public/assets/img/projects/, for light and dark backgrounds. */
  icon: { light: string; dark: string };
  /** Real product screenshots, kept separate from the logo tile. */
  preview: { src: string };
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
    preview: { src: "/assets/img/projects/screenshots/castbay.webp" },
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
        status: "Available",
        previewAlt: "CastBay home screen on an Android TV, waiting for a casting connection and showing receiver status",
        previewCaption: "CastBay's main screen on Android TV",
        url: "https://castbay.yingwan.net/",
        labels: { site: "Explore CastBay ↗" },
        priceCurrency: "USD",
      },
      zh: {
        name: "映湾投屏",
        alternateName: "castbay",
        tagline: "Android 电视投屏接收器",
        description: "让 Android 电视接收 iPhone、iPad、Mac 的 AirPlay 屏幕镜像、音乐和视频，也支持视频和音乐 App 自带的投屏按钮（DLNA）。免费、开源、无广告。",
        tags: ["Android TV", "AirPlay", "DLNA", "开源"],
        status: "已发布",
        previewAlt: "映湾投屏在 Android 电视上的主界面，显示等待投屏连接和接收器状态",
        previewCaption: "映湾投屏在 Android TV 上的主界面",
        url: "https://castbay.yingwan.net/zh/",
        labels: { site: "了解映湾投屏 ↗" },
        priceCurrency: "CNY",
      },
    },
  },
  {
    id: "castbay-tv-launcher",
    icon: { light: "/assets/img/projects/tv-launcher.svg", dark: "/assets/img/projects/tv-launcher.svg" },
    preview: { src: "/assets/img/projects/screenshots/desktop.jpg" },
    tile: { light: "#F5F0FF", dark: "#211638" },
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Android TV",
    text: {
      en: {
        name: "castbay tv launcher",
        alternateName: "映湾桌面",
        tagline: "A customizable home screen for Android TV",
        description: "A customizable Android TV home screen designed around remote control and everyday use.",
        tags: ["Android TV", "Launcher", "Home screen"],
        status: "Available",
        previewAlt: "Yingwan Desktop running on a Sony TV, with a scenic wallpaper and app row",
        previewCaption: "Yingwan Desktop running on a Sony TV",
        url: "https://tv.yingwan.net/",
        labels: { site: "Explore the launcher ↗" },
        priceCurrency: "USD",
      },
      zh: {
        name: "映湾桌面",
        alternateName: "castbay tv launcher",
        tagline: "为 Android TV 打造的电视桌面",
        description: "为遥控器和日常使用设计的 Android TV 主屏幕，可按自己的习惯整理。",
        tags: ["Android TV", "电视桌面", "主屏幕"],
        status: "已发布",
        previewAlt: "映湾桌面运行在索尼电视上，显示壁纸和应用栏",
        previewCaption: "映湾桌面在索尼电视上的实际画面",
        url: "https://tv.yingwan.net/",
        labels: { site: "了解映湾桌面 ↗" },
        priceCurrency: "CNY",
      },
    },
  },
  {
    id: "cadb",
    icon: { light: "/assets/img/projects/cadb-light.svg", dark: "/assets/img/projects/cadb-dark.svg" },
    preview: { src: "/assets/img/projects/cadb-preview.svg" },
    tile: { light: "#f3f6f8", dark: "#0b1016" },
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform (C11)",
    text: {
      en: {
        name: "cadb",
        alternateName: "C11 ADB client library",
        tagline: "Talk directly to adbd over TCP",
        description: "A lightweight, dependency-free C11 library for connecting to Android devices over ADB TCP, without an adb server or external runtime.",
        tags: ["C11", "ADB", "Developer tools", "MIT License"],
        status: "Open source",
        previewAlt: "cadb logo and a terminal-style diagram showing a C11 client connecting to adbd over TCP",
        previewCaption: "A lightweight C11 client for ADB over TCP",
        url: "https://cadb.weenas.com/",
        labels: { site: "Explore cadb ↗" },
        priceCurrency: "USD",
      },
      zh: {
        name: "cadb",
        alternateName: "C11 ADB 客户端库",
        tagline: "通过 TCP 直接连接 adbd",
        description: "轻量、无依赖的 C11 库，可通过 ADB TCP 连接 Android 设备，无需 adb server 或额外运行时。",
        tags: ["C11", "ADB", "开发工具", "MIT 许可证"],
        status: "开源项目",
        previewAlt: "cadb 标志和终端风格图示，展示 C11 客户端通过 TCP 连接 adbd",
        previewCaption: "用于 ADB TCP 连接的轻量 C11 客户端库",
        url: "https://cadb.weenas.com/",
        labels: { site: "了解 cadb ↗" },
        priceCurrency: "CNY",
      },
    },
  },
  {
    id: "gamebay",
    icon: { light: "/assets/img/projects/gamebay-light.svg", dark: "/assets/img/projects/gamebay-dark.svg" },
    preview: { src: "/assets/img/projects/screenshots/gamebay-2048.jpg" },
    tile: { light: "#EAF0FF", dark: "#1D2633" },
    applicationCategory: "GameApplication",
    operatingSystem: "Web, Android TV",
    text: {
      en: {
        name: "gamebay",
        alternateName: "游乐湾",
        tagline: "A game platform for Android TV and the web",
        description: "Browse and play lightweight games in a browser or on Android TV, with support for remotes, gamepads, and keyboards.",
        tags: ["Browser games", "Android TV", "Gamepad"],
        status: "Playable on web",
        previewAlt: "2048 gameplay running in the GameBay web player",
        previewCaption: "2048 running in a browser",
        url: "https://gamebay.yingwan.net/",
        labels: { site: "Play on GameBay ↗" },
        priceCurrency: "USD",
      },
      zh: {
        name: "游乐湾",
        alternateName: "gamebay",
        tagline: "面向安卓电视和网页的小游戏平台",
        description: "在浏览器或 Android TV 上发现并游玩轻量小游戏，支持遥控器、手柄和键盘。",
        tags: ["网页小游戏", "Android TV", "手柄"],
        status: "网页可玩",
        previewAlt: "游乐湾网页播放器中的 2048 游戏画面",
        previewCaption: "在浏览器中游玩 2048",
        url: "https://gamebay.yingwan.net/",
        labels: { site: "前往游乐湾 ↗" },
        priceCurrency: "CNY",
      },
    },
  },
];
