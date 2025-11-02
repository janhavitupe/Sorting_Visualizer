export function getHeapSortAnimations(array) {
  const animations = [];
  const arr = array.slice();

  function swap(i, j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    animations.push({
      type: "swap",
      indices: [i, j],
      heights: [arr[i], arr[j]],
    });
  }

  function heapify(n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

  
    if (left < n) {
      animations.push({ type: "compare", indices: [i, left] });
      animations.push({ type: "revert", indices: [i, left] });
      if (arr[left] > arr[largest]) largest = left;
    }
    if (right < n) {
      animations.push({ type: "compare", indices: [i, right] });
      animations.push({ type: "revert", indices: [i, right] });
      if (arr[right] > arr[largest]) largest = right;
    }

    if (largest !== i) {
      swap(i, largest);
      heapify(n, largest);
    }
  }

  const n = arr.length;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    swap(0, i); 
    heapify(i, 0); 
  }

  return animations;
}
