---
layout: default
title: "Empirical Comparison Report"
---

**Friday, March 12th by 11:59pm** Late assignments will be penalized 20% per day.

Use the following [template](template.docx).

## Empirical Sorting Comparison

The purpose of this assignment is to compare the various sorting algorithms implemented in assignments 1, 2, and 3.

## Intermediate Submissions

There will be multiple intermediate submission for this report. For each of the first three assignments, complete the appropriate sections of the report template and upload a .pdf to Canvas with each assignment. These sections should include

> - Graphs of the data (as points) for both element ranges along with asymptotic "best fit" curves
> - A brief discussion regarding differences (if any) between the empirical constants for the asymptotic "best fits" for the two element ranges. Explain why there are or are not differences. 
> - Graphs of the data (as points) for "small" data sets (n < 512) along with asymptotic "best fit" curves
> - A brief discussion regarding how well the asymptotic behavior matches the empirical data for small data sets
> - Data tables and source code for **only** the sort functions in the appendix at the end of the report

## Final Submission

Complete the remaining sections of the template by creating additional plots with discussions *comparing* the various sorting algorithms. The discussion should refer to the graphs when appropriate to illustrate each aspect.

### Large Set Comparison (i.e. large n)

> -   Create a plot of *all* the sorting algorithms on one plot for the large element range (i.e. element values in the range [1 -> 32768]. Which sorts have the best runtime for *large* data sets for *large* element ranges?
> -   Create a plot of *all* the sorting algorithms on one plot for the small element range (i.e. element values in the range [1 -> 1024].Which sorts have the best runtime for *large* data sets for *small* element ranges?
> -   For which (large) ranges of n are different sorts most efficient?
> -   Create a plot of *just* the *n lg n* sorting algorithms for both element ranges on one plot. Which are most efficient both in terms of runtime and memory usage? Briefly explain the behavior you observed. 

### Small Set Comparison (i.e. small n < 512)

> -   Create a plot of *all* the sorting algorithms on one plot for the large element range (i.e. element values in the range [1 -> 32768]. Which sorts have the best runtime for *large* data sets for *large* element ranges?
> -   Create a plot of *all* the sorting algorithms on one plot for the small element range (i.e. element values in the range [1 -> 1024].Which sorts have the best runtime for *large* data sets for *small* element ranges?
> -   For which (small) ranges of n are different sorts most efficient?
> -   Create a plot of *just* the *n lg n* sorting algorithms for both element ranges on one plot. Which are most efficient both in terms of runtime and memory usage? Briefly explain the behavior you observed. 

### Conclusion

**SUMMARIZE** the results by describing under what conditions you would select different sorts, i.e. if you were asked to sort a data set, what criteria would you use in making your selection?

### Appendix

Complete the summary table listing the sort method, asymptotic behavior, and approximated asymptotic "best-fit" constants.

Provide tables of the empirical data (**not** the calculated curve fit data).

Provide source code for **only** the sort functions.

## Grading

-   Insertion Sort - 10 points
    > -   Graph of large *n* - 2 points
    > -   Discussion of differences between element ranges - 3 points
    > -   Graph of small *n* - 2 points
    > -   Discussion of asymptotic fit - 3 points
-   Merge Sort - 10 points
    > -   Graph of large *n* - 2 points
    > -   Discussion of differences between element ranges - 3 points
    > -   Graph of small *n* - 2 points
    > -   Discussion of asymptotic fit - 3 points
-   Heap Sort - 10 points
    > -   Graph of large *n* - 2 points
    > -   Discussion of differences between element ranges - 3 points
    > -   Graph of small *n* - 2 points
    > -   Discussion of asymptotic fit - 3 points
-   Quick Sort - 10 points
    > -   Graph of large *n* - 2 points
    > -   Discussion of differences between element ranges - 3 points
    > -   Graph of small *n* - 2 points
    > -   Discussion of asymptotic fit - 3 points
-   Counting Sort - 10 points
    > -   Graph of large *n* - 2 points
    > -   Discussion of differences between element ranges - 3 points
    > -   Graph of small *n* - 2 points
    > -   Discussion of asymptotic fit - 3 points
-   Large Set Comparison - 15 points
    > -   Large element range - 4 points
    > -   Small element range - 4 points
    > -   Discussion of efficiency - 3 points
    > -   *n* lg *n* sort comparison - 4 points
-   Small Set Comparison - 15 points
    > -   Large element range - 4 points
    > -   Small element range - 4 points
    > -   Discussion of efficiency - 3 points
    > -   *n* lg *n* sort comparison - 4 points
-   Conclusion - 5 points
-   Appendix - 10 points
    > -   asymptotic constants - 4 points
    > -   empirical data - 3 points
    > -   source code - 3 points
-   Writing quality - 5 points

**Upload** a .pdf file to Canvas by **Friday, March 12 at 11:59pm**
