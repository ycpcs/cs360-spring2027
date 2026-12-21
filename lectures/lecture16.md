---
layout: default
title: "Lecture 16: NP Completeness"
---

So far in this class we have been concerned with problems that are solvable in *polynomial time*, i.e. the run-time can be bounded by O(*n*<sup>k</sup>) for some constant *k*. We have also seen how dynamic programming can be applied to certain problems to reduce a brute force exponential solution to polynomial time. However there is another interesting class of problems that to this point are not solvable in polynomial time, i.e. we can do no better than brute force. This class of problems is intuitively known as *NP-hard* which are problems that any problem in *NP* can be reduced to (but are not necessarily in *NP*). Furthermore, in this class there are certain problems that are themselves in *NP* and thus are the "hardest" problems in the class *NP* which are known as *NP-complete*. We will only discuss an intuitive understanding of these problems as the formalism is beyond the scope of this course.

Computability
=============

Often we assume that all (well-posed) problems are computable, even if not efficiently. However in 1936 Alan Turing **proved** a problem that is *uncomputable* known as the *Halting Problem*.

**Halting Problem**

Given a description of an algorithm and an initial input, determine whether or not the program halts when executed on the input.

*Proof*

Let **halt**(*a*, *i*) be an algorithm that decides whether or not program *a* halts on input *i*. Then construct the following function:

    trouble(s)
       if halt(s,s) = false
          return true
       else
          infinite loop

Let *t* be the representation of **trouble()** and evaluate **trouble**(*t*), i.e. run trouble on itself. Since **trouble()** is a function, it must either halt or not given any input. Assume **trouble**(*t*) halts

> Since it halts, it must have entered the **if** branch ⇒ **halt**(*t*, *t*) = false. But that occurs if **trouble**(*t*) *does not halt* which **contradicts** the assumption.

Therefore the assumption must be incorrect so **trouble**(*t*) must run forever.

> Since it does not halt, it must have entered the **else** branch ⇒ **halt**(*t*. *t*) = true. But that occurs if **trouble**(*t*) *halts* which **contradicts** the assumption.

Thus in either case we reach a contradiction which means that **halt()** **CANNOT EXIST**, i.e. there is no algorithm that can determine whether or not any algorithm will halt or not on a given input. Note this does **not** mean that there cannot be algorithms that can detect infinite loops, only that a *general* one that works for *all* algorithms and inputs is impossible.

NP Completeness
===============

Complexity theory is a field that investigates the run-time of *decision problems*, i.e. problems that return true/false as the answer. While many of the problems we have looked at are *optimization problems* (e.g. *minimum* spanning trees, *shortest* paths, *maximal flow*, etc.), optimization problems can be recast as decision problems by simply asking "is the value of the solution \< *k* for some constant *k*?" Foregoing problems that are uncomputable, we would like to classify computable problems into "tractable" (i.e. *efficiently* solvable) and "intractable" (i.e. *inefficiently* solvable).

**Set P**

We will formalize this notion by defining a set *P* of problems as ones that can be *solved* in *polynomial time*. By this we mean that the run-time of the algorithms is upper-bounded by O(*n*<sup>k</sup>) for a *constant* k (or at least independent of *n*) even if *k* is very large. In this class we have only analyzed problems ∈ *P*. If a problem is in *P* we say it is *tractable* by which we mean has an efficient algorithm to solve it.

**Set NP**

The set of problems that can be *verified* in *polynomial time*, i.e. given a solution we can check that it is correct in polynomial time, is the class *NP* (non-deterministic polynomial time problems). Clearly *P* ⊆ *NP* (since if we can solve it in polynomial time we can certainly verify a given solution in polynomial time). For many problems in this class (known as *NP-hard* problems), however, no efficient solutions have been found *so far*. It is postulated that for some of them, no polynomial time solution exists and thus they are ∉ *P*. If this can be proven, it would mean that *P* ≠ *NP* and there exist problems that we can do no better than to brute force.

**NP Completeness, P = NP**

Within *NP-hard* class, we define a subset of problems that are the "hardest" ones which are known as *NP-complete* problems. These are the problems to which all other problems in *NP* can be *reduced* (i.e. recast into) in polynomial time. Thus if we can find a solution to **ONE** *NP*-complete problem, we can solve **ALL** *NP*-complete problems (which means all *NP* problems). If this solution is polynomial, then we will have proven that *P* = *NP*, i.e. all problems (in *NP*) have efficient solutions.

