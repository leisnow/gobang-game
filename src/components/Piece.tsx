import { type PieceType } from '../types';
import './Piece.css';

/**
 * 棋子组件属性
 */
interface PieceProps {
  /** 棋子类型 */
  type: PieceType;
}

/**
 * 棋子组件
 *
 * 功能：
 * - 渲染黑色或白色棋子
 * - 空位置不渲染
 *
 * @example
 * <Piece type="black" />
 */
export function Piece({ type }: PieceProps) {
  if (!type) return null;

  return <div className={`piece piece-${type}`} />;
}
