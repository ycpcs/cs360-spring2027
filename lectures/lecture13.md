---
layout: default
title: "Lecture 13: Minimum Spanning Trees"
---

Another graph problem is given a set of vertices and (weighted) edges, find a subset of edges that connects all the vertices and has minimum total weight giving a *minimum spanning tree* (MST). An example of such a problem is determining the minimum amount of copper needed to produce a common ground in an electronic circuit. There are two well known algorithms for solving MST problems - Kruskal's algorithm and Prim's algorithm.

Minimum Spanning Trees
======================

**Problem**

Given a connected, undirected graph *G(V,E)* with *weighted edges* *w(u,v)*, find an *acyclic* subset of edges *T* ⊆ *E* that *connect* (or *span*) all the vertices and has minumum total weight, i.e.

> ![image](images/lecture13/minweight.png)

We call *T* a *minimum spanning tree* of *G*. While the value *w(T)* is unique, the tree itself may not be.

**Generic Algorithm**

If *A* is a subset of an MST, then a *safe edge* is one such that

> *A*<sup>'</sup> = *A* ∪ (*u*,*v*)

is also a subset of an MST.

We can then find an MST by beginning with any vertex and adding safe edges until *A*<sup>'</sup> forms a spanning tree. This tree will contain \|*V*\| - 1 edges and be a mininum spanning tree. Hence we simply need a way to determine safe edges.

A *cut* is a partition of *V* into two subsets {*S*} and {*V-S*}. An edge *crosses* the cut if one vertex is in {*S*} and the other is in {*V-S*}. A set of edges *A*, *respects* a cut if none of the edges in *A* crosses the cut. A *light edge* is an edge that crosses a cut with minimum weight.

Using these definitions, we can prove the following theorem:

> Given a connected, undirected graph *G(V,E)* with edge weights *w(u,v)*
>
> If *A* is a subset of an MST, for any cut that respects *A* ⇒ a light edge is a safe edge for *A*. (Note the *converse* is *not* true.)

An immediate corrolary is that if we have a forest of connected components (trees) each with a set of minimum spanning edges, then any light edge between the trees is a safe edge. Hence we can grow the MST by simply adding \|*V*\| - 1 light edges between subsets of the MST.

Kruskal's Algorithm
===================

A simple way to implement the generic algorithm is to grow the MST by adding edges between trees in the forest in order of increasing weights until all trees are connected. This approach is known as *Kruskal's algorithm*.

**Algorithm**

	MST-KRUSKAL(G,w)
	1  A = ∅
	2  for each vertex v ∈ G.V
	3     MAKE-SET(v)
	4   make a single list of the edges in G.E
	5   sort the list of edges into monotonically increasing order by weight w
	6   for each edge (u,v) taken from the sorted list in order
	7      if FIND-SET(u) ≠ FIND-SET(v)
	8         A = A ∪ {(u,v)}
	9         UNION(u,v)
	10  return A

Basically the algorithm works as follows:

> 1.  Make each vertex a separate tree
> 2.  Sort the edges in nondecreasing order
> 3.  Add an edge if it connects different trees and merge the trees together

The run time of Kruskal's algorithm depends on the implementation of the set operations, but can be made to run in O(*E* lg *V*).

**Example**

Given the following undirected graph

> ![image](images/lecture13/Kruskalexample.png)

We first make each vertex a separate tree and sort the edges in nondecreasing order

> ![image](images/lecture13/Kruskalexample1.png)

*Step 1*: Add edge (*u*<sub>1</sub>,*u*<sub>3</sub>) and merge *u*<sub>1</sub> and *u*<sub>3</sub>

> ![image](images/lecture13/Kruskalexample2.png)

*Step 2*: Add edge (*u*<sub>2</sub>,*u*<sub>5</sub>) and merge *u*<sub>2</sub> and *u*<sub>5</sub>

> ![image](images/lecture13/Kruskalexample3.png)

*Step 3*: Add edge (*u*<sub>1</sub>,*u*<sub>2</sub>) and merge the tree from step 1 with the tree from step 2

> ![image](images/lecture13/Kruskalexample4.png)

