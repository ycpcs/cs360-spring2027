---
layout: default
title: "Lecture 14: Single Source Shortest Paths"
---

MST solves the problem of finding a minimum total weight subset of edges that spans all the vertices. Another common graph problem is to find the shortest paths to all reachable vertices from a given source. We have already seen how to solve this problem in the case where all the edges have the *same* weight (in which case the shortest path is simply the minimum *number* of edges) using BFS. Now we will examine two algorithms for finding *single source shortest paths* for directed graphs when the edges have *different* weights - Bellman-Ford and Dijkstra's algorithms. Several related problems are:

> -   Single destination shortest path - find the transpose graph (i.e. reverse the edge directions) and use single source shortest path
> -   Single pair shortest path (i.e. a specific destination) - asymptotically this problem can be solved no faster than simply using single source shortest path algorithms to all the vertices
> -   All pair shortest paths - one technique is to use single source shortest path for each vertex, but later we will see a more efficient algorithm

Single Source Shortest Path
===========================

**Problem**

Given a directed graph *G(V,E)* with *weighted edges* *w(u,v)*, define the *path weight* of a path *p* as

> ![image](images/lecture14/pathweight.png)

For a given source vertex *s*, find the *minimum weight paths* to every vertex reachable from *s* denoted

> ![image](images/lecture14/minpathweight.png)

The final solution will satisfy certain caveats:

> -   The graph cannot contain any *negative weight cycles* (otherwise there would be no minimum path since we could simply continue to follow the negative weight cycle producing a path weight of -∞).
> -   The solution cannot have any *positive weight cycles* (since the cycle could simply be removed giving a lower weight path).
> -   The solution can be assumed to have no zero weight cycles (since they would not affect the minimum value).

Therefore given these caveats, we know the shortest paths must be *acyclic* (with ≤ \|*V*\| distinct vertices) ⇒ ≤ \|*V*\| - 1 edges in each path.

**Generic Algorithm**

The single source shortest path algorithms use the same notation as BFS (see [lecture 11](lecture11.html)) with predecessor π and distance *d* fields for each vertex. The optimal solution will have *v.d* = δ(*s*,*v*) for all *v* ∈ *V*.

The solutions utilize the concept of *edge relaxation* which is a test to determine whether going through edge (*u*,*v*) reduces the distance to *v* and if so update *v.*π and *v.d*. This is accomplished using the condition

> ![image](images/lecture14/relaxation.png)

Bellman-Ford Algorithm
======================

The *Bellman-Ford algorithm* uses relaxation to find single source shortest paths on directed graphs that may contain *negative weight edges*. The algorithm will also detect if there are any *negative weight cycles* (such that there is no solution).

	BELLMAN-FORD(G,w,s)
	1  INITIALIZE-SINGLE-SOURCE(G,s)
	2  for i = 1 to |G.V| - 1
	3     for each edge (u,v) ∈ G.E
	4        RELAX(u,v,w)
	5  for each edge (u,v) ∈ G.E
	6     if v.d > u.d + w(u,v)
	7        return FALSE
	8  return TRUE

	INITIALIZE-SINGLE-SOURCE(G,s)
	1  for each vertex v ∈ G.V
	2     v.d = ∞
	3     v.π = NIL
	4  s.d = 0
	
	RELAX(u,v,w)
	1  if v.d > u.d + w(u,v)
	2     v.d = u.d + w(u,v)
	3     v.π = u

Basically the algorithm works as follows:

> 1.  Initialize *d*'s, π's, and set *s.d* = 0 ⇒ O(*V*)
> 2.  Loop \|*V*\|-1 times through all edges checking the relaxation condition to compute minimum distances ⇒ (\|*V*\|-1) O(*E*) = O(*VE*)
> 3.  Loop through all edges checking for negative weight cycles which occurs if any of the relaxation conditions fail ⇒ O(*E*)

The run time of the Bellman-Ford algorithm is O(*V* + *VE* + *E*) = O(*VE*).

Note that if the graph is a DAG (and thus is known to not have any cycles), we can make Bellman-Ford more efficient by first *topologically sorting* *G* (O(*V*+*E*)), performing the same initialization (O(*V*)), and then simply looping through each vertex *u* *in topological order* relaxing only the edges in Adj[*u*] (O(*E*)). This method only takes O(*V* + *E*) time. This procedure (with a few slight modifications) is useful for finding *critical paths* for PERT charts.

**Example**

Given the following directed graph

> ![image](images/lecture14/BellFordexample.png)

Using vertex 5 as the source (setting its distance to 0), we initialize all the other distances to ∞.

> ![image](images/lecture14/BellFordexample1.png)

*Iteration 1*: Edges (*u*<sub>5</sub>,*u*<sub>2</sub>) and (*u*<sub>5</sub>,*u*<sub>4</sub>) relax updating the distances to 2 and 4