The question of whether or not *P* = *NP* is one of the fundamental questions in CS and is the basis of much graduate level research. The "proof" would simply consist of finding **ONE** polynomial time solution to **ANY** *NP*-complete problem.

First *NP*-complete Problem
===========================

While the definitions for the categories of problems is easily understood, the remaining question is

> **Are there any NP-complete problems?**

The answer (suprisingly) is **YES**. One problem proven to be *NP*-complete is known as *circuit satisfiability*.

**Problem**

Given a circuit consisting of Boolean **AND**, **OR**, and **NOT** two input logic gates (**NOT** only has a single input). A circuit is then simply a set of gates with a particular interconnectivity of outputs of certain gates to inputs of subsequent ones (without creating any cycles). Any wire that does not originate from the output of a gate is known as a *circuit input* and any wire that does not terminate at the input of a gate is known as a *circuit output*. We will limit the number of outputs to 1, i.e. the entire circuit returns a *decision* value of 0/1.

The circuit is said to be *satisfiable* if there is an assignment of the inputs that produces a 1 at the output (i.e. outputs **TRUE**). If we assume the size of the circuit *n* is the number of gates in the circuit plus the number of wires, then the problem of determining a set of input values that *satisfies* the circuit can be shown to be *NP*-complete.

*Sketch of Proof*

Clearly we see that the problem is in *NP* since given a particular set of inputs we can compute the result of the circuit in polynomial time. The difficulty is showing that **ANY** problem in *NP* can be represented as a *circuit satisfiability* problem. This is shown by considering any computable algorithm can be represented by a logical circuit that can be encoded into a state machine on a general purpose computer. The operation of the algorithm simply transitions between states in the computer. At some point, one of the bits in the computer will represent the output of the algorithm and thus any algorithm can be reduced to a *circuit satisfiability* problem (in polynomial time).

Problems in *P* and *NP*
========================

Many seemingly similar problems often are in different classes. One version has a polynomial time solution and is thus in *P*, while only a minor modification to the description makes the variant *NP*-complete. For example

> **P** | **NP** |
> ----- | ------ |
> 2-CNF                                 | 3-CNF                                         |
> *Shortest* simple path                | *Longest* simple path                         |
> *Euler* tour (touch each *edge* once) | *Hamiltonian* tour (touch each *vertex* once) |


Reducibility
============

In order to show that a new problem is also *NP*-complete, we will construct a (polynomial time) *reduction* from an instance of a known *NP*-complete problem (e.g. circuit satisfiability) to an instance of the new problem. Thus if we could solve the new problem in polynomial time, we could solve the *NP*-complete problem in polynomial time by simply converting it to an instance of the new problem (in polynomial time), solving the new problem (in polynomial time), and then interpreting the decision result for the *NP*-complete problem (in polynomial time). Since every problem in *NP* can be represented as an instance of the original *NP*-complete problem, if we can show that every instance of the *NP*-complete problem can be reduced to an instance of the new problem, then the new problem must also be *NP*-complete (assuming the new problem is ∈ *NP* itself). This technique has been used to show many interesting problems are *NP*-complete.

Boolean Satisfiability
======================

Using circuit satisfiability as the initial *NP*-complete problem, we can show that *Boolean satisfiability* is *NP*-complete by reducing any instance of circuit satisfiability to Boolean satsifiability.

**Problem**

A Boolean expression is a formula composed of

> 1.  *n* Boolean variables *x*<sub>1</sub>, *x*<sub>2</sub>, ..., *x*<sub>n</sub>
> 2.  *m* Boolean operations consisting of ∧ (logical **AND**), ∨ (logical **OR**), ¬ (logical **NOT**), → (logical **implication**), and ⇔ (logical **if and only if**)
> 3.  parentheses

Parentheses delineate *clauses* that consist of a group of variables that are connected by operands. For example

> φ = (( *x*<sub>1</sub> → *x*<sub>2</sub> ) ∨ ¬ (( *x*<sub>1</sub> ⇔ *x*<sub>3</sub> ) ∨ *x*<sub>4</sub> )) ∧ ¬ *x*<sub>2</sub>

Clearly an assignment that satisfies this expression is \<0, 0, 1, 1\>.

It can be shown that Boolean satisifiability is *NP*-complete by reducing circuit satisfiability to Boolean satisfiability.

*Proof*

