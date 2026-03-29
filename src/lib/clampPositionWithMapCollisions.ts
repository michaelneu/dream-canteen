import clamp from "fbjs/lib/clamp";
import { BLOCK_SIZE, MOVEMENT_SPEED } from "../config";
import { Nullable } from "../types/Nullable";
import { AbilityType } from "./AbilityType";
import { LevelMap } from "./LevelMap";
import { getBlockContainingCoordinates } from "./getBlockContainingCoordinates";
import { BoundingBox } from "./BoundingBox";

const INTENT_ADJUSTMENT_STEP = 1; // pixels to adjust when trying to fit through gaps
const MAX_INTENT_ADJUSTMENT = 20; // maximum total adjustment attempted

function canMoveTo(x: number, y: number, levelMap: LevelMap): boolean {
  // Check the center point and the 4 corners - more lenient than checking all 8 points
  const testPoints = [
    { px: x + BLOCK_SIZE / 2, py: y + BLOCK_SIZE / 2 }, // center
    { px: x + BLOCK_SIZE / 4, py: y + BLOCK_SIZE / 4 }, // top-left inner
    { px: x + (3 * BLOCK_SIZE) / 4, py: y + BLOCK_SIZE / 4 }, // top-right inner
    { px: x + (3 * BLOCK_SIZE) / 4, py: y + (3 * BLOCK_SIZE) / 4 }, // bottom-right inner
    { px: x + BLOCK_SIZE / 4, py: y + (3 * BLOCK_SIZE) / 4 }, // bottom-left inner
  ];

  for (const point of testPoints) {
    const block = getBlockContainingCoordinates(
      point.px,
      point.py,
      levelMap.getAllNonFreeBlocks(),
    );
    if (block != null) {
      return false;
    }
  }
  return true;
}

function tryIntentBasedMovement(
  playerPosition: BoundingBox,
  intendedX: number,
  intendedY: number,
  deltaX: number,
  deltaY: number,
  levelMap: LevelMap,
): { x: number; y: number } {
  const currentX = playerPosition.getTopLeftX();
  const currentY = playerPosition.getTopLeftY();

  // If movement is not blocked, return intended position
  if (canMoveTo(intendedX, intendedY, levelMap)) {
    return { x: intendedX, y: intendedY };
  }

  // Try adjusting in small increments in both directions
  // Prioritize directions based on movement direction to feel natural
  const adjustments: Array<{ x: number; y: number }> = [];

  if (deltaX !== 0) {
    // Moving horizontally - prioritize Y adjustments
    for (
      let adjustment = INTENT_ADJUSTMENT_STEP;
      adjustment <= MAX_INTENT_ADJUSTMENT;
      adjustment += INTENT_ADJUSTMENT_STEP
    ) {
      adjustments.push({ x: 0, y: -adjustment }); // up
      adjustments.push({ x: 0, y: adjustment }); // down
    }
    // Also try combining with X adjustments
    for (
      let xAdj = INTENT_ADJUSTMENT_STEP;
      xAdj <= MAX_INTENT_ADJUSTMENT;
      xAdj += INTENT_ADJUSTMENT_STEP
    ) {
      for (
        let yAdj = INTENT_ADJUSTMENT_STEP;
        yAdj <= MAX_INTENT_ADJUSTMENT;
        yAdj += INTENT_ADJUSTMENT_STEP
      ) {
        adjustments.push({ x: -xAdj, y: -yAdj });
        adjustments.push({ x: -xAdj, y: yAdj });
      }
    }
  } else if (deltaY !== 0) {
    // Moving vertically - prioritize X adjustments
    for (
      let adjustment = INTENT_ADJUSTMENT_STEP;
      adjustment <= MAX_INTENT_ADJUSTMENT;
      adjustment += INTENT_ADJUSTMENT_STEP
    ) {
      adjustments.push({ x: -adjustment, y: 0 }); // left
      adjustments.push({ x: adjustment, y: 0 }); // right
    }
    // Also try combining with Y adjustments
    for (
      let xAdj = INTENT_ADJUSTMENT_STEP;
      xAdj <= MAX_INTENT_ADJUSTMENT;
      xAdj += INTENT_ADJUSTMENT_STEP
    ) {
      for (
        let yAdj = INTENT_ADJUSTMENT_STEP;
        yAdj <= MAX_INTENT_ADJUSTMENT;
        yAdj += INTENT_ADJUSTMENT_STEP
      ) {
        adjustments.push({ x: -xAdj, y: -yAdj });
        adjustments.push({ x: -xAdj, y: yAdj });
        adjustments.push({ x: xAdj, y: -yAdj });
        adjustments.push({ x: xAdj, y: yAdj });
      }
    }
  }

  // Try each adjustment and return the first valid one
  for (const adjustment of adjustments) {
    const testX = intendedX + adjustment.x;
    const testY = intendedY + adjustment.y;

    // Bounds check
    if (
      testX < 0 ||
      testX + BLOCK_SIZE > (levelMap.getColumns() - 1) * BLOCK_SIZE + BLOCK_SIZE
    ) {
      continue;
    }
    if (
      testY < 0 ||
      testY + BLOCK_SIZE > (levelMap.getRows() - 1) * BLOCK_SIZE + BLOCK_SIZE
    ) {
      continue;
    }

    if (canMoveTo(testX, testY, levelMap)) {
      return { x: testX, y: testY };
    }
  }

  // No adjustment found, return original position
  return { x: currentX, y: currentY };
}

export function clampPositionWithMapCollisions(
  playerPosition: BoundingBox,
  deltaX: number,
  deltaY: number,
  levelMap: LevelMap,
  specialAbility: Nullable<AbilityType>,
): BoundingBox {
  if (deltaX === 0 && deltaY === 0) {
    return playerPosition;
  }

  const movementSpeed =
    specialAbility === AbilityType.MoveFast
      ? MOVEMENT_SPEED * 2
      : MOVEMENT_SPEED;

  deltaX *= movementSpeed;
  deltaY *= movementSpeed;

  let nextX = clamp(
    playerPosition.getTopLeftX() + deltaX,
    0,
    (levelMap.getColumns() - 1) * BLOCK_SIZE,
  );

  let nextY = clamp(
    playerPosition.getTopLeftY() + deltaY,
    0,
    (levelMap.getRows() - 1) * BLOCK_SIZE,
  );

  if (
    nextX === playerPosition.getTopLeftX() &&
    nextY === playerPosition.getTopLeftY()
  ) {
    return playerPosition;
  }

  if (specialAbility === AbilityType.NoClip) {
    return new BoundingBox(nextX, nextY);
  }

  // Use intent-based movement to help player fit through gaps
  const adjusted = tryIntentBasedMovement(
    playerPosition,
    nextX,
    nextY,
    deltaX,
    deltaY,
    levelMap,
  );

  return new BoundingBox(adjusted.x, adjusted.y);
}