> ![image](images/lecture14/BellFordexample2.png)

*Iteration 2*: Edges (*u*<sub>2</sub>,*u*<sub>1</sub>), (*u*<sub>4</sub>,*u*<sub>2</sub>) and (*u*<sub>4</sub>,*u*<sub>3</sub>) relax updating the distances to 1, 2, and 4 respectively. Note edge (*u*<sub>4</sub>,*u*<sub>2</sub>) finds a shorter path to vertex 2 by going through vertex 4

> ![image](images/lecture14/BellFordexample3.png)

*Iteration 3*: Edge (*u*<sub>2</sub>,*u*<sub>1</sub>) relaxes (since a shorter path to vertex 2 was found in the previous iteration) updating the distance to 1

> ![image](images/lecture14/BellFordexample4.png)

*Iteration 4*: No edges relax

> ![image](images/lecture14/BellFordexample5.png)

The final shortest paths from vertex 5 with corresponding distances is

> ![image](images/lecture14/BellFordexample6.png)

*Negative cycle checks*: We now check the relaxation condition one additional time for each edge. If any of the checks pass then there exists a negative weight cycle in the graph.

> *v*<sub>3</sub>*.d* \> *u*<sub>1</sub>*.d* + *w*(1,3) ⇒ 4 ≯ 6 + 6 = 12 ✓
>
> *v*<sub>4</sub>*.d* \> *u*<sub>1</sub>*.d* + *w*(1,4) ⇒ 2 ≯ 6 + 3 = 9 ✓
>
> *v*<sub>1</sub>*.d* \> *u*<sub>2</sub>*.d* + *w*(2,1) ⇒ 6 ≯ 3 + 3 = 6 ✓
>
> *v*<sub>4</sub>*.d* \> *u*<sub>3</sub>*.d* + *w*(3,4) ⇒ 2 ≯ 3 + 2 = 5 ✓
>
> *v*<sub>2</sub>*.d* \> *u*<sub>4</sub>*.d* + *w*(4,2) ⇒ 3 ≯ 2 + 1 = 3 ✓
>
> *v*<sub>3</sub>*.d* \> *u*<sub>4</sub>*.d* + *w*(4,3) ⇒ 3 ≯ 2 + 1 = 3 ✓
>
> *v*<sub>2</sub>*.d* \> *u*<sub>5</sub>*.d* + *w*(5,2) ⇒ 3 ≯ 0 + 4 = 4 ✓
>
> *v*<sub>4</sub>*.d* \> *u*<sub>5</sub>*.d* + *w*(5,4) ⇒ 2 ≯ 0 + 2 = 2 ✓

Note that for the edges *on the shortest paths* the relaxation criteria gives equalities.

Additionally, the path to any reachable vertex can be found by starting at the vertex and following the π's back to the source. For example, starting at vertex 1, *u*<sub>1</sub>.π = 2, *u*<sub>2</sub>.π = 4, *u*<sub>4</sub>.π = 5 ⇒ the shortest path to vertex 1 is {5,4,2,1}.

Dijkstra's Algorithm
====================

Just as Prim's algorithm improved on Kruskal's algorithm for MST's through the use of a priority queue, *Dijkstra's algorithm* improves on Bellman-Ford for single source shortest path also through the use of a priority queue. Unlike Bellman-Ford, however, Dijkstra's algorithm requires that all the weights are *non-negative* otherwise the algorithm may fail.

Dijkstra's algorithm maintains a set *S* of vertices where minimum paths have been found and a priority queue *Q* of the remaining vertices under discovery ordered by increasing *u.d*'s.

	DIJKSTRA(G,w,s)
	1  INITIALIZE-SINGLE-SOURCE(G,s)
	2  S = ∅
	3  Q = ∅
	4  for each vertex u ∈ G.V
	5     INSERT(Q,u)
	6  while Q ≠ ∅
	7     u = EXTRACT-MIN(Q)
	8     S = S ∪ {u}
	9     for each vertex v in G.Adj[u]
	10       RELAX(u,v,w)
	11       if the call of RELAX decreased v.d
	12          DECREASE-KEY(Q,v,v.d)

	INITIALIZE-SINGLE-SOURCE(G,s)
	1  for each vertex v ∈ G.V
	2     v.d = ∞
	3     v.π = NIL
	4  s.d = 0
	
	RELAX(u,v,w)
	1  if v.d > u.d + w(u,v)
	2     v.d = u.d + w(u,v)
	3     v.π = u

Basically the algorithm works as follows:

> 1.  Initialize *d*'s, π's, set *s.d* = 0, set *S* = ∅, and *Q* = G.V (i.e. put all the vertices into the queue with the source vertex having the smallest distance)
> 2.  While the queue is not empty, extract the minimum vertex (whose distance will be the shortest path distance at this point), add this vertex to *S*, and relax (using the same condition as Bellman-Ford) all the edges in the vertex's adjacency list for vertices still in *Q* reprioritizing the queue if necessary

