/**
 * Formate les secondes en MM:SS
 * @param {number} seconds - Durée en secondes
 * @returns {string} Durée formatée
 */
export function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
