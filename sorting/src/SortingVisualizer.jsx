import React from 'react';
import {getMergeSortAnimations} from './sortingAlgorithms.js';
import './SortingVisualizer.css';
import { getBubbleSortAnimations } from './bubbleSortAlgorithms.js';
import { getQuickSortAnimations } from './quickSortAlgorithms.js';
import { getHeapSortAnimations } from './heapSort.js';

const ANIMATION_SPEED_MS = 1;
const NUMBER_OF_ARRAY_BARS = 215;
const PRIMARY_COLOR = 'turquoise';
const SECONDARY_COLOR = 'red';

export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      array: [],
    };
  }

  componentDidMount() {
    this.resetArray();
  }

  resetArray() {
    const array = [];
    for (let i = 0; i < NUMBER_OF_ARRAY_BARS; i++) {
      array.push(randomIntFromInterval(5, 500));
    }
    this.setState({array});
  }

  mergeSort() {
    const animations = getMergeSortAnimations(this.state.array);
    for (let i = 0; i < animations.length; i++) {
      const arrayBars = document.getElementsByClassName('array-bar');
      const isColorChange = i % 3 !== 2;
      if (isColorChange) {
        const [barOneIdx, barTwoIdx] = animations[i];
        const barOneStyle = arrayBars[barOneIdx].style;
        const barTwoStyle = arrayBars[barTwoIdx].style;
        const color = i % 3 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR;
        setTimeout(() => {
          barOneStyle.backgroundColor = color;
          barTwoStyle.backgroundColor = color;
        }, i * ANIMATION_SPEED_MS);
      } else {
        setTimeout(() => {
          const [barOneIdx, newHeight] = animations[i];
          const barOneStyle = arrayBars[barOneIdx].style;
          barOneStyle.height = `${newHeight}px`;
        }, i * ANIMATION_SPEED_MS);
      }
    }
  }


quickSort() {
  const animations = getQuickSortAnimations(this.state.array);
  const arrayBars = document.getElementsByClassName('array-bar');

  animations.forEach((animation, i) => {
    const { type, indices, heights } = animation;

    if (type === "compare" || type === "revert") {
      const [barOneIdx, barTwoIdx] = indices;
      const barOneStyle = arrayBars[barOneIdx]?.style;
      const barTwoStyle = arrayBars[barTwoIdx]?.style;
      if (!barOneStyle || !barTwoStyle) return;

      const color = type === "compare" ? SECONDARY_COLOR : PRIMARY_COLOR;
      setTimeout(() => {
        barOneStyle.backgroundColor = color;
        barTwoStyle.backgroundColor = color;
      }, i * ANIMATION_SPEED_MS);

    } else if (type === "swap") {
      const [barOneIdx, barTwoIdx] = indices;
      const [heightOne, heightTwo] = heights;
      const barOneStyle = arrayBars[barOneIdx]?.style;
      const barTwoStyle = arrayBars[barTwoIdx]?.style;
      if (!barOneStyle || !barTwoStyle) return;

      setTimeout(() => {
        barOneStyle.height = `${heightOne}px`;
        barTwoStyle.height = `${heightTwo}px`;
      }, i * ANIMATION_SPEED_MS);
    }
  });
}





heapSort() {
  const animations = getHeapSortAnimations(this.state.array);
  const arrayBars = document.getElementsByClassName('array-bar');

  animations.forEach((animation, i) => {
    const { type, indices, heights } = animation;

    if (type === "compare" || type === "revert") {
      const [barOneIdx, barTwoIdx] = indices;
      const barOneStyle = arrayBars[barOneIdx]?.style;
      const barTwoStyle = arrayBars[barTwoIdx]?.style;
      if (!barOneStyle || !barTwoStyle) return;

      const color = type === "compare" ? SECONDARY_COLOR : PRIMARY_COLOR;
      setTimeout(() => {
        barOneStyle.backgroundColor = color;
        barTwoStyle.backgroundColor = color;
      }, i * ANIMATION_SPEED_MS);

    } else if (type === "swap") {
      const [barOneIdx, barTwoIdx] = indices;
      const [heightOne, heightTwo] = heights;
      const barOneStyle = arrayBars[barOneIdx]?.style;
      const barTwoStyle = arrayBars[barTwoIdx]?.style;
      if (!barOneStyle || !barTwoStyle) return;

      setTimeout(() => {
        barOneStyle.height = `${heightOne}px`;
        barTwoStyle.height = `${heightTwo}px`;
      }, i * ANIMATION_SPEED_MS);
    }
  });
}





bubbleSort() {
  const animations = getBubbleSortAnimations(this.state.array);
  const arrayBars = document.getElementsByClassName('array-bar');

  animations.forEach((animation, i) => {
    const { type, indices, heights } = animation;

    if (type === "compare" || type === "revert") {
      const [barOneIdx, barTwoIdx] = indices;
      const barOneStyle = arrayBars[barOneIdx]?.style;
      const barTwoStyle = arrayBars[barTwoIdx]?.style;
      if (!barOneStyle || !barTwoStyle) return;

      const color = type === "compare" ? SECONDARY_COLOR : PRIMARY_COLOR;
      setTimeout(() => {
        barOneStyle.backgroundColor = color;
        barTwoStyle.backgroundColor = color;
      }, i * ANIMATION_SPEED_MS);

    } else if (type === "swap") {
      const [barOneIdx, barTwoIdx] = indices;
      const [heightOne, heightTwo] = heights;
      const barOneStyle = arrayBars[barOneIdx]?.style;
      const barTwoStyle = arrayBars[barTwoIdx]?.style;
      if (!barOneStyle || !barTwoStyle) return;

      setTimeout(() => {
        barOneStyle.height = `${heightOne}px`;
        barTwoStyle.height = `${heightTwo}px`;
      }, i * ANIMATION_SPEED_MS);
    }
  });
}



  render() {
    const { array } = this.state;

    return (
      <div className="sorting-visualizer">
        <div className="array-container">
          {array.map((value, idx) => (
            <div
              className="array-bar"
              key={idx}
              style={{ height: `${value}px` }}
            ></div>
          ))}
        </div>

        
        <div className="button-row">
          <button onClick={() => this.resetArray()}>Generate New Array</button>
          <button onClick={() => this.mergeSort()}>Merge Sort</button>
          <button onClick={() => this.quickSort()}>Quick Sort</button>
          <button onClick={() => this.heapSort()}>Heap Sort</button>
          <button onClick={() => this.bubbleSort()}>Bubble Sort</button>
        </div>
      </div>
    );
  }
}


function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function arraysAreEqual(arrayOne, arrayTwo) {
  if (arrayOne.length !== arrayTwo.length) return false;
  for (let i = 0; i < arrayOne.length; i++) {
    if (arrayOne[i] !== arrayTwo[i]) {
      return false;
    }
  }
  return true;
}