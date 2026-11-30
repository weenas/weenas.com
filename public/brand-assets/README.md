# 映湾 Logo 品牌资源

本目录保存已确认的映湾 Logo 全套素材。图形母版位于 `svg/`，各版本透明 PNG 导出位于 `png/`，网页与 PWA 图标位于 `web/`，背景效果预览位于 `preview/`。

## 颜色版本

| 文件 | 用途 |
| --- | --- |
| `svg/yingwan-brand-light.svg` | 深紫与青色品牌版，浅色背景 |
| `svg/yingwan-brand-dark.svg` | 白色与青色品牌版，深色背景 |
| `svg/yingwan-mono-black.svg` | 纯黑单色版 |
| `svg/yingwan-mono-white.svg` | 纯白单色版 |

`png/<版本>/` 提供 16、24、32、48、64、96、128、180、192、256、512、1024 px 尺寸，均为透明背景。`web/` 提供 16/32/48 px favicon、ICO、180 px Apple Touch Icon、192/512 px Web 图标和双语 Web Manifest。

## 网站使用位置

- 页眉与 404 页面按主题切换浅色、深色品牌 SVG。
- 浏览器 favicon 按操作系统深浅色方案使用对应 SVG、PNG 与 ICO。
- iOS 主屏幕使用 `web/apple-touch-icon-180.png`；PWA 清单使用 `web/icon-192.png` 和 `web/icon-512.png`。
- Open Graph / Twitter 分享图使用 `../assets/img/yingwan-og.svg` 的图形与排版，并由 `../assets/img/og-image.png` 提供 PNG。
- CastBay、GameBay 和映湾桌面自己的产品图标存放在 `public/assets/img/projects/`，不属于公司 Logo。

## 设计颜色

- 深紫：`#211638`
- 青色：`#56BDD8`

所有矢量图均保留透明背景。PNG 是从 SVG 母版导出；小尺寸未逐像素手工修整。
