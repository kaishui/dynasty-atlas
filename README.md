# 中华朝代疆域图志 · Dynasty Atlas

一个用 React + SVG 手绘的交互式中国历史地图集。以「今天的地图」为底（同一套经纬投影），横向对照 **10 个历史时期**的：

- **疆域范围**（可切换的势力范围示意多边形）
- **时代特征**（政治、制度、社会结构）
- **代表诗人**（附名句与文学史定位）
- **经典商业模式**（盐铁官营、飞钱、交子、票号、十三行……）
- **重大战争**（时间、战果、历史影响）

每个区块都提供 **Show more detail** 展开详解，另有「深度解读」长文与疆域面积横向对照条。

## 在线地址

> 部署在 GitHub Pages：`https://kaishui.github.io/dynasty-atlas/`

## 快速开始

```bash
npm install
npm run dev      # 本地开发 http://localhost:5173/dynasty-atlas/
npm run build    # 生产构建，输出 dist/
npm run preview  # 预览构建结果
```

## 技术实现

| 部分 | 做法 |
| --- | --- |
| 框架 | React 18 + Vite 5，零 UI 依赖 |
| 地图 | 纯手写 SVG，经纬度线性投影到 950×640 画布 |
| 疆域 | 每个朝代一组 `[lon, lat]` 多边形，与海岸线共用顶点，避免缝隙 |
| 投影 | `x = (lon-68)/68*950`，`y = (55-lat)/38*640`，接近中纬度等距圆柱 |
| 样式 | 宣纸／卷轴视觉，Noto Serif SC 标题 + Noto Sans SC 正文 |
| 部署 | GitHub Actions → GitHub Pages（构建产物 `dist/`） |
| 深链 | URL hash 直达，如 `#tang`、`#song` |

## 目录结构

```
src/
  App.jsx                     页面骨架、朝代切换、键盘 ← →
  styles.css                  全部样式（卷轴 / 纸感 / 响应式）
  data/
    geo.js                    投影函数、海岸线、海岛、水系
    dynasties.js              10 个朝代的全部内容与疆域多边形
  components/
    HistoricalMap.jsx         SVG 地图（经纬网、海岸、疆域、都城、战场、邻族）
    Timeline.jsx              朝代时间轴
    DetailPanel.jsx           详情面板与「展开详解」区块
    CompareStrip.jsx          疆域面积对照条
```

## 数据说明

- 疆域面积为各时期最大控制范围的**教学估算**（单位：万平方公里），不同史料差异较大，仅作量级比较。
- 人口数字取各朝峰值或具有代表性的在册户口估算。
- 疆域多边形为**示意图**，按历史地理大致范围手绘，用于呈现控制区域与相对位置，**不构成精确边界主张**。

> 本页所有地图均不构成任何地图测绘或领土依据。中国国界与领土范围以国家发布的**标准地图**为准。

## License

内容为公开史料整理，代码 MIT。