While it would seem intuitive to simply write the Boolean expression for the circuit, this cannot necessarily be done in polynomial time if the gates have fan-out greater than two (i.e. the output of one gate goes to the input of more than 2 other gates). Instead what we do is represent each wire in the circuit by a Boolean variable *x*<sub>i</sub>. We then represent each gate by a clause giving the relationship of inputs to output. For example the clause for the following gate

> ![image](images/lecture16/BoolGate.png)

is given by *x*<sub>4</sub> ⇔ ( *x*<sub>1</sub> ∧ *x*<sub>2</sub> ∧ *x*<sub>3</sub> ).

We then construct the Boolean formula by simply **AND**'ing all the clauses with the output (which can be done in polynomial time). Clearly both the circuit satisfiability and Boolean satisfiability counterparts have the same resulting decision outputs. For example, the circuit given by

> ![image](images/lecture16/BoolCircuit.png)

would have the corresponding formula

> φ = *x*<sub>10</sub> ∧ ( *x*<sub>4</sub> ⇔ ¬ *x*<sub>3</sub> )
>
> > ∧ ( *x*<sub>5</sub> ⇔ ( *x*<sub>1</sub> ∨ *x*<sub>2</sub> ))
> >
> > ∧ ( *x*<sub>6</sub> ⇔ ¬ *x*<sub>4</sub> )
> >
> > ∧ ( *x*<sub>7</sub> ⇔ ( *x*<sub>1</sub> ∧ *x*<sub>2</sub> ∧ *x*<sub>4</sub> ))
> >
> > ∧ ( *x*<sub>8</sub> ⇔ ( *x*<sub>5</sub> ∨ *x*<sub>6</sub> ))
> >
> > ∧ ( *x*<sub>9</sub> ⇔ ( *x*<sub>6</sub> ∨ *x*<sub>7</sub> ))
> >
> > ∧ ( *x*<sub>10</sub> ⇔ ( *x*<sub>7</sub> ∧ *x*<sub>8</sub> ∧ *x*<sub>9</sub> ))

Thus if we could solve the Boolean satisfiability problem in polynomial time, we could solve the circuit satisfiablity problem in polynomial time (and by extension any *NP* problem in polynomial time).

3-CNF Satisfiability
====================

If the Boolean expression consists of *exactly* 3 **OR**'ed variables per clause with all the clauses being **AND**'ed, then the expression is said to be in *3-CNF* form (conjunctive normal form).

**Problem**

Given a 3-CNF expression, find an assignment of the literals that satisfies the expression, i.e. causes the expression to evaluate to 1. It can be shown that 3-CNF is also *NP*-complete by reducing general Boolean satisfiability to 3-CNF.

*Proof*

The reduction is performed in three steps:

*Step 1: Convert clauses into a binary parse tree*

Since each Boolean operator is a binary operator, we simply construct a binary parse tree where the nodes are the operators and the literals are leaves. In the case of clauses with multiple literals, we simply add associative paretheses as needed to make binary clauses. We then construct a new expression, similarly to the above reduction from circuit satisfiability to Boolean satisfiability, by **AND**'ing the clauses representing each node with the final output.

*Step 2: Convert each clause into CNF form*

We then construct a truth table for each clause (which contains at most 3 literals) and use the *sum-of-products* method to create an equivalent Boolean expression that evaluates to 0 in which we have a set of **AND**'ed clauses that consist of **OR**'ed literals (this is known as *DNF form* - disjunctive normal form). Finally we negate this expression and apply DeMorgan's law to convert this expression into the equivalent CNF form that evaluates to 1 if and only if the original expression evaluates to 1.

*Step 3: Ensure each clause has exactly 3 literals*

Finally we add auxilarly variables *p* and *q* as needed to clauses that have less than 3 literals as follows

> -   If the clause contains 3 literals, then keep it as is
> -   If the clause contains 2 literals, then create two **AND**'ed clauses that contain *p* and ¬ *p*. In other words, for the clause ( *x*<sub>i</sub> ∨ *x*<sub>j</sub> ) replace it with
>
>     > ( *x*<sub>i</sub> ∨ *x*<sub>j</sub> ∨ *p* ) ∧ ( *x*<sub>i</sub> ∨ *x*<sub>j</sub> ∨ ¬ *p* )
>
> > Since for any assignment of *p*, one of the clauses will evaluate to the original and the other will evaluate to 1 (thus not changing the final result of the original expression).
>
> -   If the clause contains 1 literal, then create four **AND**'ed clauses that contain *p* and ¬ *p* and *q* and ¬ *q*. In other words, for the clause ( *x*<sub>i</sub> ) replace it with
>
>     > ( *x*<sub>i</sub> ∨ *p* ∨ *q* ) ∧ ( *x*<sub>i</sub> ∨ ¬ *p* ∨ *q* ) ∧ ( *x*<sub>i</sub> ∨ *p* ∨ ¬ *q* ) ∧ ( *x*<sub>i</sub> ∨ ¬ *p* ∨ ¬ *q* )
>
> > Again since any assignment of *p* and *q* will make one of the clauses evaluate to the original and all the others evaluate to 1.

