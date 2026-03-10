/**
 * 棋子类型
 */
export type PieceType = 'black' | 'white' | null;

/**
 * 棋盘位置
 */
export interface Position {
  /** 行索引 */
  row: number;
  /** 列索引 */
  col: number;
}

/**
 * 游戏状态
 */
export type GameStatus = 'playing' | 'blackWin' | 'whiteWin' | 'draw';

/**
 * 棋盘数据类型
 */
export type Board = PieceType[][];
