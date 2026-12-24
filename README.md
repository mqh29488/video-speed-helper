<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2563eb,100:7c3aed&height=210&section=header&text=%E8%A7%86%E9%A2%91%E5%80%8D%E9%80%9F%E5%BF%AB%E8%BF%9B%E5%8A%A9%E6%89%8B&fontSize=46&fontColor=ffffff&animation=twinkling&fontAlignY=34&desc=Long-press%20to%20Boost%20%C2%B7%20Tap%20to%20Seek%20%C2%B7%20Every%20Video%20Site&descAlignY=56&descSize=16" alt="banner"/>

<img src="icons/icon128.png" width="104" alt="logo"/>

<br/>

<a href="https://github.com/mqh29488/video-speed-helper">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=800&color=2563EB&center=true&vCenter=true&width=780&lines=%E6%8C%89%E4%BD%8F%E5%8D%B3%E5%8A%A0%E9%80%9F%EF%BC%8C%E6%9D%BE%E5%BC%80%E5%8D%B3%E6%81%A2%E5%A4%8D;%E7%9F%AD%E6%8C%89%E5%BF%AB%E8%BF%9B%EF%BC%8C%E7%82%B9%E5%87%BB%E5%8F%B3%E9%94%AE%E5%90%8E%E9%80%80;%E9%94%AE%E7%9B%98+%2B+%E9%BC%A0%E6%A0%87%EF%BC%8C%E5%8F%8C%E5%A5%97%E6%89%8B%E5%8A%BF;%E9%80%82%E9%85%8D%E6%89%80%E6%9C%89+HTML5+%E8%A7%86%E9%A2%91%E7%BD%91%E7%AB%99" alt="Typing SVG" />
</a>

<br/><br/>

<!-- ══════════════ 徽章 ══════════════ -->
<img src="https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white&style=for-the-badge" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge" />
<img src="https://img.shields.io/badge/Chrome%20%7C%20Edge-Supported-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" />
<img src="https://img.shields.io/badge/Zero-Dependencies-7c3aed?style=for-the-badge" />
<br/>
<img src="https://img.shields.io/github/stars/mqh29488/video-speed-helper?style=for-the-badge&logo=github&color=yellow" />
<img src="https://img.shields.io/github/last-commit/mqh29488/video-speed-helper?style=for-the-badge&logo=git&logoColor=white&color=2563eb" />
<img src="https://img.shields.io/github/repo-size/mqh29488/video-speed-helper?style=for-the-badge&color=7c3aed" />
<img src="https://img.shields.io/badge/PRs-Welcome-22c55e?style=for-the-badge" />
<img src="https://komarev.com/ghpvc/?username=mqh29488&repo=video-speed-helper&style=for-the-badge&color=2563eb&label=VIEWS" />

<br/><br/>

> ⚡ **一个适用于所有视频网站的通用浏览器扩展**
> <br/> 按住加速 · 松开恢复 · 短按快进 · 右键后退 · 中键暂停/播放 · 一切皆可自定义

</div>

---

## ✨ 这是什么？

**视频倍速快进助手** 是一款基于 **Manifest V3** 的 Chrome / Edge 扩展。它直接作用于网页里的 HTML5 `<video>`，
用「**短按快进、长按加速**」的统一逻辑，让你在任何视频网站上都能用手指/鼠标瞬间完成「快进一下」「加速看完」。

无需注册、无后端、**零依赖、纯原生 JavaScript**，轻量到你几乎感觉不到它的存在。

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&color=0:2563eb,100:7c3aed&height=4&section=header" width="70%"/>
</div>

## 🎮 核心特性

| | 能力 | 说明 |
|:---:|:---|:---|
| 🚀 | **长按加速** | 按住快捷键或鼠标左键，立即切到设定倍速（默认 **3x**）；松开秒回**原倍速**（保留网站自身倍速） |
| ⏩ | **短按快进** | 轻点快捷键或轻点视频画面，向前跳转 **N 秒**（默认 **2s**，可自定义） |
| ⏪ | **右键后退** | 在视频画面**任意位置**点击鼠标右键，向后跳转 N 秒 |
| ⌨️ | **键盘快捷键** | 默认 **右方向键**：短按快进、长按加速；加速键与快进键可以是**同一个键**，也可分开设置 |
| 🖱️ | **鼠标手势** | 视频画面内任意位置：**按住=加速 / 轻点=快进 / 右键=后退 / 中键=暂停·播放**，一开即用，可随时关闭 |
| 🎛️ | **完全可定制** | 倍速（1~16x）、快进/快退秒数、快捷键、鼠标手势开关，全部可视化设置并本地持久化 |
| 🌐 | **全站通用** | 基于 HTML5 `<video>`，适配 YouTube、B站、腾讯、爱奇艺、优酷、抖音网页版等所有视频站 |
| 🧠 | **智能选片** | 多视频页面自动挑选「正在播放、可见、面积最大」的主视频 |
| 🛡️ | **稳健不打扰** | 输入框/控制条自动放行、失焦自动恢复、边界钳制、**手势后不会误暂停** |

