---
layout: default
title: "Lecture 2: Insertion Sort - Analysis"
---

As a reminder, the pseudocode for *Insertion Sort* is:

    INSERTION-SORT(A,n)
    1  for i = 2 to n
    2     key = A[i]
    3     // Insert A[i] into the sorted subarray A[1:i-1]
    4     j = i - 1
    5     while j > 0 and A[j] > key
    6        A[j+1] = A[j]
    7        j = j - 1
    8     A[j+1] = key

Previously we proved that the algorithm was correct, i.e. will accomplish the desired results. We will now determine how *efficient* the algorithm is in order to *compare* it with other algorithms that perform the same task.

Assumptions
===========

For all analysis in this course we assume that the algorithm will be implemented by a *program* run on a *generic computer*, i.e. single processor with random access memory (parallel algorithms are beyond the scope of this course but are extremely important in today's computing environments).

We will define the *input size*, *n*, to typically be the number of elements in the input set (but it could represent the number of bits in a representation or other appropriate enumeration). The *running time* will then be the total number of execution steps as a function of *n* the algorithm takes to complete. We will assume that each line of pseudocode executes in a *constant* amount of time (although that amount may vary from line to line). Thus we multiply the (constant) time each line takes to execute by the number of times the line executes to find a cost per line and then sum the costs of all lines to give the *run time* of the algorithm.

Exact Analysis
==============

For the while loop in insertion sort, we will define an **indicator** variable *t*<sub>i</sub> which will essentially "count" the number of times the *while statement* executes for outer loop iteration *i* (which is variable depending on when the while condition terminates the loop). Thus, the total number of times the while statement will execute is given by 

> ![image](images/lecture02/whilesum.png)

**Note:** The actual statements in the *loop body* (i.e. lines 6 an 7) will execute one *less* time than the while statement *for each* iteration of the outer loop.

Run Time Cost
-------------

The run time for insertion sort can then be tabulated as

> ![image](images/lecture02/inserttable.png)

We then multiply the cost per line with the number of times the line executes and add them up giving

> ![image](images/lecture02/insertgeneral.png)

where the *c*<sub>i</sub>'s are the cost of each line (noting that *c*<sub>3</sub> = 0 since line 3 is a comment).

We will now evaluate the while loop summations for the *best* and *worst* cases.

*Case 1: Best Case*

The best case for insertion sort is when the input array is *already sorted*, in which case the while loop body *never* executes. Thus *t*<sub>i</sub> = 1 for all *i* giving (using Appendix A of CLRS to evaluate the summation)

> ![image](images/lecture02/bestsum1.png)

i.e. the while condition (line 5) executes the same number of times as the other statements in the outer loop. Furthermore, for the statements *inside* the while loop

> ![image](images/lecture02/bestsum2.png)

i.e. the statements in the while body (lines 6 and 7) *never* execute.

Thus the total run time reduces to

> ![image](images/lecture02/insertbest.png)

which is a *linear* function of *n*.

*Case 2: Worst Case*

The worst case for insertion sort is when the input array is in *reverse* (decreasing) *sorted order*, in which case the key will *always* be greater than the preceding elements. Thus the while loop will terminate when *j* = 0 (since *j* is decremented from its initial value of *i-1* each iteration of the while loop) giving the maximum number of times the *while statement* will execute as (again using Appendix A of CLRS)

> ![image](images/lecture02/worstsum1.png)

and the statements inside the loop 

> ![image](images/lecture02/worstsum2.png)

Thus the total run time becomes

> ![image](images/lecture02/insertworst.png)

which is a *quadratic* function of *n*.

Usually we are only concerned with the *worst case* behavior for several reasons

> -   it gives an upper bound on the run time
> -   it occurs often for certain problems, e.g. searching for a non-existant element
> -   average case is usually close to the worst case, e.g. for insertion sort average case has *w*<sub>ji</sub> = 1 roughly *half* of the maximum number of iterations for the while loop which still gives quadratic run time (only with different constants)

Asymptotic Analysis
===================

As far as the run time dependency on *n*, the actual statement execution times are irrelevant, i.e. the *c*<sub>i</sub>'s can simply be lumped together. Furthermore as *n* becomes large (i.e. asymptotically), the highest order term will ultimately dominate the *growth* of the function (and is known as the measure of the *order of growth*). Finally we ignore the leading constant to give the *asymptotic* run time of insertion sort as O (n<sup>2</sup>), i.e. grows *no worse* than quadratically as *n* gets large. Later we will formally define the various asymptotic bounds.

Note: Asymptotic notation gives the *rate of growth*, i.e. performance, of the run time for *large input sizes* and is **not** a measure of the *particular* run time for a specific input size (which should be done empirically).

Empirical Analysis
==================

While asymptotic analysis only keeping the highest order term, often we would like to empirically measure the actual runtime of an algorithm as a function of input size to get an *estimate* of the *constant* for the highest order term. This can be useful when comparing algorithms with similar asymptotic behaviour as well as determine where the algorithm exhibits "sufficiently large" behavior.

Implementation
--------------

Our first step in benchmarking an algorithm is to implement the pseudocode in a programming language of our choice. The selected language should **not** affect the asymptotic behavior of the algorithm since the analysis is based on the pseudocode operation. The empirical behavior, however, can be affected by programming language and/or system used if our metric is "clock time", i.e. the actual time it takes the algorithm to complete. Thus to make our measurements more consistent across systems, we will instead use a *counter* to simply count each execution of a line of pseudocode, i.e. essentially upper-bounding the execution time of *any* line of code by a constant. So as we implement the pseudocode, we simply increment a counter variable to accumulate the number of statements executed, ignoring the fact that one line of pseudocode may require several lines of actual code depending on the language used. Some general guidelines for properly counting are

> -   Function call statements **DO NOT** increment the counter since their runtime is evaluated by the execution of the function.

> -   Return statement **DO NOT** increment the counter.

> -   Loop statements, i.e. **for** and **while**, will execute *one more* time than the statements in the loop body. Hence a counter can be added both within and after the loop statement as follows

    for (...) {
       count++;
       // Body of loop
    }
    count++;
    
    while (...) {
       count++;
       // Body of loop
    }
    count++;
        
> -   For logical structures, i.e.**if**, **if/else**, **if/else if/ else**, there will need to be counters in *each* branch for the *total* number of conditions to ensure proper counting dependent on which branch executes. Note: if there is no **else** branch, one should be added with simply the count increment in the case when the condition is false to properly count the evaluation of the condition 

    if (...) {
       count++;
       // Body of if
    } else {
       count++;
    }
    
    if (...) {
       count++;
       // Body of if branch
    } else {
       count++;
       // Body of else branch
    }

    if (...) {
       count++;
       // Body of first if branch
    } else if (...) {
       count += 2;
       // Body of second if branch
    } else if (...) {
       count += 3;
       // Body of third if branch
    } else {
       count += however many if conditions there are
       // Body of else branch
    }

The following example shows the pseudocode for bubble sort and the corresponding C implementation with added counter increments

> ![image](images/lecture02/bubblesort.png)

Note that even though the exchange takes *three* lines of C code, we only count the entire sequence *once* as it represents a single line of pseudocode.

Data Collection
---------------

Once the implementation is verified to be working, data can be generated for random inputs of various sizes and/or element ranges. For example, a table of output data for the bubble sort implementation where the first column represents the input *size*, i.e. number of elements in the input array, the second column is the average counts when run on arrays with elements in the small range [1->1024], and the third column is the average counts when run on arrays with elements in the large range [1->32768]. Here is a sample csv file containing the data [BubbleData.csv](images/lecture02/BubbleData.csv) which can be imported into Excel (or other spreadsheet program) 

> n                   |Bubble-1024         |Bubble-32768         |
> --------------------|--------------------|--------------------|
> 16                  |337                 |341                 |
> 32                  |1312                |1325                |
> 64                  |5092                |5164                |
> 128                 |20513               |20598               |
> 256                 |81858               |81455               |
> 512                 |325107              |328957              |
> 1024                |1313036             |1311527             |
> 2048                |5250859             |5235204             |
> 4096                |20923727            |20961492            |
> 8192                |83938403            |83937509            |
> 16384               |335134521           |335295724           |
> 32768               |1339815632          |1343230278          |
> 65536               |1070383972          |1068059893          |

Graphical Evaluation
--------------------

**Plotting The Data**

Using a graphing program, e.g. spreadsheet, the data can be displayed graphically. Since these are empirical data points, they should appear on the graph only as points. Use a *scatter plot* such that *n* is the x axis and the runtime values are the y axis. 

> ![image](images/lecture02/bubbledata.png)

Note that for this example the two data sets are very close, thus the data points overlap. Furthermore, note that the last data point seems to be out of place with the other data. This may indicate an error in the code, or more likely in this case a numerical precision overflow. Thus this bad data point should be removed prior to fitting an asymptotic trend curve.

**Adding a Trend Curve**

Given that the asymptotic behavior for bubble sort is O(n<sup>2</sup>), we wish to fit a quadratic of the form **cn**<sup>2</sup> to the empirical data points. However, since this asymptotic bound is only valid for *sufficiently large* input sizes, the curve should be biased to fit the larger input size data points more closely than the smaller input sizes. We will accomplish this by simply creating additional column(s) in our table that **calculates** the asymptotic values for a chosen value of **c** from the input size rather than attempt to use a regression curve fit. We can then add this column to the scatter plot displaying it as a *curve* rather than *points* and adjust *c* until the curve fits the larger points well.

> n                   | Bubble - 1024      | Bubble - 32768     |1.3 n^2             |
> --------------------|--------------------|--------------------|--------------------|
> 16                  |337                 |341                 |332.8               |
> 32                  |1312                |1325                |1331.2              |
> 64                  |5092                |5164                |5324.8              |
> 128                 |20513               |20598               |21299.2             |
> 256                 |81858               |81455               |85196.8             |
> 512                 |325107              |328957              |340787.2            |
> 1024                |1313036             |1311527             |1363148.8           |
> 2048                |5250859             |5235204             |5452595.2           |
> 4096                |20923727            |20961492            |21810380.8          |
> 8192                |83938403            |83937509            |87241523.2          |
> 16384               |335134521           |335295724           |348966092.8         |
> 32768               |1339815632          |1343230278          |1395864371          |

> ![image](images/lecture02/bubblegraph.png)

We generally **do not** want to use the spreadsheet's regression functions as they will include *lower-order terms* and *equally weight* the data points.


*Zooming In*

From the above plot, we can investigate additional properties by adjusting the x and y axis ranges to see details of the data. For example, we may wish to see how well the asymptotic curve fits small data set sizes where lower order terms may be significant. The key is to adjust *both* ranges such that the plot fills the majority of the plot area. In the figure below, the x axis has been adjusted to the range [0->500] and the y axis to the range [0->160000]. Based on this plot, it appears that bubble sort's O(n<sup>2</sup>) bound approximates the behavior reasonably well even for small data sets (which looking at the data in the table would also confirm).

 > ![image](images/lecture02/bubblegraph-small.png)
 




