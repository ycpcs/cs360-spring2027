---
layout: default
title: "Lecture 12: Depth-First Search"
---

BFS is used to find the shortest paths (by number of edges) to every reachable vertex from a given one. Alternatively we may wish to follow a particular path to maximal depth and then backtrack to follow other paths in a *depth-first* fashion (DFS) creating a *forest* of *depth-first trees*. DFS does *not* give shortest paths but is useful as part of other algorithms.

Depth-first Search
==================

**Problem**

Given a source vertex *s*, follow a path to *maximal depth* and then backtrack to follow any remaining paths available from preceeding vertices. If after exploring the source any vertices remain undiscovered, begin another depth first search at an undiscovered vertex repeating until all vertices in the graph are fully explored.

**Solution**

The procedure we will use is similar to BFS, but instead of finding all vertices at distance *k* before locating vertices at distance *k+1* we will simply follow *any* path until no new vertices can be found along that path. Thus the resulting depth-first trees can vary depending on the order in which the vertices are traversed.

During the execution of the algorithm, vertices will again be *colored* (denoted by *u.color*) similarly to BFS. As a review, the colors represent the vertex's current state as follows

> -   **white** - the vertex is undiscovered (i.e. currently no path has been found to the vertex)
> -   **gray** - the vertex has been discovered and is on the *frontier*, i.e. there may be further vertices that can be discovered
> -   **black** - the vertex has been discovered and has been completely searched

The DFS algorithm uses similar fields as BFS but also requires a third one *f* as follows

> *u*.π - predecessor vertex
>
> *u*.*d* - timestamp when the vertex is first discovered (and is subsequently colored **gray**)
>
> *u*.*f* - timestamp when the vertex has been fully explored (and is subsequently colored **black**) ⇒ *u.d* \< *u.f*

At each step in the algorithm we increment the timestamp giving

> 1 ≤ *u.d* \< *u.f* ≤ 2\|*V*\| for all *u* ∈ *V*

Therefore a vertex will be **white** before *u.d*, **gray** between *u.d* and *u.f*, and **black** after *u.f*.

After DFS, all of the edges in the graph can then be classified as either:

> *Tree edge* - edge in one of the depth-first trees, i.e. *v* is first discovered from *u* ⇒ if *v* is **white** when (*u*,*v*) is explored, then (*u*,*v*) is a tree edge
>
> *Back edge* - non-tree edges connecting *u* to an *ancestor* of *v* ⇒ if *v* is **gray** when (*u*,*v*) is explored, then (*u*,*v*) is a back edge
>
> *Forward edge* - non-tree edges connecting *u* to a *decendant* of *v* ⇒ if *v* is **black** when (*u*,*v*) is explored and *u.d* \< *v.d*, then (*u*,*v*) is a forward edge
>
> *Cross edge* - all other edges ⇒ if *v* is **black** when (*u*,*v*) is explored and *v.d* \< *u.d*, then (*u*,*v*) is a cross edge

Note that forward and cross edges cannot occur if the graph is undirected.

Unlike BFS, DFS does not utilize a queue but rather recursively continues to follow edges in the adjacency lists until no additional ones are available. Thus DFS will produce different results based on the order vertices are followed.

Algorithm
---------

The algorithm for depth-first search is

	DFS(G)
	1  for each vertex u ∈ G.V
	2     u.color = WHITE
	3     u.π = NIL
	4  time = 0
	5  for each vertex u ∈ G.V
	6     if u.color == WHITE
	7        DFS-VISIT(G,u)
	
	DFS-VISIT(G,u)
	1  time = time + 1                 // white vertex u has just been discovered
	2  u.d = time
	3  u.color = GRAY
	4  for each vertex v in G.Adj[u]   // explore each edge (u,v)
	5     if v.color == WHITE
	6        v.π = u
	7        DFS-VISIT(G,v)
	8  time = time + 1
	9  u.f = time
	10 u.color = BLACK                 // blacken u; it is finished

