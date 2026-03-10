# 五子棋游戏 - 快速启动

## 🚀 立即开始

```bash
# 1. 进入项目目录
cd gobang-game

# 2. 安装依赖（首次运行）
npm install

# 3. 启动开发服务器
npm run dev

# 4. 在浏览器中打开
# 访问 http://localhost:3000
```

## ✅ 开发检查清单

在修改代码后，按照以下顺序执行：

```bash
# 1. 类型检查（必须）
npm run type-check

# 2. 运行相关测试（推荐运行单个测试）
npm test -- gameLogic.test.ts --run

# 3. 如果都通过，可以提交代码
```

## 📋 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |
| `npm run type-check` | TypeScript 类型检查 |
| `npm test` | 运行所有测试 |
| `npm test -- gameLogic.test.ts --run` | 运行单个测试文件 |

## 🎮 游戏操作

- **落子**：点击棋盘格子
- **悔棋**：点击"悔棋"按钮（仅游戏进行中可用）
- **重新开始**：点击"重新开始"按钮

## 📁 核心文件说明

- `src/types.ts` - 类型定义
- `src/utils/gameLogic.ts` - 游戏核心逻辑
- `src/hooks/useGameState.ts` - 游戏状态管理
- `src/components/GameBoard.tsx` - 棋盘组件
- `src/components/GameInfo.tsx` - 信息面板
- `src/components/Piece.tsx` - 棋子组件

## 🔧 代码规范

本项目遵循 `CLAUDE.md` 规范：

✅ **ES 模块**
```typescript
// ✅ 正确
import { useState } from 'react';

// ❌ 错误
const React = require('react');
```

✅ **解构导入**
```typescript
// ✅ 正确
import { useState, useEffect } from 'react';

// ❌ 避免
import React from 'react';
const { useState } = React;
```

✅ **中文注释**
```typescript
/**
 * 检查是否获胜
 * @param board - 棋盘状态
 * @returns 是否获胜
 */
function checkWin(board: Board): boolean {
  // 检查横向
  // ...
}
```

## 🧪 测试覆盖

- ✅ 棋盘创建
- ✅ 落子验证
- ✅ 横向五连检测
- ✅ 纵向五连检测
- ✅ 对角线五连检测
- ✅ 平局检测

## 💡 开发提示

1. **性能优先**：修改代码后优先运行单个测试文件，而不是整个测试套件
2. **类型安全**：完成代码后务必运行 `npm run type-check`
3. **代码注释**：所有公共函数和组件都有完整的中文注释
4. **不可变数据**：游戏逻辑使用不可变数据结构，避免副作用

## 🎯 项目特点

- 完全符合 CLAUDE.md 开发规范
- TypeScript 严格模式
- 完整的单元测试
- 响应式设计
- 清晰的代码结构
- 详细的中文注释

---

**开始游戏吧！** 🎮
