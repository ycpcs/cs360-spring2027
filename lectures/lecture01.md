---
layout: default
title: "Lecture 1: Welcome To Introduction to Algorithms! and Insertion Sort"
---

**CS/ACC/PE 360** - Analysis of Algorithms, "Beancounting for Techies"

Accounting - Down to the penny - with "misc"

Algorithms - Asymptotic bounds - O(n)

**Algorithm** - "a well defined computational procedure that takes ... input and produces ... output."

Analysis Issues
===============

> 1.  **WHAT DATA STRUCTURES TO USE!** (lists, queues, stacks, heaps, trees, etc.)
> 2.  **IS IT CORRECT!** (all or only most of the time?)
> 3.  **HOW EFFICIENT IS IT!** (asymptotically fixed or does it depend on the inputs?)
> 4.  **IS THERE AN EFFICIENT ALGORITHM!!** - P ≟ NP

Many practical problems can be cast as mathematical ones, i.e. graphs, linear programming, string matching, etc.

Algorithmic analysis is primarily about *proving* that a procedure is correct and then *counting* the number of operations required for the procedure to execute, i.e. finding the *run-time*. In this class we will use mathematical "proofs" to find *asymptotic bounds* ignoring numerous factors that get lumped into "hidden constants", but in real situations other overhead would ultimately want to be considered such as:

> -   runtime overhead - such as memory management, function calls, etc.
> -   additional auxilarly storage requirements
> -   hardware functionality - such as parallel architectures

Pseudocode Conventions
======================

We will be using pseudocode for our algorithm implementations and will follow the conventions described in Chapter 2 of the textbook (CLRS) with the important ones summarized here.

> -   *Indentation* will indicate block structures (similar to Python)
> -   *Loops* (**for**, **while**) and *decisions* (**if/else**) follow standard C++/Java conventions, i.e. the loop counter retains its value that caused the loop to terminate (useful when proving the correctness of an algorithm)
> -   **//** indicates *comments*
> -   **=** indicates *assignment* (and can be used for multiple assignment)
> -   Variables are *local* to the procedure in which they are used
> -   Array indicies start at **1** (**not** 0) unless explicitly specified
> -   Array elements are accessed with *bracketed indices* as in C++/Java, e.g. A[i]
> -   The notation ":" is used to indicate a (inclusive) *subarray*, e.g. A[i:j] indicates the elements \<A[i],A[i+1], ..., A[j]\>
> -   Object *attributes* and *methods* are accessed using the standard "." notation, e.g. A.length
> -   Object names are treated as *pointers*, thus B = A creates an *alias* **NOT** a copy
> -   Variables are passed *by value*, except for objects and arrays which are passed *by reference*.
> -   *Multiple values* may be returned in a **return** statement
> -   Boolean expressions are *short circuiting*, i.e. are evaluated left to right only until the value of the expression is known

Insertion Sort
==============

All sorting algorithms have the property that given a set of **keys**:

> **Input**: Sequence of numbers \<a<sub>1</sub>,a<sub>2</sub>,...,a<sub>n</sub>\>
>
> **Output**: Permutation \<a<sub>1</sub>',a<sub>2</sub>',...,a<sub>n</sub>'\> such that a<sub>1</sub>' ≤ a<sub>2</sub>' ≤ ... ≤ a<sub>n</sub>'

**Algorithm**

*Insertion Sort* accomplishes this task by looping through each element moving it into place within the preceeding elements in the array. Thus insertion sort *sorts in place*, i.e. the array can be reordered with a *constant* (regardless of input size) amount of extra storage (in this case just a single temp variable for swapping). The pseudocode for the algorithm is:

    INSERTION-SORT(A,n)
    1  for i = 2 to n
    2     key = A[i]
    3     // Insert A[i] into the sorted subarray A[1:i-1]
    4     j = i - 1
    5     while j > 0 and A[j] > key
    6        A[j+1] = A[j]
    7        j = j - 1
    8     A[j+1] = key

**Proof of Correctness**

In order to *prove* the correctness of an algorithm, i.e. that it will work for *any* input set, we construct a *loop invariant* which is a condition that holds for each iteration of the loop (thus the name invariant). Then the proof consists of verifying that the algorithm maintains the loop invariant for three conditions:

> 1.  **Initialization** - the loop invariant holds prior to the first iteration.
> 2.  **Maintenance** - if the loop invariant is true prior to an iteration, then it is still true after the iteration.
> 3.  **Termination** - the loop invariant is true *when the loop terminates*, i.e. after the last iteration thus producing the desired result

Note: This procedure is similar to an inductive proof with a base case and induction step but with an added termination criteria.

The loop invariant for insertion sort can be stated as follows:

    At each step, A[1:i-1] contains the first i-1 elements in SORTED order.

The proof of correctness is then straightforward:

> **Initialization**: Prior to the loop *i* =2 ⇒ *A*[1:*i*-1] = *A*[1] which contains only the *A*[1:*i*-1] elements (of which there is only one) and since there is only a single element they are trivially sorted.
>
> **Maintenance**: The outer **for** loop selects element *A*[*i*] and positions it properly into *A*[1:*i*-1] via the while loop. Since the array *A*[1:*i*-1] began sorted, inserting element A[*i*] into the proper place produces *A*[1:*i*] in sorted order (and contains the first *i* elements).
>
> **Termination**: The loop terminates when *i*= *n*+1 ⇒ *A*[1:*i*-1] = *A*[1:(*n*+1)-1] = *A*[1..*n*] which since the array remains sorted after each iteration gives *A*[1..*n*] is sorted when the loop terminates (and contains *all* the original elements) ⇒ the entire *original* array is sorted.

