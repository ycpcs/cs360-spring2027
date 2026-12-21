---
layout: default
title: "Lecture 15: Maximal Flow"
---

The last type of graph problem we will investigate is *maximum flow* problems. Intuitively, these problems can be thought of as starting with a *source* faucet that can provide as much water as possible. The faucet is connected to a *sink* drain that can handle any amount of water through a *network* of pipes. The pipes are of different sizes, i.e. have different *capacities* which limit the *flow* through certain branches of the network. The problem is to determine what is the *maximal flow*, i.e. the most water, that can travel through the network from the faucet to the drain.

Maximum Flow
============

We shall now formalize the *maximum flow* problem in graph terms, state some key definitions for network flows, and prove a very important theorem that will serve as the foundation for the algorithms.

Given a *flow network* *G*(*V*, *E*) which is a *connected, directed* graph with each edge (*u*,*v*) having a *capacity* *c*(*u*,*v*) ≥ 0 (assuming *c*(*u*,*v*) = 0 if (*u*,*v*) ∉ *E*), a *source* vertex *s*, and a *sink* vertex *t*: a *flow* is a function between all pairs of vertices that satisfies

> 1.  0 ≤ *f*(*u*,*v*) ≤ *c*(*u*,*v*) for all *u*,*v* (*capacity constraint*)
> 2.  Σ *f*(*v*,*u*) = Σ *f*(*u*,*v*) for all *v* *except* *s*,*t* (*flow conservation*, i.e. flow in = flow out)

If (*u*,*v*) ∉ *E* then *f*(*u*,*v*) = 0. Furthermore, we restrict the graph to not contain both (*u*,*v*) and (*v*,*u*).

The *value* of a flow is defined as

> ![image](images/lecture15/MaxFlowVal.png)

which is the total amount *out* of the source minus the total amount *into* the source (which is often 0). 

**Problem**

Given *G*, *s*, and *t* find the *maximal flow value*.

*Multiple Source/Sinks*

The problem of multiple sources and/or sinks can be easily recast as a single source, single sink problem by creating "super" source and sink nodes with edges of *infinite* capacity between the "super" nodes and the network source/sinks as illustrated below.

> ![image](images/lecture15/SuperNode.png)

*Antiparallel Edges*

Often a problem may be represented as a graph that contains *antiparallel* edges, i.e. edges between the same vertices but in opposite directions, that have different capacities, e.g. consider upload/download speeds in a traditional computer communication network. This violates the condition that the graph cannot contain both edges. Thus we will make a modification to the flow network to replace one of the antiparallel edges with two edges having the same capacity but connected through a new intermediate vertex as shown below.

> ![image](images/lecture15/AntiParallel.png)

Residual Networks
-----------------

A *residual network* is an *induced graph* that contains edges that can admit more flow, i.e. the edges that are not at capacity. The *residual capacity* of any edge is given by

> ![image](images/lecture15/ResidualCapacity.png)

Thus the residual network consists of *residual edges* for which *c*<sub>f</sub>(*u*,*v*) \> 0. Note that as flow is increased along edges in the original graph, reverse residual edges need to be added to the residual network in the opposite direction (note, these edges were not present in the original network) and thus will produce *unique* antiparallel edges. This will allow for "decreasing" the flow along an edge in the original network.

Augmenting Paths
----------------

An *augmenting path* is a *simple path* from *s* ↝ *t* in the residual network. In other words it is an entire path which can admit additional flow from the source to the sink (all edges along the path have residual capacity). The *residual capacity of an augmenting path* is the maximum amount of additional flow that can be admitted along an augmenting path - which is limited by the *edge* with *minimum* residual capacity.

> ![image](images/lecture15/AugPath.png)

Cuts
----

A *cut* is a partition of *V* into sets *S* and *T* such that *s* ∈ *S* and *T* = *V* - *S* has *t* ∈ *T*. This is similar to MST cuts except that the source must be in one partition and the sink in the other partition (and the graph is directed).

The *net flow* across the cut is *f*(*S*,*T*) and the *capacity* of the cut is *c*(*S*,*T*), which by flow conservation is the flow in the network \|*f*\|.

A *minimum cut* is a cut with *minimum capacity*. Furthermore, the value of any flow is upper bounded by the capacity of any cut.

Max-flow Min-cut Theorem
------------------------

Using the above definitions, the following theorem can be proven:

> If *f* is a flow in a network *G* with source *s* and sink *t*, then the following three statements are equivalent:
>
> > 1.  *f* is a *maximum flow* in *G* (with value \|*f* <sup>\*</sup>\|)
> > 2.  The *residual network* contains **no** *augmenting paths*.
> > 3.  \|*f* \| = *c*(*S*,*T*) for some cut (*S*,*T*) of *G*

Generic Method
--------------

By the max-flow, min-cut theorem, a maximal flow can be found by continually augmenting flow along paths with residual capacity, i.e.

<pre>
	1 Initialize f to 0
	2 while there exists an augmenting path p in the residual network G<sub>f</sub>
	3     augment the flow f along p 
	4 return f
</pre>	

While this algorithm is not particularly useful for implementation, we can observe that for integer capacities the algorithm runs in O(*E*\|*f* <sup>\*</sup>\|) since each iteration checks at most *E* edges (e.g. BFS) and increases the flow by at least 1.