The run time of Dijkstra's algorithm depends on how *Q* is implemented:

> Simple array with search ⇒ O(*V*<sup>2</sup> + *E*) = O(*V*<sup>2</sup>)
>
> Binary min-heap (if *G* is sparse) ⇒ O((*V* + *E*) lg *V*) = O(*E* lg *V*)
>
> Fibonacci heap ⇒ O(*V* lg *V* + *E*)

**Example**

Using the same directed graph from the previous example

> ![image](images/lecture14/Dijkstraexample.png)

Using vertex 5 as the source (setting its distance to 0), we initialize all the other distances to ∞, set *S* = ∅, and place all the vertices in the queue (resolving ties by lowest vertex number)

> ![image](images/lecture14/Dijkstraexample1.png)

*Iteration 1*: Dequeue vertex 5 placing it in *S* (with a distance 0) and relaxing edges (*u*<sub>5</sub>,*u*<sub>2</sub>) and (*u*<sub>5</sub>,*u*<sub>4</sub>) then reprioritizing the queue

> ![image](images/lecture14/Dijkstraexample2.png)

*Iteration 2*: Dequeue vertex 4 placing it in *S* (with a distance 2) and relaxing edges (*u*<sub>4</sub>,*u*<sub>2</sub>) and (*u*<sub>4</sub>,*u*<sub>3</sub>) then reprioritizing the queue. Note edge (*u*<sub>4</sub>,*u*<sub>2</sub>) finds a shorter path to vertex 2 by going through vertex 4

> ![image](images/lecture14/Dijkstraexample3.png)

*Iteration 3*: Dequeue vertex 2 placing it in *S* (with a distance 3) and relaxing edge (*u*<sub>2</sub>,*u*<sub>1</sub>) then reprioritizing the queue.

> ![image](images/lecture14/Dijkstraexample4.png)

*Iteration 4*: Dequeue vertex 3 placing it in *S* (with a distance 3) and relaxing no edges then reprioritizing the queue.

> ![image](images/lecture14/Dijkstraexample5.png)

*Iteration 5*: Dequeue vertex 1 placing it in *S* (with a distance 6) and relaxing no edges.

> ![image](images/lecture14/Dijkstraexample6.png)

The final shortest paths from vertex 5 with corresponding distances is

> ![image](images/lecture14/Dijkstraexample7.png)

Just like Bellman-Ford, the path to any reachable vertex can be found by starting at the vertex and following the π's back to the source. For example, starting at vertex 1, *u*<sub>1</sub>.π = 2, *u*<sub>2</sub>.π = 4, *u*<sub>4</sub>.π = 5 ⇒ the shortest path to vertex 1 is {5,4,2,1}.

All Pairs Shortest Path
=======================

Bellman-Ford and Dijkstra's algorithms provide a means to find the shortest path from a *given* source. However often we may wish to find the shortest paths between *all pairs* of vertices. One way to accomplish this would be to simply run Bellman-Ford or Dijkstra's algorithm for each vertex in the graph. Thus the run times for these strategies would be (particularly for dense graphs where \|*E*\| ≈ \|*V*\|<sup>2</sup>):

> **Bellman-Ford** - \|*V*\| O(*VE*) ≈ O(*V*<sup>4</sup>)
>
> **Dijkstra** - \|*V*\| O(*V*<sup>2</sup> + *E*) ≈ O(*V*<sup>3</sup>)
>
> > \|*V*\| O(*V* lg *V* + *E*) ≈ O(*V*<sup>2</sup> lg *V* + *VE*)

In the case of dense graphs an often more efficient algorithm (with very low hidden constants) for finding all pairs shortest paths is the *Floyd-Warshall algorithm*.

Floyd-Warshall Algorithm
------------------------

The Floyd-Warshall algorithm works based on a property of *intermediate* vertices of a shortest path. An *intermediate* vertex for a path *p* = \<*v*<sub>1</sub>, *v*<sub>2</sub>, ..., *v*<sub>j</sub>\> is any vertex other than *v*<sub>1</sub> or *v*<sub>j</sub>.

If the vertices of a graph *G* are indexed by {1, 2, ..., *n*}, then consider a subset of vertices {1, 2, ..., *k*}. Assume *p* is a minimum weight path from vertex *i* to vertex *j* whose intermediate vertices are drawn from the subset {1, 2, ..., *k*}. If we consider vertex *k* on the path then either:

> *k* is **not** an intermediate vertex of *p* (i.e. is not used in the minimum weight path)
>
> > ⇒ all intermediate vertices are in {1, 2, ..., *k*-1}
>
> *k* is an intermediate vertex of *p* (i.e. is used in the minimum weight path)
>
> > ⇒ we can divide *p* at *k* giving two subpaths *p*<sub>1</sub> and *p*<sub>2</sub> giving *v*<sub>i</sub> ↝ *k* ↝ *v*<sub>j</sub>
> >
> > ⇒ by Lemma 24.1 (subpaths of shortest paths are also shortest paths) subpaths *p*<sub>1</sub> and *p*<sub>2</sub> are shortest paths with intermediate vertices in {1, 2, ..., *k*-1}

Thus if we define a quantity *d*<sup>(k)</sup><sub>ij</sub> as the minimum weight of the path from vertex *i* to vertex *j* with intermediate vertices drawn from the set {1, 2, ..., *k*} the above properties give the following recursive solution

> ![image](images/lecture14/FloydWarshRecurse.png)

Thus we can represent the optimal values (when *k* = *n*) in a matrix as

> ![image](images/lecture14/FloydWarshMat.png)

**Algorithm**

Basically the algorithm works by repeatedly exploring paths between every pair using each vertex as an intermediate vertex.

<pre>
	FLOYD-WARSHALL(W,n)
	1  D<sup>(0)</sup> = W
	2  Π<sup>(0)</sup> = π<sup>(0)</sup><sub>ij</sub> = NIL if i = j or w<sub>ij</sub> = ∞
	                 = i   if i ≠ j and w<sub>ij</sub> &lt; ∞
	3  for k = 1 to n
	4     let D<sup>(k)</sup> = (d<sup>(k)</sup><sub>ij</sub>) be a new <i>n</i> x <i>n</i> matrix
	5     for i = 1 to n
	6        for j = 1 to n
	7           d<sup>k</sup><sub>ij</sub> = min(d<sup>(k-1)</sup><sub>ij</sub>, d<sup>(k-1)</sup><sub>ik</sub> + d<sup>(k-1)</sup><sub>kj</sub>)
	8           if d<sup>(k-1)</sup><sub>ij</sub> &le; d<sup>(k-1)</sup><sub>ik</sub> + d<sup>(k-1)</sup><sub>kj</sub>
	9              π<sup>(k)</sup><sub>ij</sub> = π<sup>(k-1)</sup><sub>ij</sub>
	10          else
	11             π<sup>(k)</sup><sub>ij</sub> = π<sup>(k-1)</sup><sub>kj</sub>
	12 return D<sup>(n)</sup>
</pre>

Since Floyd-Warshall is simply three (tight) nested loops, the run time is clearly O(*V*<sup>3</sup>).

**Example**

Using the same directed graph from the previous examples

> ![image](images/lecture14/FloydWarshexample.png)

*Initialization*: (*k* = 0)

> ![image](images/lecture14/FloydWarshexample1.png)

*Iteration 1*: (*k* = 1) Shorter paths from 2 ↝ 3 and 2 ↝ 4 are found through vertex 1

> ![image](images/lecture14/FloydWarshexample2.png)

*Iteration 2*: (*k* = 2) Shorter paths from 4 ↝ 1, 5 ↝ 1, and 5 ↝ 3 are found through vertex 2

> ![image](images/lecture14/FloydWarshexample3.png)

*Iteration 3*: (*k* = 3) No shorter paths are found through vertex 3

> ![image](images/lecture14/FloydWarshexample4.png)

*Iteration 4*: (*k* = 4) Shorter paths from 1 ↝ 2, 1 ↝ 3, 2 ↝ 3, 3 ↝ 1, 3 ↝ 2, 5 ↝ 1, 5 ↝ 2, 5 ↝ 3, and 5 ↝ 4 are found through vertex 4

> ![image](images/lecture14/FloydWarshexample5.png)

*Iteration 5*: (*k* = 5) No shorter paths are found through vertex 5

> ![image](images/lecture14/FloydWarshexample6.png)

The final shortest paths for all pairs is given by

> ![image](images/lecture14/FloydWarshexample7.png)

**Transitive Closure**

Floyd-Warshall can be used to determine whether or not a graph has *transitive closure*, i.e. whether or not there are paths between all vertices.

> -   Assign all edges in the graph to have weight = 1
> -   Run Floyd-Warshall
> -   Check if *all* *d*<sub>ij</sub> \< *n*

This procedure can implement a slightly more efficient algorithm through the use of logical operators rather than min() and +.

Johnson's Algorithm
-------------------

While Floyd-Warshall is efficient for dense graphs, if the graph is sparse then an alternative all pairs shortest path strategy known as *Johnson's algorithm* can be used. This algorithm basically uses Bellman-Ford to detect any negative weight cycles and then employs the technique of *reweighting* the edges to allow Dijkstra's algorithm to find the shortest paths. This algorithm can be made to run in O(*V*<sup>2</sup> lg *V* + *VE*).


