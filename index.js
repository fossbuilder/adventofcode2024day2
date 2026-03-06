/**
 * A simple Node+Javascript solution to the challenge at https://adventofcode.com/2024/day/2
 
 * Copyright 2026 Philip Foss

 * Permission is hereby granted, free of charge, to any person obtaining a copy of this 
 * software and associated documentation files (the "Software"), to deal in the Software 
 * without restriction, including without limitation the rights to use, copy, modify, 
 * merge, publish, distribute, sublicense, and/or sell copies of the Software, and to 
 * permit persons to whom the Software is furnished to do so, subject to the following 
 * conditions:

 * The above copyright notice and this permission notice shall be included in all copies or 
 * substantial portions of the Software.

 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, 
 * INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR 
 * PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE 
 * FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, 
 * TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE 
 * OR OTHER DEALINGS IN THE SOFTWARE.
 */

/**
 * Logs the safe report count to the console.
 * For the definition of 'safe', see https://adventofcode.com/2024/day/2
 * 
 * Takes the path to the file containing reports as the only argument.
 */
const readline = require('readline');
const fs = require("fs");

var count = 0;

readline.createInterface({
  input: fs.createReadStream(process.argv[2], "utf8"),
  crlfDelay: Infinity
})
  .on('line', (report) => {
    if (isReportSafe(parseReport(report))) { count++; }
  })
  .on('close', () => { console.log(`${count}`); });

  
function parseReport(line) {
  return line
    .trim()
    .split(/\s+/).map(Number);
}

function isReportSafe(report) {
  return isUnsortedReportSafe(report, (a, b) => a - b) | isUnsortedReportSafe(report, (a, b) => b - a);
}

function isUnsortedReportSafe(report, comparison) {
  const sortedReport = report.toSorted(comparison);
  return report.every((val, i) => val === sortedReport[i]) && areReportValuesInRange(sortedReport);
}

function areReportValuesInRange(report) {
  for (let i = 1; i < report.length; i++) {
    if (report[i] === report[i - 1] || Math.abs(report[i] - report[i - 1]) > 3) { return false; }
  }
  return true;
}
