---
layout: default
title: "Lecture 17: NP Complete Problems"
---

Last lecture presented the framework for *NP*-complete problems and showed three *NP*-complete problems involving boolean expression satisfiability. We will now show several additional *NP*-complete problems that are graph problems.

Clique
======

The next *NP*-complete problem we will explore is a graph problem known as *clique*. For an undirected graph *G*, a *clique* is a subset of vertices that form a complete subgraph (i.e. a subset of vertices with every possible edge between all the vertices).

**Problem**

Given a graph *G*, find the *clique* with *maximal size*, i.e. the complete subgraph with the most vertices. Since this is an optimization problem, we cast it into a decision problem by asking if on a graph there is a clique of size *k*. It can be shown that the clique problem is *NP*-complete by reducing 3-CNF to an instance of clique.

*Proof*

The proof of the reduction from 3-CNF to clique is very interesting because it takes a Boolean expression and converts it into an equivalent graph even though the problems seem to stem from different mathematical domains. Again the proof is constructive. Assume that the 3-CNF expression has *k* clauses. We then construct a graph such that if the 3-CNF expression is satisfiable, then there will be a clique on the graph of size *k*.

*Step 1: Add vertices to the graph*

For each clause, add a vertices in the graph for each literal or negated literal (since each clause has exactly 3 literals there will be 3 vertices per clause in the graph giving a total of 3*k* vertices in the final graph).

*Step 2: Add edges between vertices*

Add edges between vertices under the following conditions

> -   The two vertices come from different clauses
> -   The vertices are *not* negations of each other

Using this procedure, it can be shown that if there is an assignment of literals for the 3-CNF formula then those literals will produce a clique of size *k*. Since at least one literal (or its negation) must be assigned 1 in the expression, these vertices will form a clique in the graph. Conversely, if there is a clique of size *k* then the clique will contain the literals that satisfy the 3-CNF formula. Since there are no edges between vertices from the same clause, assigning the vertices in the clique to 1 will give a satisfying assignment.

**Example**

Consider the following 3-CNF expression

> φ = ( *x*<sub>1</sub> ∨ ¬ *x*<sub>2</sub> ∨ ¬ *x*<sub>3</sub> ) ∧ ( ¬ *x*<sub>1</sub> ∨ *x*<sub>2</sub> ∨ *x*<sub>3</sub> ) ∧ ( *x*<sub>1</sub> ∨ *x*<sub>2</sub> ∨ *x*<sub>3</sub> )

(clearly a satisfiable assignment is \< 0/1, 0, 1\>). The graph for the above expression is (with the size 3 clique shown in red)

> ![image](images/lecture17/CliqueGraph.png)

Note that another clique (indicated in blue) of size 3 would give the assignment \<1, 1, 1\> which also satisfies the 3-CNF expression.

Thus if we could solve clique in polynomial time we could solve 3-CNF in polynomial time (and by extension any *NP* problem in polynomial time).

Vertex Cover
============

Another graph problem that can be shown to be *NP*-complete is *vertex cover*. A vertex cover is a subset of vertices that touch all the edges in an undirected graph.

**Problem**

Given an undirected graph *G*, find the *minimum* subset of vertices that touch *all* the edges, i.e. the minimum size vertex cover. Again we can express this optimization problem as the decision problem asking if there is a vertex cover of size *k*.

*Proof*

To prove vertex cover is *NP*-complete, we shall reduce any instance of clique to vertex cover using another constructive procedure. The procedure will involve constructing the *complement* graph, which is the graph G̅ that contains the edges *not* in the original graph, i.e. E̅ = {(*u*, *v*) : (*u*, *v*) ∉ *E* }. Then we will show that if the graph *G* has a clique of size *k*, then the complement graph G̅ has a vertex cover of size (\|*V*\| - *k*).

Assume *G* has a clique \|*V* <sup>'</sup>\| of size *k* and let (*u*, *v*) ∈ E̅ ⇒ either *u* or *v* ∉ \|*V* <sup>'</sup>\| (since if both *u* and *v* were in the clique there would have been an edge between them). Therefore either *u* or *v* must be in *V* - *V* <sup>'</sup> ⇒ edge (*u*, *v*) is covered by *V* - *V* <sup>'</sup>. Thus every edge in E̅ is covered by a vertex in *V* - *V* <sup>'</sup> which has size \|*V*\| - *k* (since the clique *V* <sup>'</sup> has size *k*).

