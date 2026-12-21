---
layout: default
title: "Lecture 11: Graph Theory and Breadth First Search"
---

Graph Theory
============

Below is a brief review of terminology from graph theory that will be used for the algorithms in subsequent lectures. We assume that a graph *G(V,E)* is represented as a pair of *finite* sets where *V* is the set of vertices and *E* is the set of edges.

Directed Graph (digraph)
------------------------

In a *directed graph*, the edges are represented by *ordered pairs* of vertices (*u*, *v*) and shown diagramatically as directed arrows (a vertex may be connected to itself via a *self-loop*).

> ![image](images/lecture11/digraph.png)

An edge (*u*, *v*) is *incident from* (i.e. leaves) *u* and is *incident to* (i.e. enters) *v*. If a graph contains an edge (*u*, *v*), then *v* is *adjacent* to *u* and is represented notationally as *u* → *v*. Note *v* being adjacent to *u* *does not* imply that *u* is adjacent to *v* unless edge (*v*, *u*) ∈ *E*. Thus (*u*, *v*) and (*v*, *u*) are distinct edges in a directed graph.

We say that *u* and *v* are *neighbors* if either (*u*, *v*) ∈ *E* or (*v*, *u*) ∈ *E*.

For each vertex we define the *out-degree* as the number of edges leaving the vertex, *in-degree* as the number of edges entering a vertex, and the *degree* as *out-degree* + *in-degree* (i.e. total number of edges at the vertex). If a vertex has *degree* = 0, then the vertex is *isolated*.

If the directed graph has no self-loops, then it is a *simple directed graph*.

Undirected Graph
----------------

In an *undirected graph*, the edges are represented by *unordered pairs* of vertices. Thus (*u*, *v*) and (*v*, *u*) represent the same edge and are shown diagramatically as simply a connecting line (note undirected graphs may not contain self-loops).

> ![image](images/lecture11/undigraph.png)

An edge (*u*, *v*) is *incident on* *u* and *v*, and *u* and *v* are *adjacent* to each other.

The *degree* is the number of edges incident on a vertex.

To convert an undirected graph into a directed one, simply replace each edge (*u*, *v*) with (*u*, *v*) and (*v*, *u*). Conversely to convert a directed graph into an undirected one, replace each edge (*u*, *v*) or (*v*, *u*) with (*u*, *v*) and remove all self-loops.

Paths
-----

A *path* of length *k* from *u* to *u*' is a sequence of vertices \<*v*<sub>0</sub>, *v*<sub>1</sub>, ..., *v*<sub>k</sub>\> with *u* = *v*<sub>0</sub>, *u*' = *v*<sub>k</sub>, and (*v*<sub>i-1</sub>, *v*<sub>i</sub>) ∈ *E*.