## 🕹️ 操作一览

> 默认加速键 = 快进键 = **`→` 右方向键**；鼠标手势默认开启。

| 操作方式 | 触发动作 | 默认效果 |
|:---|:---|:---|
| ⌨️ 短按 `→`（<250ms） | 快进 | **+2 秒** |
| ⌨️ 长按 `→`（≥250ms） | 加速 | **3x**，松开恢复原速 |
| 🖱️ 鼠标左键长按（画面任意处） | 加速 | 3x，松开恢复 |
| 🖱️ 鼠标左键轻点（画面任意处） | 快进 | **+2 秒** |
| 🖱️ 鼠标右键点击（画面任意处） | 后退 | **-2 秒** |
| 🖱️ 鼠标中键点击（画面任意处） | 暂停 / 播放 | 切换播放状态 |

## ⚙️ 设置项

点击浏览器工具栏的扩展图标即可打开设置面板：

| 设置项 | 范围 | 默认 | 说明 |
|:---|:---:|:---:|:---|
| 加速倍速 | 1 ~ 16 | `3` | 长按加速时的播放倍速，支持小数 |
| 快进/快退秒数 | 0.1 ~ 3600 | `2` | 短按快进、轻点、右键后退的跳转秒数 |
| 加速键（长按） | 任意按键 | `→` | 按住进入加速 |
| 快进键（短按） | 任意按键 | `→` | 轻点快进，可与加速键相同 |
| 鼠标手势 | 开 / 关 | 开 | 左键加速/快进、右键后退 |

所有配置通过 `chrome.storage.sync` **本地持久化**，修改后**实时生效，无需刷新页面**。

## 📦 安装

```bash
# 1. 克隆仓库
git clone https://github.com/mqh29488/video-speed-helper.git
```

```text
2. 打开浏览器扩展管理页
   · Chrome / Edge  →  地址栏输入  chrome://extensions   (Edge 为 edge://extensions)
3. 右上角打开「开发者模式 / Developer mode」
4. 点击「加载已解压的扩展程序 / Load unpacked」
5. 选择刚克隆的 video-speed-helper 文件夹
6. 打开任意视频网站，开始使用 🎉
```

> Chrome 与 Edge 使用同一套内核，安装步骤完全一致。

## 🗂️ 项目结构

```text
video-speed-helper/
├── manifest.json     # 扩展清单 (Manifest V3)
├── content.js        # 核心逻辑：加速 / 快进 / 右键后退 / 键盘 + 鼠标手势
├── popup.html        # 设置面板界面
├── popup.css         # 设置面板样式
├── popup.js          # 设置读写 (chrome.storage.sync)
└── icons/            # 16 / 48 / 128 应用图标
```

## 🧠 工作原理

```text
 键盘 keydown / 鼠标 mousedown
          │
          ▼
   ┌──────────────┐   命中快捷键?   ┌───────────────────────┐
   │ 事件监听(捕获) │ ─────────────► │  找到当前“活动” <video> │
   └──────────────┘                 └───────────┬───────────┘
                                                 │
                 ┌───────────────────────────────┼───────────────────────────────┐
                 ▼                                ▼                               ▼
          ⏱ 是否长按(≥250ms)?              ⏩ 短按                       🖱 鼠标右键
          是→ playbackRate = 加速倍速      currentTime += N 秒            currentTime -= N 秒
          松开→ 恢复原始 playbackRate      并保持原播放状态              并抑制原生右键菜单
```

- **加速**：记录原始 `playbackRate`，设为设定倍速；`keyup` / `mouseup` / 失焦时精确还原。
- **快进/后退**：直接改写 `video.currentTime`，并对时长做边界钳制。
- **不打断播放**：手势结束后若视频原本在播放，会自动确保其继续播放，避免被原生点击误暂停。
- **智能避让**：输入框、播放器底部控制条区域自动放行，不影响原有操作。

## 🌐 兼容性