*Step 4*: Add edge (*u*<sub>3</sub>,*u*<sub>4</sub>) (note edge (*u*<sub>2</sub>,*u*<sub>3</sub>) does not connect separate trees) and merge *u*<sub>4</sub>

> ![image](images/lecture13/Kruskalexample5.png)

The final edge (*u*<sub>1</sub>,*u*<sub>4</sub>) does not connect separate trees. Thus the final MST is

> ![image](images/lecture13/Kruskalexample6.png)

with total weight 11.

Prim's Algorithm
================

An alternative algorithm for finding MST's is *Prim's algorithm* which runs asymptotically faster than Kruskal's algorithm, but at the price of requiring a queue data structure.

*Prim's algorithm* finds MST's by *growing the MST* by adding light edges between the current tree and other vertices. The vertices are stored in a minimum *priority queue* based on the smallest weigh edge connecting vertices currently not in the tree with a vertex in the tree.

**Algorithm**

	MST-PRIM(G,w,r)
	1  for each vertex u ∈ G.V
	2     u.key = ∞
	3     u.π = NIL
	4  r.key = 0
	5  Q = ∅
	6  for each vertex u ∈ G.V
	7     INSERT(Q,u)
	8  while Q ≠ ∅
	9     u = EXTRACT-MIN(Q)              // add u to the tree
	10    for each vertex v in G.Adj[u]   // update keys of u's non-tree neighbors
	11       if v ∈ Q and w(u,v) < v.key
	12          v.π = u
	13          v.key = w(u,v)
	14          DECREASE-KEY(Q,v,w(u,v))

Basically the algorithm works as follows:

> 1.  Initialize *Q* and set the source (root) key to 0
> 2.  While *Q* is not empty, dequeue the vertex with minimum weight edge and add it to the tree by adding edge (*u*.π,*u*) to *T*
> 3.  For each vertex *v* in Adj[*u*] that is still in *Q*, check if *w(u,v)* (the edge weights from *u* for all vertices not in *T*) are less than the current *v.key* (the current smallest edge weight) and if so update the predecessor and key fields

The run time of Prim's algorithm depends on the implementation of the priority queue, but can be made to run in O(*E* + *V* lg *V*) using a *Fibonacci heap* for the priority queue.

**Example**

Using the same undirected graph from the previous example

> ![image](images/lecture13/Primexample.png)

We will (arbitrarily) initialize *Q* with vertex 1 giving

> ![image](images/lecture13/Primexample1.png)

*Step 1*: Dequeue vertex 1 and update *Q* (and reprioritizing) by changing *u*<sub>3</sub>*.key* = 2 (edge (*u*<sub>1</sub>,*u*<sub>3</sub>)), *u*<sub>2</sub>*.key* = 3 (edge (*u*<sub>1</sub>,*u*<sub>2</sub>)), *u*<sub>4</sub>*.key* = 6 (edge (*u*<sub>1</sub>,*u*<sub>4</sub>))

> ![image](images/lecture13/Primexample2.png)

*Step 2*: Dequeue vertex 3 (adding edge (*u*<sub>1</sub>,*u*<sub>3</sub>) to *T*) and update *Q* (and reprioritizing) by changing *u*<sub>4</sub>*.key* = 4 (edge (*u*<sub>3</sub>,*u*<sub>4</sub>))

> ![image](images/lecture13/Primexample3.png)

*Step 3*: Dequeue vertex 2 (adding edge (*u*<sub>1</sub>,*u*<sub>2</sub>) to *T*) and update *Q* (and reprioritizing) by changing *u*<sub>5</sub>*.key* = 2 (edge (*u*<sub>2</sub>,*u*<sub>5</sub>))

> ![image](images/lecture13/Primexample4.png)

*Step 4*: Dequeue vertex 5 (adding edge (*u*<sub>2</sub>,*u*<sub>5</sub>) to *T*) with no updates to *Q*

> ![image](images/lecture13/Primexample5.png)

*Step 5*: Dequeue vertex 4 (adding edge (*u*<sub>3</sub>,*u*<sub>4</sub>) to *T*) with no updates to *Q*

> ![image](images/lecture13/Primexample6.png)

At this point *Q* = ∅ giving the final MST

> ![image](images/lecture13/Primexample7.png)

with total weight 11.



