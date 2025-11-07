const { mergeTimeRanges } = require('./my-module.js');

// Example 1
const example1 = {
  ranges: [
    [1000, 2000],
    [2500, 4000],
    [3900, 4100],
    [8000, 9000],
    [9050, 9500]
  ],
  threshold: 200,
  expected: [
    [1000, 2000],
    [2500, 4100],
    [8000, 9500]
  ]
};

console.log('Example 1 merged output:', mergeTimeRanges(example1.ranges, example1.threshold));
// console.log('Expected Output:', example1.expected);

// Example 2
const example2 = {
  ranges: [
    [0, 10],
    [15, 20],
    [25, 30]
  ],
  threshold: 4,
  expected: [
    [0, 10],
    [15, 20],
    [25, 30]
  ]
};

console.log('Example 2 merged output:', mergeTimeRanges(example2.ranges, example2.threshold));
// console.log('Expected Output:', example2.expected);

// Example 3
const example3 = {
  ranges: [
    [0, 10],
    [12, 15],
    [17, 25],
    [27, 35]
  ],
  threshold: 3,
  expected: [
    [0, 35]
  ]
};

console.log('Example 3 merged output:', mergeTimeRanges(example3.ranges, example3.threshold));
// console.log('Expected Output:', example3.expected);