import React, { useState, useEffect } from "react";
import "./compo.css";
import { bubbleSort } from "../algorithms/bubbleSort";
import { insertionSort } from "../algorithms/insertionSort";
import { quickSort } from "../algorithms/quickSort";
import { mergeSort } from "../algorithms/mergeSort";

function Visualizer({ triggerSort , setInfo , resett}) {
  const algoInfo = {
  bubble: {
    name: "Bubble Sort",
    time: "O(n²)",
    best: "Small datasets or nearly sorted arrays",
    disadvantages: "Very slow for large datasets; not efficient compared to others"
  },
  insertion: {
    name: "Insertion Sort",
    time: "O(n²) (O(n) in best case)",
    best: "Small datasets or when array is mostly sorted",
    disadvantages: "Inefficient on large, unsorted data"
  },
  quick: {
    name: "Quick Sort",
    time: "O(n log n) (worst O(n²))",
    best: "Large datasets, works well in practice due to cache efficiency",
    disadvantages: "Worst-case O(n²) if pivot selection is poor"
  },
  merge: {
    name: "Merge Sort",
    time: "O(n log n)",
    best: "Linked lists and large datasets where stability matters",
    disadvantages: "Needs extra space (O(n)), not in-place"
  }
};

  const [algorithm, setAlgorithm] = useState("");
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    resetArray();
  }, []);

  useEffect(() => {
    if (resett) {
     resetArray();
    }
  }, [resett]);

  useEffect(() => {
    if (triggerSort) startSort();
  }, [triggerSort]);

  const resetArray = () => {
    const arr = Array.from({ length: 111 }, () =>
      Math.floor(Math.random() * 100) + 5
    );
    setArray(arr);
    setSteps([]);
    setCurrentStep(0);
  };

  const startSort = () => {
    let stepsResult = [];
    if (algorithm === "bubble") stepsResult = bubbleSort(array);
    if (algorithm === "insertion") stepsResult = insertionSort(array);
    if (algorithm === "quick") stepsResult = quickSort(array);
    if (algorithm === "merge") stepsResult = mergeSort(array);

    setSteps(stepsResult);
    setCurrentStep(0);
  };

  useEffect(() => {
    if (steps.length > 0 && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 1);
      return () => clearTimeout(timer);
    }
  }, [steps, currentStep]);

  const displayArray =
    steps.length > 0 ? steps[currentStep].array : array;

  return (
    <div className="visualizer-panel">
      <select
  value={algorithm}
  onChange={(e) => {
    const selected = e.target.value;
    setAlgorithm(selected);
    if (algoInfo[selected]) {
      setInfo(algoInfo[selected]);
    }
  }}
>
  <option value="">Select Algorithm</option>
  <option value="bubble">Bubble Sort</option>
  <option value="insertion">Insertion Sort</option>
  <option value="quick">Quick Sort</option>
  <option value="merge">Merge Sort</option>
</select>


      <div className="bars">
        {displayArray.map((val, i) => (
          <div
            key={i}
            className="bar"
            style={{ height: `${val * 3}px` }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default Visualizer;