Basically the algorithm performs the following operations:

> 1.  Initialize all the vertices to **white**
> 2.  Recurse on any **white** vertex *u* coloring subsequent discovered vertices **gray** and incrementing the timestamp
> 3.  When no further recursion is possible (no other vertices in the current adjacency list are **white**) return up a level and recurse on any other **white** vertices
> 4.  Repeat 2-3 until no **white** vertices remain in the graph

Analysis
--------

Lines 1-3 and 5-7 of DFS() run in O(*V*). The recursion of DFS-VISIT() searches all edges *once* for a total of O(*E*). Thus the total run time of DFS() is O(*V*+*E*).

**Example**

Consider the five node (directed) graph

> ![image](images/lecture12/dfsexample.png)

If we start at vertex 1 (and follow vertices in increasing numerical order), then

*Timestep 1*: *u*<sub>1</sub>.*d* = 1 and we follow edge (*u*<sub>1</sub>,*u*<sub>2</sub>)

> ![image](images/lecture12/dfsexample1.png)

*Timestep 2*: *u*<sub>2</sub>.*d* = 2 and we follow edge (*u*<sub>2</sub>,*u*<sub>3</sub>)

> ![image](images/lecture12/dfsexample2.png)

*Timestep 3*: *u*<sub>3</sub>.*d* = 3 (note edge (*u*<sub>3</sub>,*u*<sub>2</sub>) is a *back edge*)

> ![image](images/lecture12/dfsexample3.png)

*Timestep 4*: there are no other edges to follow so *u*<sub>3</sub>.*f* = 4

> ![image](images/lecture12/dfsexample4.png)

*Timestep 5*: there are no other edges to follow so *u*<sub>2</sub>.*f* = 5

> ![image](images/lecture12/dfsexample5.png)

*Timestep 6*: follow edge (*u*<sub>1</sub>,*u*<sub>4</sub>) (note that edge (*u*<sub>1</sub>,*u*<sub>3</sub>) is a *forward edge*) so *u*<sub>4</sub>.*d* = 6

> ![image](images/lecture12/dfsexample6.png)

*Timestep 7*: there are no other edges to follow (note that edge (*u*<sub>4</sub>,*u*<sub>4</sub>) is a *back edge*) so *u*<sub>4</sub>.*f* = 7

> ![image](images/lecture12/dfsexample7.png)

*Timestep 8*: there are no other edges to follow so *u*<sub>1</sub>.*f* = 8

> ![image](images/lecture12/dfsexample8.png)

*Timestep 9*: there are no other edges to follow so begin a new tree at *u*<sub>5</sub>.*d* = 9

> ![image](images/lecture12/dfsexample9.png)

*Timestep 10*: there are no other edges to follow (note that edge (*u*<sub>5</sub>,*u*<sub>2</sub>) is a *cross edge*) so *u*<sub>5</sub>.*f* = 10

> ![image](images/lecture12/dfsexample10.png)

At this point there are no other **white** vertices so DFS terminates. The final depth-first trees are

> ![image](images/lecture12/dfstrees.png)

Applications
============

DFS can be used directly, but is more often used as an intermediate technique within another algorithm. Below are three applications of DFS.

Parenthesis Theorem
-------------------

DFS can be applied to parenthetical expressions by considering the final *d*'s and *f*'s by observing that for any *u* and *v* either

> 1.  [*u.d*,*u.f*] and [*v.d*,*v.f*] are disjoint
> 2.  [*u.d*,*u.f*] is entirely within [*v.d*,*v.f*]
> 3.  [*v.d*,*v.f*] is entirely within [*u.d*,*u.f*]

If we view the depth-first tree from the previous example as a timeline gives

> ![image](images/lecture12/timeline.png)

We can then substitute "(u" at each *u.d* and "u)" at each *u.f* such that the depth first tree (viewed as a timeline) represents a parenthetical expression. For example the final values above would represent the expression

