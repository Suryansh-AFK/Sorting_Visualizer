export function mergeSort(array) {
  let steps = [];
  let arr = [...array];

  function merge(l, m, r) {
    let n1 = m - l + 1;
    let n2 = r - m;

    let L = arr.slice(l, m + 1);
    let R = arr.slice(m + 1, r + 1);

    let i = 0, j = 0, k = l;

    while (i < n1 && j < n2) {
      steps.push({ array: [...arr], comparing: [l + i, m + 1 + j] });
      if (L[i] <= R[j]) {
        arr[k] = L[i];
        i++;
      } else {
        arr[k] = R[j];
        j++;
      }
      k++;
    }

    while (i < n1) {
      arr[k] = L[i];
      i++; k++;
    }

    while (j < n2) {
      arr[k] = R[j];
      j++; k++;
    }
  }

  function mergeSortRec(l, r) {
    if (l >= r) return;
    let m = Math.floor((l + r) / 2);
    mergeSortRec(l, m);
    mergeSortRec(m + 1, r);
    merge(l, m, r);
  }

  mergeSortRec(0, arr.length - 1);
  steps.push({ array: [...arr], done: true });
  return steps;
}
