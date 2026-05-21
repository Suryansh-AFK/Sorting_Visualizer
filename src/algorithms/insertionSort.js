export function insertionSort(array) {
  let steps = [];
  let arr = [...array];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      steps.push({ array: [...arr], comparing: [j, j + 1] });
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
    steps.push({ array: [...arr], comparing: [j + 1, i] });
  }
  steps.push({ array: [...arr], done: true });
  return steps;
}