This procedure can be done in polynomial time since the first step adds at most one variable and one clause per operator in the original expression, the second step adds at most 8 clauses (since for 3 literals the truth table has 8 rows), and the third step adds at most 4 clauses. Thus the product of these steps remains a constant factor. Since the procedure basically applies the laws of discrete math, the final 3-CNF expression will be satisifiable if and only if the original Boolean expression is satisfiable.

**Example**

Consider the Boolean expression

> φ = (( *x*<sub>1</sub> → *x*<sub>2</sub> ) ∨ ¬ (( ¬ *x*<sub>1</sub> ⇔ *x*<sub>3</sub> ) ∨ *x*<sub>4</sub> )) ∧ ¬ *x*<sub>2</sub>

*Step 1: Draw binary parse tree*

Parse the expression by creating the following output variables of subexpressions:

> *y*<sub>6</sub> = ( ¬ *x*<sub>1</sub> ⇔ *x*<sub>3</sub> )
>
> *y*<sub>5</sub> = ( *y*<sub>6</sub> ∨ *x*<sub>4</sub> )
>
> *y*<sub>4</sub> = ( ¬ *y*<sub>5</sub> )
>
> *y*<sub>3</sub> = ( *x*<sub>1</sub> → *x*<sub>2</sub> )
>
> *y*<sub>2</sub> = ( *y*<sub>3</sub> ∨ *y*<sub>4</sub> )
>
> *y*<sub>1</sub> = ( *y*<sub>2</sub> ∧ ¬ *x*<sub>2</sub> )

Making each of the above operators a node gives the following parse tree

> ![image](images/lecture16/ParseTree.png)

Thus the original expression can be rewritten (by traversing the parse tree) as

> φ' = *y*<sub>1</sub> ∧ ( *y*<sub>1</sub> ⇔ ( *y*<sub>2</sub> ∧ ¬ *x*<sub>2</sub> ))
>
> > ∧ ( *y*<sub>2</sub> ⇔ ( *y*<sub>3</sub> ∨ *y*<sub>4</sub> ))
> >
> > ∧ ( *y*<sub>3</sub> ⇔ ( *x*<sub>1</sub> → *x*<sub>2</sub> ))
> >
> > ∧ ( *y*<sub>4</sub> ⇔ ( ¬ *y*<sub>5</sub> ))
> >
> > ∧ ( *y*<sub>5</sub> ⇔ ( *y*<sub>6</sub> ∨ *x*<sub>4</sub> ))
> >
> > ∧ ( *y*<sub>6</sub> ⇔ ( ¬ *x*<sub>1</sub> ⇔ *x*<sub>3</sub> ))

*Step 2: Convert each clause to CNF*

Constructing the truth table for the first clause φ<sup>'</sup><sub>1</sub> = *y*<sub>1</sub> ⇔ ( *y*<sub>2</sub> ∧ ¬ *x*<sub>2</sub> )) gives

> **y**<sub>1</sub> | **y**<sub>2</sub> | **x**<sub>2</sub> | (**y**<sub>1</sub> ⇔ (**y**<sub>2</sub> ∧ ¬**x**<sub>2</sub>)) |
> --- | --- | --- | --- |
>  0  |  0  |  0  |  1  |
>  0  |  0  |  1  |  1  |
>  0  |  1  |  0  |  0  |
>  0  |  1  |  1  |  1  |
>  1  |  0  |  0  |  0  |
>  1  |  0  |  1  |  0  |
>  1  |  1  |  0  |  1  |
>  1  |  1  |  1  |  0  |

Thus we can write ¬ φ<sup>'</sup><sub>1</sub> by simply **AND**'ing the literals (negating any false values) for each row that evaluates to 0 and **OR**'ing all the 0 rows (i.e. sum-of-products) giving

