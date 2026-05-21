export function quickSort(array) {
  let steps = [];
  let arr = [...array];

  function partition(low, high) {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({ array: [...arr], comparing: [j, high] });
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
  }

  function quick(low, high) {
    if (low < high) {
      let pi = partition(low, high);
      quick(low, pi - 1);
      quick(pi + 1, high);
    }
  }

  quick(0, arr.length - 1);
  steps.push({ array: [...arr], done: true });
  return steps;
}
