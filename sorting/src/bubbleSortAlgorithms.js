export function getBubbleSortAnimations(array) {
  const animations = [];
  const arr = array.slice();

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      
      animations.push({ type: "compare", indices: [j, j + 1] });
      animations.push({ type: "revert", indices: [j, j + 1] });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        animations.push({
          type: "swap",
          indices: [j, j + 1],
          heights: [arr[j], arr[j + 1]],
        });
      }
    }
  }

  return animations;
}
