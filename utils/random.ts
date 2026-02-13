import { Position } from '../types';

/**
 * Calculates a random position within the window constraints,
 * ensuring the element stays within a padded area.
 */
export const getRandomPosition = (elementWidth: number, elementHeight: number, padding: number = 20): Position => {
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  const maxLeft = windowWidth - elementWidth - padding;
  const maxTop = windowHeight - elementHeight - padding;

  const randomLeft = Math.max(padding, Math.random() * maxLeft);
  const randomTop = Math.max(padding, Math.random() * maxTop);

  return { x: randomLeft, y: randomTop };
};