Ford-Fulkerson Algorithm
========================

The *Ford-Fulkerson algorithm* builds upon the general strategy.

<pre>
	1  for each edge (u,v) ∈ G.E
	2     (u,v).f = 0
	3  while there exists a path p from s to t in the residual network G<sub>f</sub>
	4     c<sub>f</sub>(p) = min{ c<sub>f</sub>(u,v) : (u,v) is in p}
	5     for each edge (u,v) in p
	6        if (u,v) ∈ G.E
	7           (u,v).f = (u,v).f + c<sub>f</sub>(p)
	8        else (v,u).f = (v,u).f - c<sub>f</sub>(p)
	9  return f
</pre>

This algorithm runs efficiently as long as the value of the maximal flow \|*f* <sup>\*</sup>\| is reasonably small or if poor augmenting paths are avoided.

Edmonds-Karp Algorithm
======================

An extension that improves upon the basic Ford-Fulkerson method is the *Edmonds-Karp algorithm*. This algorithm finds the augmenting path using BFS ignoring the residual capacities. Thus BFS finds a *shortest path* (in terms of number of edges) to use as the augmenting path. With this modification, it can be shown that Edmonds-Karp runs in O(*VE*<sup>2</sup>).

**Example**

Consider the following flow network

> ![image](images/lecture15/MaxFlowexample.png)

Initially we will remove the anti-parallel edges between vertices 1 and 2 by adding an intermediate vertex 1' and edges with the same capacities, i.e. *c*(1,1') = *c*(1',2) = *c*(1,2) = 8.

> ![image](images/lecture15/MaxFlowexampleMod.png)

Note that clearly \|*f* <sup>\*</sup>\| ≤ 29 (the smaller of the capacities leaving the source or entering the sink).

*Iteration 1:* Choose the augmenting path *p*<sub>1</sub> = \< *s*, 1, *t* \> which has *c*<sub>f</sub>(*p*<sub>1</sub>) = 5 (due to *c*(1,*t*)) giving \|*f*\| = 5 and the residual network

> ![image](images/lecture15/MaxFlowexample1.png)

(note the addition of edges (1,*s*) and (*t*,1) with *c*<sub>f</sub> = 5).

*Iteration 2:* Choose the augmenting path *p*<sub>2</sub> = \< *s*, 1, 3, *t* \> which has *c*<sub>f</sub>(*p*<sub>2</sub>) = 7 (due to *c*(1,3)) giving \|*f*\| = 12 and the residual network

> ![image](images/lecture15/MaxFlowexample2.png)

*Iteration 3:* Choose the augmenting path *p*<sub>3</sub> = \< *s*, 2, 3, *t* \> which has *c*<sub>f</sub>(*p*<sub>3</sub>) = 6 (due to *c*(2,3)) giving \|*f*\| = 18 and the residual network

> ![image](images/lecture15/MaxFlowexample3.png)

*Iteration 4:* Choose the augmenting path *p*<sub>4</sub> = \< *s*, 2, 4, *t* \> which has *c*<sub>f</sub>(*p*<sub>4</sub>) = 9 (due to *c*(*s*,2)) giving \|*f*\| = 27 and the residual network

> ![image](images/lecture15/MaxFlowexample4.png)

*Iteration 5:* Choose the augmenting path *p*<sub>5</sub> = \< *s*, 1, 1', 2, 4, *t* \> which has *c*<sub>f</sub>(*p*<sub>5</sub>) = 1 (due to *c*(2,4)) giving \|*f*\| = 28 and the residual network

> ![image](images/lecture15/MaxFlowexample5.png)

At this point there are no other augmenting paths. Hence the final flow network with a min-cut shown is

> ![image](images/lecture15/MaxFlowexampleCut.png)

with maximal flow \|*f* <sup>\*</sup>\| = 28.

**Note** As we admit flow along an edge (*u*,*v*), we *decrease* flow along the reverse edge (*v*,*u*) which has *c*(*v*,*u*)=0, i.e. the flow provides residual capacity for the reverse edge to allow for "decreasing" the forward flow by "increasing" the reverse flow.

Consider the following example

> ![image](images/lecture15/MaxFlowBack.png)

Clearly we can see that the max flow is \|*f* <sup>\*</sup>\| = 2 since we could follow paths across the top (*p*<sub>1</sub> = \< *s*, 1, 2, *t* \>) and bottom (*p*<sub>2</sub> = \< *s*, 3, 4, *t* \>) of the graph. 

*Iteration 1:* However, consider the following alternative initial augmenting path *p*<sub>1</sub> = \< *s*, 1, 4, *t* \> (which is valid since it also contains only 3 edges) which has *c*<sub>f</sub>(*p*<sub>1</sub>) = 1 giving the residual network

> ![image](images/lecture15/MaxFlowBack1.png)
  
Notice that without the reverse edges, there is no augmenting path from *s* to *t*. However, because admitting flow produces capacity along the reversed edge (*4*, *1*), the residual graph contains augmenting path *p*<sub>2</sub> = \< *s*, 3, 4, 1, 2, *t* \> which also has *c*<sub>f</sub>(*p*<sub>1</sub>) = 1 giving the residual network

> ![image](images/lecture15/MaxFlowBack2.png)

Note this second augmenting path essentially restores the capacity in the original edge (*1*, *4*).