> ( 1 ( 2 ( 33 ) 2 )( 44 ) 1 )( 55 )

Topological Sorting
-------------------

A second application of DFS is to create a directed ordering of nodes, e.g. task dependencies. This can be done based on an important theorem that can be shown using DFS

> A directed graph is *acyclic* (i.e. a DAG) *if and only if* a DFS produces *no* back edges.

Thus DFS can be used to test whether or not a graph has cycles on O(*V*+*E*) time.

Given a *directed acyclic graph* *G* (i.e. DAG, which can be determined via DFS), running DFS on *G* and sorting the vertices by *decreasing* finishing times produces a sequential ordering of the vertices. This can be seen since for any edge (*u*,*v*) in the depth-first tree, *u* must appear *before* *v* in the sorted list (since *G* is a DAG we know there are no back edges). For example, if the vertices represent a set of tasks with edges representing dependencies between tasks, a topological sort can be used to find a *critical path*. Since DFS runs in Θ(*V* + *E*), topological sort runs in the same time.

	TOPOLOGICAL-SORT(G)
	1  call DFS(G) to compute finish times v.f for each vertex v
	2  as each vertex is finished, insert it onto the front of a linked list
	3  return the linked list of vertices

Strongly Connected Component Decomposition (SCCD)
-------------------------------------------------

The third useful application of DFS is to perform a *strongly connected component decomposition*. Given a directed graph *G(V,E)*, the strongly connected component decomposition determines sets of vertices *C*<sub>i</sub> ∈ *V* such that for every pair *u*,*v* ∈ *C*<sub>i</sub> ⇒ *u* ↝ *v* **and** *v* ↝ *u*. In otherwords, it separates the graph into subsets of vertices that are mutually reachable from each other.

Define the *transpose* of a graph

> ![image](images/lecture12/transpose.png)

i.e. it is the original graph with all edges *reversed*. The transpose graph can be created in O(*V*+*E*) time if the graph is represented as an adjacency list.

It can then be shown that *u* and *v* are mutually reachable from each other in *G* **if and only if** *u* and *v* are mutually reachable from each other in *G*<sup>T</sup>.

Thus the procedure for finding strongly connected components is as follows:

> 1.  Run DFS on *G* to find *u.f*'s ⇒ O(*V*+*E*)
> 2.  Compute *G*<sup>T</sup> ⇒ O(*V*+*E*)
> 3.  Run DFS on *G*<sup>T</sup> considering the vertices in *decreasing order* of *u.f*'s from step 1 ⇒ O(*V*+*E*)

The resulting depth-first trees from step 3 are the strongly connected components of *G*. Furthermore, the running time of SCCD is Θ(*V*+*E*).

	STRONGLY-CONNECTED-COMPONENTS(G)
	1  call DFS(G) to compute finish times u.f for each vertex u
	2  create GT
	3  call DFS(GT), but in the main loop of DFS, consider the vertices
	        in order of decreasing u.f (as computed in line 1)
	4  output the vertices of each tree in the depth-first forest formed in line 3 as a
	        separate strongly connected component

**Example**

Consider the following directed graph

> ![image](images/lecture12/SCCDexample1.png)

*Step 1 - Run DFS on G*

Running DFS on *G* (starting at vertex 1 and taking the vertices in numerical order) gives

> ![image](images/lecture12/SCCDexample2.png)

Thus the vertices in decreasing order of *u.f* is {1,4,2,5,3}.

*Step 2 - Compute G*<sup>T</sup>

The transpose *G*<sup>T</sup> is

> ![image](images/lecture12/SCCDexample3.png)

*Step 3 - Run DFS on G*<sup>T</sup>

Running DFS on *G*<sup>T</sup> taking the vertices in the order {1,4,2,5,3}

> ![image](images/lecture12/SCCDexample4.png)

The depth-first trees from step 3 are

> ![image](images/lecture12/SCCDtrees.png)

Hence the strongly connected components are {1,2,3,4} and {5}.


