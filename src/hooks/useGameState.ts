import { useState, useCallback } from 'react';
import { type Board, type PieceType, type GameStatus, type Position } from '../types';
import {
  createEmptyBoard,
  isValidMove,
  placePiece,
  checkWin,
  isBoardFull,
} from '../utils/gameLogic';

/**
 * 游戏状态管理 Hook
 * @param boardSize - 棋盘大小
 * @returns 游戏状态和操作方法
 */
export function useGameState(boardSize: number = 15) {
  // 状态：棋盘数据
  const [board, setBoard] = useState<Board>(() => createEmptyBoard(boardSize));

  // 状态：当前玩家（黑棋先手）
  const [currentPlayer, setCurrentPlayer] = useState<PieceType>('black');

  // 状态：游戏状态
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');

  // 状态：历史记录
  const [history, setHistory] = useState<Position[]>([]);

  /**
   * 处理落子操作
   */
  const handleMove = useCallback(
    (position: Position) => {
      // 游戏已结束，不允许继续落子
      if (gameStatus !== 'playing') {
        return;
      }

      // 检查是否可以在该位置落子
      if (!isValidMove(board, position)) {
        return;
      }

      // 落子
      const newBoard = placePiece(board, position, currentPlayer);
      setBoard(newBoard);

      // 记录历史
      setHistory([...history, position]);

      // 检查是否获胜
      if (checkWin(newBoard, position, currentPlayer)) {
        setGameStatus(currentPlayer === 'black' ? 'blackWin' : 'whiteWin');
        return;
      }

      // 检查是否平局
      if (isBoardFull(newBoard)) {
        setGameStatus('draw');
        return;
      }

      // 切换玩家
      setCurrentPlayer(currentPlayer === 'black' ? 'white' : 'black');
    },
    [board, currentPlayer, gameStatus, history]
  );

  /**
   * 重置游戏
   */
  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard(boardSize));
    setCurrentPlayer('black');
    setGameStatus('playing');
    setHistory([]);
  }, [boardSize]);

  /**
   * 悔棋操作
   */
  const undoMove = useCallback(() => {
    // 没有历史记录或游戏已结束，不允许悔棋
    if (history.length === 0 || gameStatus !== 'playing') {
      return;
    }

    // 移除最后一步
    const newHistory = history.slice(0, -1);
    setHistory(newHistory);

    // 重建棋盘
    const newBoard = createEmptyBoard(boardSize);
    let player: PieceType = 'black';

    for (const pos of newHistory) {
      newBoard[pos.row][pos.col] = player;
      player = player === 'black' ? 'white' : 'black';
    }

    setBoard(newBoard);
    setCurrentPlayer(player);
  }, [history, gameStatus, boardSize]);

  return {
    board,
    currentPlayer,
    gameStatus,
    history,
    handleMove,
    resetGame,
    undoMove,
  };
}
