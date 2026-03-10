import { describe, it, expect } from 'vitest';
import {
  createEmptyBoard,
  isValidMove,
  placePiece,
  checkWin,
  isBoardFull,
} from '../utils/gameLogic';

describe('gameLogic', () => {
  describe('createEmptyBoard', () => {
    it('应该创建指定大小的空棋盘', () => {
      const board = createEmptyBoard(15);
      expect(board.length).toBe(15);
      expect(board[0].length).toBe(15);
      expect(board[0][0]).toBeNull();
    });
  });

  describe('isValidMove', () => {
    it('应该允许在空位置落子', () => {
      const board = createEmptyBoard(15);
      expect(isValidMove(board, { row: 0, col: 0 })).toBe(true);
    });

    it('应该拒绝在已有棋子的位置落子', () => {
      const board = createEmptyBoard(15);
      board[0][0] = 'black';
      expect(isValidMove(board, { row: 0, col: 0 })).toBe(false);
    });

    it('应该拒绝超出边界的位置', () => {
      const board = createEmptyBoard(15);
      expect(isValidMove(board, { row: -1, col: 0 })).toBe(false);
      expect(isValidMove(board, { row: 0, col: 15 })).toBe(false);
    });
  });

  describe('placePiece', () => {
    it('应该在指定位置放置棋子', () => {
      const board = createEmptyBoard(15);
      const newBoard = placePiece(board, { row: 0, col: 0 }, 'black');
      expect(newBoard[0][0]).toBe('black');
    });

    it('不应该修改原棋盘', () => {
      const board = createEmptyBoard(15);
      placePiece(board, { row: 0, col: 0 }, 'black');
      expect(board[0][0]).toBeNull();
    });
  });

  describe('checkWin', () => {
    it('应该检测横向五连', () => {
      const board = createEmptyBoard(15);
      // 放置五个黑子
      for (let i = 0; i < 5; i++) {
        board[0][i] = 'black';
      }
      expect(checkWin(board, { row: 0, col: 4 }, 'black')).toBe(true);
    });

    it('应该检测纵向五连', () => {
      const board = createEmptyBoard(15);
      // 放置五个白子
      for (let i = 0; i < 5; i++) {
        board[i][0] = 'white';
      }
      expect(checkWin(board, { row: 4, col: 0 }, 'white')).toBe(true);
    });

    it('应该检测对角线五连', () => {
      const board = createEmptyBoard(15);
      // 放置五个黑子
      for (let i = 0; i < 5; i++) {
        board[i][i] = 'black';
      }
      expect(checkWin(board, { row: 4, col: 4 }, 'black')).toBe(true);
    });

    it('四连不应该获胜', () => {
      const board = createEmptyBoard(15);
      // 只放置四个黑子
      for (let i = 0; i < 4; i++) {
        board[0][i] = 'black';
      }
      expect(checkWin(board, { row: 0, col: 3 }, 'black')).toBe(false);
    });
  });

  describe('isBoardFull', () => {
    it('空棋盘不应该是满的', () => {
      const board = createEmptyBoard(15);
      expect(isBoardFull(board)).toBe(false);
    });

    it('完全填满的棋盘应该是满的', () => {
      const board = createEmptyBoard(3);
      // 填满棋盘
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          board[i][j] = i % 2 === 0 ? 'black' : 'white';
        }
      }
      expect(isBoardFull(board)).toBe(true);
    });
  });
});