> ¬ φ<sup>'</sup><sub>1</sub> = ( ¬ *y*<sub>1</sub> ∧ *y*<sub>2</sub> ∧ ¬ *x*<sub>2</sub>) ∨ ( *y*<sub>1</sub> ∧ ¬ *y*<sub>2</sub> ∧ ¬ *x*<sub>2</sub>) ∨ ( *y*<sub>1</sub> ∧ ¬ *y*<sub>2</sub> ∧ *x*<sub>2</sub>) ∨ ( *y*<sub>1</sub> ∧ *y*<sub>2</sub> ∧ *x*<sub>2</sub>)

Finally we can compute the CNF form φ<sup>"</sup><sub>1</sub> = ¬ ( ¬ φ<sup>'</sup><sub>1</sub> ) and using DeMorgan's laws to convert **AND** to **OR** giving

> φ<sup>"</sup><sub>1</sub> = ( *y*<sub>1</sub> ∨ ¬ *y*<sub>2</sub> ∨ *x*<sub>2</sub>) ∧ ( ¬ *y*<sub>1</sub> ∨ *y*<sub>2</sub> ∨ *x*<sub>2</sub>) ∧ ( ¬ *y*<sub>1</sub> ∨ *y*<sub>2</sub> ∨ ¬ *x*<sub>2</sub>) ∧ ( ¬ *y*<sub>1</sub> ∨ ¬ *y*<sub>2</sub> ∨ ¬ *x*<sub>2</sub>)

For the clause φ<sup>'</sup><sub>4</sub> = ( *y*<sub>4</sub> ⇔ ( ¬ *y*<sub>5</sub> )) the truth table would be

> **y**<sub>4</sub> | **y**<sub>5</sub> | (**y**<sub>4</sub> ⇔ ¬**y**<sub>5</sub>)) |
> --- | --- | --- |
>  0  |  0  |  0  |
>  0  |  1  |  1  |
>  1  |  0  |  1  |
>  1  |  1  |  0  |

The sum-of-products for ¬ φ<sup>'</sup><sub>4</sub> gives

> ¬ φ<sup>'</sup><sub>4</sub> = ( ¬ *y*<sub>4</sub> ∧ ¬ *y*<sub>5</sub> ) ∨ ( *y*<sub>4</sub> ∧ *y*<sub>5</sub> )

The CNF form for φ<sup>"</sup><sub>4</sub> = ¬ ( ¬ φ<sup>'</sup><sub>4</sub> ) gives

> φ<sup>"</sup><sub>4</sub> = ( *y*<sub>4</sub> ∨ *y*<sub>5</sub> ) ∧ ( ¬ *y*<sub>4</sub> ∨ ¬ *y*<sub>5</sub> )

*Step 3: Ensure each clause has exactly 3 literals*

Clearly all the clauses in φ<sup>"</sup><sub>1</sub> contain three literals, so that clause is unchanged. However for φ<sup>"</sup><sub>4</sub>, the two clauses only contain 2 literals. Thus we add an auxilary variable *p* to both of them giving

> φ<sup>"'</sup><sub>4</sub> = ( *y*<sub>4</sub> ∨ *y*<sub>5</sub> ∨ *p* ) ∧ ( *y*<sub>4</sub> ∨ *y*<sub>5</sub> ∨ ¬ *p* ) ∧ ( ¬ *y*<sub>4</sub> ∨ ¬ *y*<sub>5</sub> ∨ *p* ) ∧ (¬ *y*<sub>4</sub> ∨ ¬ *y*<sub>5</sub> ∨ ¬ *p* )

Also note that the very first clause in φ<sup>'</sup> only contains one literal ( *y*<sub>1</sub>) so we expand using auxilary variables *p* and *q* giving

> φ<sup>"'</sup><sub>0</sub> = ( *y*<sub>1</sub> ∨ *p* ∨ *q* ) ∧ ( *y*<sub>1</sub> ∨ ¬ *p* ∨ *q* ) ∧ ( *y*<sub>1</sub> ∨ *p* ∨ ¬ *q* ) ∧ ( *y*<sub>1</sub> ∨ ¬ *p* ∨ ¬ *q* )

In this manner we convert the original expression into one that contains **AND**'ed clauses each with *exactly* 3 **OR**'ed literals.

Thus if we could solve 3-CNF in polynomial time we could solve general Boolean satisfiability in polynomial time (and by extension any *NP* problem in polynomial time).
