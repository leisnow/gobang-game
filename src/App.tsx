import { useGameState } from './hooks/useGameState';
import { GameBoard } from './components/GameBoard';
import { GameInfo } from './components/GameInfo';
import './App.css';

/**
 * 五子棋游戏主组件
 *
 * 功能：
 * - 管理游戏状态
 * - 协调棋盘和信息面板
 * - 提供游戏控制功能
 */
export function App() {
  // 游戏状态管理
  const {
    board,
    currentPlayer,
    gameStatus,
    handleMove,
    resetGame,
    undoMove,
  } = useGameState(15);

  return (
    <div className="app">
      <div className="game-container">
        <GameBoard board={board} onCellClick={handleMove} />

        <GameInfo
          currentPlayer={currentPlayer}
          gameStatus={gameStatus}
          onReset={resetGame}
          onUndo={undoMove}
        />
      </div>
    </div>
  );
}
