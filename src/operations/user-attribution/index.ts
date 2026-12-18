// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * User Attribution Module
 *
 * Composes the per-message `[@username]:` sender prefix applied at the
 * send boundary for every genuine user turn.
 */

export { formatUserTurn, shouldAttribute, shouldAttributeSession } from './formatter.js';
