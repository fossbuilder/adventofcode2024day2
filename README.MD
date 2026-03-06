# Advent of Code 2024, Day 2
## A Simple Node+Javascript Solution to the [Advent of Code 2024, Day 2 Challenge](https://adventofcode.com/2024/day/2)

### Installation
This is a Node.js project. Install Node.js v22.20.0 or newer from [Node.js](https://nodejs.org/en/download)

After cloning this repo, run:
```
npm install
```

### Usage
After installation, run ```Node``` with ```index.js``` and pass in the path to your reports file as the only argument:
```
node index.js <reports filepath>
```

The Advent of Code challenge returns reports in a file called 'input.txt', so a good usage example is:
```
node index.js ./input.txt
```

### Developers
There is a ```start``` script provided in the Node.js package. It assumes your file to be ```./input.txt```.
```
npm run start
```

#### NOTE
This project has been tested on Windows only. If anyone can test on Linux, please let me know.

### Technical Decisions
Based on the assumption that the user is in control of all input data, given the need rapid development, the fact that this is not meant to be production code, and the conscious choice of simplicity, some technical decisions are as follows:
1) No error checking
2) No validation of input data, assuming all input is valid.
3) Optimized for readability, and then memory complexity.

In the code, readability and simplicity were chosen, where ever possible.
For memory optimization, and given that there is no context needed between reports, the input file is processed report by report, i.e. line by line,

To test for increasing or decreasing reports, the code sorts in both directions, and does a by-value equality check for each.
Comparisons are done by value, rather than converting to strings and attempting a lexographical comparison.

To check if all value pairs are in range, logic is written to take place in allocated memory as much as possible, with minimal copying of arrays.

### License
This code is provided under an MIT license.

*Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:*

*The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.*

*THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.*

---
Copyright © 2026, Philip Foss.