If a path *p* from *u* to *u*' exists, then *u*' is *reachable* from *u* (denoted *u* ↝ *u*' if *G* is a directed graph).

The path is *simple* if all the vertices are distinct.

A *subpath* is a contiguous subsequence \<*v*<sub>i</sub>, *v*<sub>i+1</sub>, ..., *v*<sub>j</sub>\> with 0 ≤ *i* ≤ *j* ≤ *k*.

A *cycle* is a path with *v*<sub>0</sub> = *v*<sub>k</sub> (and is also simple if all the vertices except the end points are distinct). An *acyclic graph* is a graph with no cycles.

Connected Components
--------------------

In an undirected graph, a *connected component* is a subset of vertices thar are all reachable from each other. The graph is *connected* if it contains exactly one connected component, i.e. *every* vertex is reachable from *every* other.

In a directed graph, a *strongly connected component* is a subset of *mutually* reachable vertices, i.e. there is a path between any two vertices in the set.

Special Graphs
--------------

A *complete* graph an undirected graph where *all* vertices are adjacent to all other vertices, i.e. there are edges between every pair of vertices.

A *bipartite* graph is an undirected graph that can be *partitioned* into *V*<sub>1</sub> and *V*<sub>2</sub> such that for every edge (*u*, *v*) ∈ *E* either

> *u* ∈ *V*<sub>1</sub> and *v* ∈ *V*<sub>2</sub> **OR** *u* ∈ *V*<sub>2</sub> and *v* ∈ *V*<sub>1</sub>

i.e. the graph can be separated so that the only edges are between vertices in different subsets.

A *forest* is an undirected acyclic graph. If it is also connected, then it is a *tree*.

A directed acyclic graph is known as a *DAG*.

Graph Representation
--------------------

Two common methods for implementing a graph in software is either using an *adjacency list* or an *adjacency matrix*.

**Adjacency List**

In an adjacency list implementation, we simply store the adjacent vertices (i.e. edges) for each vertex in a linked list denoted **Adj**[*u*]. If we sum up the lengths of all the adjacency lists, we get either

> ![image](images/lecture11/adjlist.png)

⇒ Θ(*V* + *E*) storage is required.

This representation is good for *sparse* graphs where \|*E*\| ≪ \|*V*\|<sup>2</sup>. One drawback is that to determine if an edge (*u*, *v*) ∈ *E* requires a list search ⇒ Θ(*V*).

For the original directed graph, the adjacency list would be

> ![image](images/lecture11/adjlistexample.png)

**Adjacency Matrix**

In an adjacency matrix implementation, we store the edges in a *V*x*V* matrix *A* either as binary values or real numbers for weighted edges.

⇒ Θ(*V*<sup>2</sup>) storage is required (independent of *E*).

This representation is good for *dense* graphs where \|*E*\| ≈ \|*V*\|<sup>2</sup>. The advantage is it only takes Θ(1) time to determine if an edge (*u*, *v*) ∈ *E* since it is simply a matrix element access. If the graph is undirected, then *A* = *A*<sup>T</sup> so only the upper triangular half needs to be stored.

For the original directed graph, the adjacency matrix would be

> ![image](images/lecture11/adjmatexample.png)

Breadth-first Search
====================

The first algorithm we will investigate is *breadth-first search*. This algorithm is used to find the shortest paths (by number of edges) to every reachable vertex from a given one.

**Problem**

Given a source vertex *s*, find the *shortest paths* (in terms of number of edges) to *every* reachable vertex from *s*.

**Solution**

The procedure we will use will find all vertices reachable at a distance *k* before discovering reachable vertices at a distance *k+1*. Ultimately, the algorithm will produce a *breadth-first tree* with *s* as the root.

During the execution of the algorithm, vertices will be *colored* (denoted by *u.color*). The colors represent the vertex's current state as follows

> -   **white** - the vertex is undiscovered (i.e. currently no path has been found to the vertex)
> -   **gray** - the vertex has been discovered and is on the *frontier*, i.e. there may be further vertices that can be discovered
> -   **black** - the vertex has been discovered and has been completely searched

The algorithm also uses two additional fields for each vertex

> *u*.π - predecessor vertex
>
> *u*.*d* - distance when the vertex is first discovered (and is subsequently the shortest distance from the source)

We will employ a queue *Q* which will track which vertices are currently under discovery. Thus vertices that have not yet been placed in *Q* will be **white**, those that are in *Q* will be **gray**, and those that have been removed from *Q* will be **black**.

Algorithm
---------

The algorithm for breadth-first search is

	BFS(G,s)
	1  for each vertex u ∈ G.V - {s}
	2     u.color == WHITE
	3     u.d = ∞
	4     u.π = NIL
	5  s.color = GRAY
	6  s.d = 0
	7  s.π = NIL
	8  Q = ∅
	9  ENQUEUE(Q,s)
	10 while Q ≠ ∅
	11    u = DEQUEUE(Q)
	12    for each vertex v in G.Adj[u]   // search the neighbors of u
	13       if v.color == WHITE          // is v being discovered now?
	14          v.color = GRAY
	15          v.d = u.d + 1
	16          v.π = u
	17          ENQUEUE(Q,v)              // v is now on the frontier
	18    u.color = BLACK                 // u is now behind the frontier

Basically the algorithm performs the following operations:

> 1.  Initialize *Q* with the source vertex *s*
> 2.  Dequeue the head vertex *u* from *Q* and mark as **black**
> 3.  Queue all white vertices adjacent to *u* marking them as **gray**, set their distance to *u*'s distance + 1, and set their π to *u*
> 4.  Repeat 2-3 until *Q* = ∅

Analysis
--------

Since no vertex is ever enqueued/dequeued more than once ⇒ O(*V*)

Each adjacency list is only scanned once (when the vertex is dequeued) with max size the total number of edges ⇒ O(*E*)

Initialization overhead ⇒ O(*V*)

Thus the total run time for BFS is

> ![image](images/lecture11/bfsanalysis.png)

It can be proven that the algorithm produces the *shortest paths* (in terms of the minimum number of edges) to all reachable vertices from the source *s*. These paths can be represented by a *breadth-first tree* that is given by the predecessor subgraph

> ![image](images/lecture11/bfspred.png)

In other words, the predecessor graph contains all the vertices with predecessors that are reachable plus the source and all the predecessor edges.

Furthermore, it can be shown that since the predecessor subgraph is a *tree*, by theorem B.2 of CLRS

> ![image](images/lecture11/bfspredformula.png)

The predecessor tree can be traversed (using the π's) to give the shortest path from *s* to *v*.

Example
-------

Conside the five node (undirected) graph

> ![image](images/lecture11/bfsexample.png)

If we select vertex 5 as the source, then *d*[5]=0, π[5]=/, *Q*={5}, thus the initialization gives

> ![image](images/lecture11/bfsexample1.png)

*Iteration 1*: dequeue vertex 5 and enqueue vertex 2

> ![image](images/lecture11/bfsexample2.png)

*Iteration 2*: dequeue vertex 2 and enqueue verticies 1,3

> ![image](images/lecture11/bfsexample3.png)

*Iteration 3*: dequeue vertex 1 and enqueue vertex 4

> ![image](images/lecture11/bfsexample4.png)

*Iteration 4*: dequeue vertex 3 and enqueue no vertices

> ![image](images/lecture11/bfsexample5.png)

*Iteration 5*: dequeue vertex 4 and enqueue no vertices (thus leaving the queue empty)

> ![image](images/lecture11/bfsexample6.png)

The final predecessor graph, i.e. breadth-first tree, for this BFS is

> ![image](images/lecture11/bfsexampletree.png)

