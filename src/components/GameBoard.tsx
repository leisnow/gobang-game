import { type Board, type Position } from '../types';
import { Piece } from './Piece';
import './GameBoard.css';

/**
 * 游戏棋盘组件属性
 */
interface GameBoardProps {
  /** 棋盘数据 */
  board: Board;
  /** 点击格子的回调 */
  onCellClick: (position: Position) => void;
}

/**
 * 游戏棋盘组件
 *
 * 功能：
 * - 渲染 15x15 的棋盘
 * - 显示已落的棋子
 * - 处理用户点击落子
 *
 * @example
 * <GameBoard board={board} onCellClick={handleMove} />
 */
export function GameBoard({ board, onCellClick }: GameBoardProps) {
  /**
   * 处理格子点击事件
   */
  const handleCellClick = (row: number, col: number) => {
    onCellClick({ row, col });
  };

  return (
    <div className="game-board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="board-cell"
              onClick={() => handleCellClick(rowIndex, colIndex)}
            >
              <Piece type={cell} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
