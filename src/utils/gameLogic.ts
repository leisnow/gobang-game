import { type Board, type PieceType, type Position } from '../types';

/**
 * 创建空棋盘
 * @param size - 棋盘大小（默认 15x15）
 * @returns 初始化的空棋盘
 */
export function createEmptyBoard(size: number = 15): Board {
  return Array.from({ length: size }, () => Array(size).fill(null));
}

/**
 * 检查指定位置是否可以落子
 * @param board - 当前棋盘状态
 * @param position - 要检查的位置
 * @returns 是否可以落子
 */
export function isValidMove(board: Board, position: Position): boolean {
  const { row, col } = position;

  // 检查位置是否在棋盘范围内
  if (row < 0 || row >= board.length || col < 0 || col >= board[0].length) {
    return false;
  }

  // 检查该位置是否已有棋子
  return board[row][col] === null;
}

/**
 * 在指定位置落子
 * @param board - 当前棋盘状态
 * @param position - 落子位置
 * @param piece - 棋子类型
 * @returns 新的棋盘状态
 */
export function placePiece(
  board: Board,
  position: Position,
  piece: PieceType
): Board {
  const { row, col } = position;

  // 创建新棋盘（不修改原棋盘）
  const newBoard = board.map((rowArray) => [...rowArray]);
  newBoard[row][col] = piece;

  return newBoard;
}

/**
 * 检查是否有玩家获胜
 * @param board - 当前棋盘状态
 * @param position - 最后落子位置
 * @param piece - 最后落子类型
 * @returns 是否获胜
 */
export function checkWin(
  board: Board,
  position: Position,
  piece: PieceType
): boolean {
  if (!piece) return false;

  const { row, col } = position;
  const directions = [
    { dr: 0, dc: 1 },  // 横向
    { dr: 1, dc: 0 },  // 纵向
    { dr: 1, dc: 1 },  // 主对角线
    { dr: 1, dc: -1 }, // 副对角线
  ];

  // 检查四个方向
  for (const { dr, dc } of directions) {
    let count = 1; // 包含当前位置

    // 正方向计数
    count += countDirection(board, row, col, dr, dc, piece);

    // 反方向计数
    count += countDirection(board, row, col, -dr, -dc, piece);

    // 如果连续五个或以上，则获胜
    if (count >= 5) {
      return true;
    }
  }

  return false;
}

/**
 * 在指定方向上计算连续相同棋子的数量
 * @param board - 棋盘状态
 * @param row - 起始行
 * @param col - 起始列
 * @param dr - 行方向增量
 * @param dc - 列方向增量
 * @param piece - 要匹配的棋子类型
 * @returns 连续相同棋子的数量
 */
function countDirection(
  board: Board,
  row: number,
  col: number,
  dr: number,
  dc: number,
  piece: PieceType
): number {
  let count = 0;
  let r = row + dr;
  let c = col + dc;

  // 沿着指定方向计数，直到遇到不同棋子或边界
  while (
    r >= 0 &&
    r < board.length &&
    c >= 0 &&
    c < board[0].length &&
    board[r][c] === piece
  ) {
    count++;
    r += dr;
    c += dc;
  }

  return count;
}

/**
 * 检查棋盘是否已满（平局）
 * @param board - 当前棋盘状态
 * @returns 是否已满
 */
export function isBoardFull(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell !== null));
}
