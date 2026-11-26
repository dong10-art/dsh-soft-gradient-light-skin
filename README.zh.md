# 浅柔渐变皮肤（Soft gradient light skin）

为 DeepSeek Harness 网页界面提供九套浅色垂直渐变主题——纯色线性渐变、上浅下深，
无纹理、无噪点、无图案、无动画、无发光特效。

![九套浅色渐变主题色板（中性底）](docs/preview.svg)

在侧栏底部即选即换（无需刷新），选择保存在本浏览器；「重置为原生」一键切回
Harness 原生外观。英文说明见 [README.md](README.md)。

## 九套主题

| id | 中文名 | English | 渐变（上 → 下） |
|---|---|---|---|
| `apricot` | 奶白杏 | Milk apricot | `#fffbf5 → #fff3e6` |
| `mistblue` | 浅雾蓝 | Mist blue | `#f5faff → #e8f2ff` |
| `mint` | 薄荷奶绿 | Mint green | `#f5fff9 → #e6f7ee` |
| `peach` | 淡桃粉 | Soft peach | `#fff5f7 → #ffe8ed` |
| `taro` | 浅芋紫 | Light taro | `#f9f5ff → #f0e8ff` |
| `seasalt` | 海盐灰 | Sea salt grey | `#f7f9fb → #edf1f5` |
| `gooseyellow` | 浅鹅黄 | Goose yellow | `#fffdf2 → #fff6d9` |
| `celadon` | 浅青瓷 | Pale celadon | `#f4fafa → #e4f2f2` |
| `beanpaste` | 浅豆沙 | Light bean paste | `#fbf5f5 → #f7e8e8` |

每套主题都配有由渐变推导的配套文字色、分割线、卡片底色与侧栏底色；所有文字
对比度均通过 WCAG AA 校验（实测最差 4.5:1，主文字在最深底色上达 7:1）。
随时可用 `npm run check:contrast` 重新审计。

## 安装

**命令行（DSH Web）：**

```sh
dsh plugin --profile web add "dsh-soft-gradient-light-skin@latest"
```

**应用内（官方 Desktop 或 Web）：** 打开 **插件 → 添加插件**，输入：

```text
dsh-soft-gradient-light-skin@latest
```

**本地目录：** 克隆本仓库（或复制包含 `package.json` 的包目录），在
**插件 → 添加插件** 中指向该目录。

## 切换方式

1. 看左侧栏底部带调色板图标的 **浅柔渐变皮肤** 一行（56px 窄栏时只剩图标，
   悬停显示名称）。
2. 点击后弹出选择面板：渐变实时预览、**主题** 下拉框（九套皮肤 +「原生默认
   （跟随系统外观）」）、**重置为原生** 按钮。
3. 选中即整套界面立即生效、无需刷新，并写入 `localStorage`
   （键 `dsh.soft-gradient-light-skin`），刷新与重启后仍然保留。

## 重置与卸载

- **重置为原生**：清除存储的选择，恢复页面加载时的 Harness 原生外观偏好。
- **卸载 / 禁用插件**：自动恢复——注销九套主题、移除修复样式表与
  `data-soft-skin` 标记、还原原生主题偏好；无全局样式污染、无残留 CSS。
- `localStorage` 记录属于普通数据，卸载后可能仍在；重新安装会自动恢复上次
  选择。若想彻底清除，卸载前先点一次「重置为原生」。
- 配置记录损坏或未知时，加载即丢弃并以原生主题启动（自动回退）。

## 改动范围（以及不改动什么）

- **只改语义令牌。** 每套皮肤通过官方 `ctx.theme` 扩展点覆盖基础别名令牌——
  背景（渐变放在 `--dsw-alias-bg-base`）、分层、卡片、文字、分割线、hover、
  侧栏底色——以及原生设计放在 `--dsw-specific-*` 上的**实体表面**：输入卡片、
  菜单/对话弹层、下拉框、提示、消息气泡、侧栏导航状态；并声明
  `colorScheme: 'light'`，因此原生深色模式会整体切到完整浅色调色板，而不是留下
  深色残余。
- **三条样式修复规则**，全部限定在 `body[data-soft-skin]` 之下，用于渐变不能
  当作颜色使用的位置：body 的 `background-color`、输入区座位的 `color-mix()`
  渐隐、统计页失败标签文字颜色。未激活皮肤时这些规则匹配不到任何元素。
- **绝不**修改交互逻辑、布局、组件或会话管线。无外部资源、无 CDN、无字体、
  无脚本——所有 CSS 内联/本地。

## 兼容版本

- **DSH：** `>=0.2.2-rc.1`（`engines.dsh`）；在 `0.2.2-rc.5` 上开发并验证。
- **DSH Web** 与官方 **Desktop**（两者使用同一套 Web 客户端）。
- React 18 由浏览器模块表提供——运行时唯一导入是 `react`。

## 开发

```sh
npm install             # 开发依赖：esbuild、typescript、@types/react
npm run build           # src/ -> client.js（ModuleLoader 工厂格式）+ index.js
npm test                # 针对构建产物 client.js 的 12 项冒烟测试
npm run typecheck       # tsc --noEmit
npm run check:contrast  # 九套配色的 WCAG 审计
```

`client.js` 与 `index.js` 是提交在仓库里的构建产物；修改 `src/` 后请重新构建。

## 上架注意事项

提交到 [dsh-skin-market](https://github.com/kingOfSoySauce/dsh-skin-market)
（社区皮肤收录）需要：

- 公开 GitHub 仓库，带 topic **`dsh-plugin`**；
- `package.json` 含 `name`、`version`、`license`、`dsh.client` —— 本包已具备
  （v0.1.2、MIT）；
- `cordis.patch.yml` 中 loader 行的 `name` 与包名一致 —— 已具备
  （`soft-gradient-light-skin` / `dsh-soft-gradient-light-skin`）；
- README 声明 DSH 版本范围 **并** 包含一条 `dsh plugin add` 安装命令 —— 即本文件；
- 栅格预览图（png/jpg/webp/gif），从 README 图片或薄条目 `screenshots` 字段引用
  （见下）；
- 在市场仓库提一个**只新增** `registry/skins/<owner>__<repo>.yml` 的薄条目 PR
  （仅允许 `url` 必填 + 可选 `name.zh`/`name.en`、`author`、`description`、
  `category`、`tags`、`modes`、`screenshots`），随后在该仓运行
  `npm run registry:check`；不要改 `data/catalog.json`。

### 预览截图说明

插件详情页图片是 `docs/preview.svg`（自包含、无文字、明暗底皆可读——无需处理）。
市场上架另需栅格截图，从运行中的 Harness 捕获：

1. 安装插件、展开侧栏、打开选择面板（底部调色板行）——整窗截图 →
   `screenshots/picker.png`；
2. 选中 **奶白杏 apricot** ——整窗截图（侧栏 + 会话区）→ `screenshots/apricot.png`；
3. 再取两套反差明显的皮肤（如 **浅雾蓝 mistblue**、**浅芋紫 taro**）→
   `screenshots/mistblue.png`、`screenshots/taro.png`；
4. 保持窗口原生分辨率、PNG、不修图；在 README 图片列表和/或薄条目
   `screenshots` 字段中引用。

## 许可证

[MIT](LICENSE)
