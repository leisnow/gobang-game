import { type PieceType, type GameStatus } from '../types';
import './GameInfo.css';

/**
 * 游戏信息面板组件属性
 */
interface GameInfoProps {
  /** 当前玩家 */
  currentPlayer: PieceType;
  /** 游戏状态 */
  gameStatus: GameStatus;
  /** 重置游戏回调 */
  onReset: () => void;
  /** 悔棋回调 */
  onUndo: () => void;
}

/**
 * 游戏信息面板组件
 *
 * 功能：
 * - 显示当前玩家
 * - 显示游戏结果
 * - 提供重新开始和悔棋按钮
 *
 * @example
 * <GameInfo
 *   currentPlayer={currentPlayer}
 *   gameStatus={gameStatus}
 *   onReset={resetGame}
 *   onUndo={undoMove}
 * />
 */
export function GameInfo({
  currentPlayer,
  gameStatus,
  onReset,
  onUndo,
}: GameInfoProps) {
  /**
   * 获取状态文本
   */
  const getStatusText = (): string => {
    switch (gameStatus) {
      case 'playing':
        return `当前玩家: ${currentPlayer === 'black' ? '黑棋' : '白棋'}`;
      case 'blackWin':
        return '🎉 黑棋获胜！';
      case 'whiteWin':
        return '🎉 白棋获胜！';
      case 'draw':
        return '平局！';
      default:
        return '';
    }
  };

  return (
    <div className="game-info">
      <h1>五子棋</h1>

      <div className="status">{getStatusText()}</div>

      <div className="controls">
        <button className="btn btn-primary" onClick={onReset}>
          重新开始
        </button>

        <button
          className="btn btn-secondary"
          onClick={onUndo}
          disabled={gameStatus !== 'playing'}
        >
          悔棋
        </button>
      </div>

      <div className="rules">
        <h3>游戏规则</h3>
        <ul>
          <li>黑棋先手</li>
          <li>轮流落子</li>
          <li>横、竖、斜连成五子获胜</li>
        </ul>
      </div>
    </div>
  );
}
