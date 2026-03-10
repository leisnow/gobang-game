# 五子棋游戏

一个基于 React + TypeScript + Vite 开发的五子棋小游戏。

## 功能特点

- ✅ 15x15 标准棋盘
- ✅ 黑白双方对弈
- ✅ 自动判断胜负
- ✅ 悔棋功能
- ✅ 重新开始
- ✅ 响应式设计

## 技术栈

- React 18
- TypeScript
- Vite
- Vitest (单元测试)

## 开发规范

本项目严格遵循 `CLAUDE.md` 开发规范：

- ✅ 使用 ES 模块
- ✅ 优先使用解构导入
- ✅ 完整的中文注释
- ✅ TypeScript 严格模式
- ✅ 单元测试覆盖

## 安装依赖

```bash
npm install
```

## 运行项目

```bash
# 开发模式
npm run dev

# 类型检查
npm run type-check

# 运行测试
npm test

# 运行单个测试文件
npm test -- gameLogic.test.ts

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 项目结构

```
gobang-game/
├── src/
│   ├── components/          # 组件
│   │   ├── GameBoard.tsx    # 棋盘组件
│   │   ├── GameBoard.css
│   │   ├── GameInfo.tsx     # 信息面板组件
│   │   ├── GameInfo.css
│   │   ├── Piece.tsx        # 棋子组件
│   │   └── Piece.css
│   ├── hooks/               # 自定义 Hooks
│   │   └── useGameState.ts  # 游戏状态管理
│   ├── utils/               # 工具函数
│   │   └── gameLogic.ts     # 游戏逻辑
│   ├── __tests__/           # 测试文件
│   │   └── gameLogic.test.ts
│   ├── types.ts             # 类型定义
│   ├── App.tsx              # 主应用组件
│   ├── App.css
│   └── main.tsx             # 入口文件
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 游戏规则

1. 黑棋先手
2. 双方轮流落子
3. 横、竖、斜任意方向连成五子获胜
4. 棋盘填满且无人获胜则平局

## 开发工作流

```bash
# 1. 修改代码（确保添加中文注释）

# 2. 运行类型检查
npm run type-check

# 3. 运行相关测试
npm test -- gameLogic.test.ts

# 4. 提交代码
git add .
git commit -m "feat: 添加新功能"
```

## 测试

项目包含完整的单元测试，覆盖核心游戏逻辑：

- 棋盘创建
- 落子验证
- 胜负判断
- 平局检测

运行测试：

```bash
# 运行所有测试
npm test

# 运行单个测试文件（推荐）
npm test -- gameLogic.test.ts

# 监听模式
npm test -- --watch
```

## 许可

MIT