Conversely assume G̅ has a vertex cover *V* <sup>"</sup> of size \|*V*\| - *k*. Then if (*u*, *v*) ∈ E̅ ⇒ either *u* or *v* (or both) ∈ *V* <sup>"</sup> (one or both of the vertices must be in the vertex cover since they touch an edge in the complement graph). By the contrapositive, if *u* **and** *v* ∉ *V* <sup>"</sup> then (*u*, *v*) ∈ *E* ⇒ *V* - *V* <sup>"</sup> is a *clique* and has size \|*V*\| - \|*V* <sup>"</sup>\| = *k*.

**Example**

Consider the following graph (which has a clique of size 4 as shown in red)

> ![image](images/lecture17/VertexClique.png)

We first construct the complement graph G̅ giving

> ![image](images/lecture17/VertexComp.png)

Clearly a vertex cover for G̅ is {1,6} (shown in blue) which has size 6 - 4 = 2.

Thus if we could solve vertex cover in polynomial time we could solve clique in polynomial time (and by extension any *NP* problem in polynomial time).

Hamiltonian Cycle
=================

Another graph problem that is *NP*-complete is *hamiltonian cycle*. A *hamiltonian cycle* is a *simple* cycle that touches every *vertex* **exactly** once (except for the end point).

**Problem**

Given a graph *G*, find a simple cycle that touches every vertex exactly once.

*Proof*

To prove hamiltonian cycle is *NP*-complete, we will reduce any instance of vertex cover to hamiltonian cycle. The proof is beyond the scope of this course, but consists of constructing subgraphs known as *widgets* for each edge in the original graph. Furthermore *selector vertices* are added to connect widgets. It can then be shown that a vertex cover of all the vertices in the widgets and selector vertices produces a hamiltonian cycle following the edges connecting vertices represented in the widgets.

Thus if we could solve hamiltonian cycle in polynomial time we could solve vertex cover in polynomial time (and by extension any *NP* problem in polynomial time).

Traveling Salesman
==================

One of the most famous (and most studied) *NP*-complete problem is known as the *traveling salesman*. The name is derived from the problem that a salesman must visit each of *n* cities (i.e. make a hamiltonian tour) exactly once using the shortest path possible. It is obvious that this is a closely related problem to hamiltonian tour except with weighted edges (representing the *cost* or *distance* between cities).

**Problem**

Given a *complete* undirected graph *G* with non-negative integer weight edges *w*(*u*, *v*), find a tour that visits each vertex *exactly once* with *minimum weight*. Again we convert the optimization problem to the decision problem that a tour exists with weight at most *k*.

*Proof*

To prove that traveling salesman is *NP*-complete, we will reduce any instance of hamiltonian cycle to traveling salesman. Let *G* be a graph and construct the complete graph *G*<sup>'</sup> by adding any edges not in *G*. Weight the edges as follows:

> ![image](images/lecture17/TSPweights.png)

Graph *G* will have a hamiltonian cycle if and only if *G*<sup>'</sup> has a tour with 0 cost.

Suppose *G* has a hamiltonian tour *h*. Each edge of *h* belongs to *G* and thus has edge weight 0 in *G*<sup>'</sup> ⇒ the tour *h* in *G*<sup>'</sup> has total weight 0.

Conversely, suppose *G*<sup>'</sup> has a tour *h*<sup>'</sup> with weight 0. Since the edges in *G*<sup>'</sup> have weights either 0 or 1, if the weight of *h*<sup>'</sup> = 0 then every edge on *h*<sup>'</sup> = 0 (otherwise the weight of the tour would be positive). But only edges in *E* (the edges in *G*) have weights that are 0 and thus *h*<sup>'</sup> must be a tour in *G*, i.e. a hamiltonian tour.

**Example**

Consider the following graph (identical to the one used in the example for vertex cover) with the hamiltonian cycle {1, 2, 5, 3, 4, 6, 1}indicated in red

> ![image](images/lecture17/TSPHamilton.png)

Completing the graph such that the black edges (original ones) have weight 0 and blue edges (added ones) have weight 1, it is clear that the red path above has minimum weight 0 (e.g. path {1, 2, 3, 4, 5, 6, 1} would have weight 1).

> ![image](images/lecture17/TSPHamilton2.png)

Thus if we could solve traveling salesman in polynomial time we could solve hamiltonian cycle in polynomial time (and by extension any *NP* problem in polynomial time).

Many other problems such as the knapsack problem, subset-sum, graph coloring, and traveling tournament have similarly been shown to be *NP*-complete. To this point there has not been any polynomial time solutions to any of these problems **OR** a proof that no polynomial time solution exists, thus *NP*-completeness remains one of the important open problems in computing.

However, often real world problems take the form of an *NP*-complete problem with sufficiently large *n* to make brute force infeasible. Never the less, a feasible solution is needed, even if it is suboptimal, and thus there has been much work in finding polynomial time *approximation algorithms* to find *good* solutions to otherwise *NP*-complete problems.

