/**
 * BACKTRACKING approach of solving Unique Paths problem.
 *
 * @param {number} width - Width of the board.
 * @param {number} height - Height of the board.
 * @param {number[][]} steps - The steps that have already been made.
 * @return {number} - Number of unique paths.
 */
export default function btUniquePaths(width, height, steps = [[0, 0]]) {
  // Validate board dimensions.
  if (
    !Number.isInteger(width)
    || !Number.isInteger(height)
    || width <= 0
    || height <= 0
  ) {
    throw new Error('Width and height must be positive integers.');
  }

  // Get the current position.
  const currentPos = steps[steps.length - 1];

  // Check if we've reached the destination.
  if (currentPos[0] === width - 1 && currentPos[1] === height - 1) {
    return 1;
  }

  let rightUniquePaths = 0;
  let downUniquePaths = 0;

  // Move right if possible.
  if (currentPos[0] < width - 1) {
    steps.push([currentPos[0] + 1, currentPos[1]]);

    rightUniquePaths = btUniquePaths(width, height, steps);

    // Backtrack.
    steps.pop();
  }

  // Move down if possible.
  if (currentPos[1] < height - 1) {
    steps.push([currentPos[0], currentPos[1] + 1]);

    downUniquePaths = btUniquePaths(width, height, steps);

    // Backtrack.
    steps.pop();
  }

  // Return the total number of unique paths.
  return rightUniquePaths + downUniquePaths;
}
