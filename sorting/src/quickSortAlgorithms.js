export function getQuickSortAnimations(array) {
  const animations = [];
  const arr = array.slice(); 

  function quickSortHelper(start, end) {
    if (start >= end) return;

    const pivotIdx = partition(start, end);
    quickSortHelper(start, pivotIdx - 1);
    quickSortHelper(pivotIdx + 1, end);
  }

  function partition(start, end) {
    const pivot = arr[end];
    let i = start;

    for (let j = start; j < end; j++) {
      animations.push({ type: "compare", indices: [j, end] });
      animations.push({ type: "revert", indices: [j, end] });

      if (arr[j] < pivot) {
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          animations.push({
            type: "swap",
            indices: [i, j],
            heights: [arr[i], arr[j]],
          });
        }
        i++;
      }
    }
    if (i !== end) {
      [arr[i], arr[end]] = [arr[end], arr[i]];
      animations.push({
        type: "swap",
        indices: [i, end],
        heights: [arr[i], arr[end]],
      });
    }

    return i;
  }

  quickSortHelper(0, arr.length - 1);
  return animations;
}