| 平台 | 支持 | 说明 |
|:---|:---:|:---|
| YouTube / Vimeo | ✅ | 主视频在顶层框架 |
| Bilibili / 腾讯 / 爱奇艺 / 优酷 | ✅ | HTML5 播放器 |
| 抖音 / 西瓜网页版 | ✅ | 短按/手势体验尤佳 |
| 在线课堂 / 网课平台 | ✅ | 任意 `<video>` 均可 |
| 内嵌于 iframe 的视频 | ✅ | 已开启 `all_frames` |

> 极少数使用非标准播放技术（如纯 Flash / DRM 桌面应用）的站点不在支持范围内。

## ❓ 常见问题

<details>
<summary><b>默认的右方向键会和网站快捷键冲突吗？</b></summary>
<br/>
本扩展在检测到页面存在视频时会接管该按键（含 <code>preventDefault</code>），因此不会再触发网站原生的方向键行为。若仍想避免冲突，可在设置面板把加速键/快进键改成任意你喜欢的键。
</details>

<details>
<summary><b>为什么鼠标右键菜单不弹出了？</b></summary>
<br/>
在视频画面上点击右键被用作「后退」。该操作会抑制原生右键菜单以保证体验。如不需要鼠标手势，可在设置面板关闭「鼠标手势」开关。
</details>

<details>
<summary><b>点击画面快进后视频会暂停吗？</b></summary>
<br/>
不会。手势结束后会自动恢复此前的播放状态，正在播放的视频会继续播放。原本暂停的视频则保持暂停。
</details>

<details>
<summary><b>修改设置后需要刷新页面吗？</b></summary>
<br/>
不需要。配置通过 <code>chrome.storage.onChanged</code> 实时同步到已打开的页面。
</details>

## 📈 Star 趋势

<div align="center">
  <a href="https://star-history.com/#mqh29488/video-speed-helper&Date">
    <img src="https://api.star-history.com/svg?repos=mqh29488/video-speed-helper&type=Date" alt="Star History Chart" width="720"/>
  </a>
</div>

## 📜 许可与第三方资源声明

### 代码原创性
本项目（`manifest.json` / `content.js` / `popup.html` / `popup.css` / `popup.js` / `icons`）均为**从零编写的原创实现**，未复制、未修改任何第三方项目的源代码，也未引入任何 npm/第三方 JS 库或 CDN 脚本。其依赖的仅为浏览器 / Web 标准能力：

- HTML5 `<video>` 的 `HTMLMediaElement` 接口（如 `playbackRate`、`currentTime`）—— W3C / WHATWG 开放标准；
- Chrome 扩展 **Manifest V3** 与 `chrome.storage` API —— Chrome 官方开放接口；
- 标准 DOM 事件模型。

> 因此本项目**不包含 GPL / AGPL 等具有传染性的许可证代码**，也不存在第三方代码的版权或授权冲突。
> 本仓库目前**未附带正式 LICENSE 文件**；如你希望正式开源分发，建议补充一份（如 MIT）。

### README 视觉元素来源（资源引用，非代码引用）
README 中的动态横幅、徽章与图表均通过图片 URL **远程引用第三方服务**实时渲染，本项目**未拷贝其源码**，相关版权与许可归各自项目所有：

| 元素 | 服务 | 项目 / 许可 |
|:---|:---|:---|
| 波浪横幅 | capsule-render | [kyechan99/capsule-render](https://github.com/kyechan99/capsule-render)（MIT） |
| 打字动画 | readme-typing-svg | [DenverCoder1/readme-typing-svg](https://github.com/DenverCoder1/readme-typing-svg)（MIT） |
| 各种徽章 | shields.io | [badges/shields](https://github.com/badges/shields)（CC0-1.0） |
| 访问量计数 | github-profile-views-counter | [antonkomarev/github-profile-views-counter](https://github.com/antonkomarev/github-profile-views-counter)（MIT） |
| Star 趋势图 | star-history | [bytebase/star-history](https://github.com/bytebase/star-history) |

### 商标声明
文中提及的 YouTube、Bilibili、腾讯视频、爱奇艺、优酷、抖音等名称与商标，均归其各自所有者。本项目与上述平台**无任何隶属或背书关系**，提及仅为说明兼容范围。

### 免责声明
本项目仅供**学习与个人交流**使用。加速 / 快进会改变视频播放行为，可能不符合部分视频网站的服务条款（ToS）。请自行评估并遵守所访问网站的用户协议与所在地法律法规，请勿用于商业用途、绕过付费 / 广告或其他侵权用途；使用本项目产生的一切后果由使用者自行承担。

<div align="center">

---

⭐ 如果这个项目对你有帮助，欢迎点个 **Star** 支持一下！

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:7c3aed,100:2563eb&height=140&section=footer" width="100%"/>

</div>