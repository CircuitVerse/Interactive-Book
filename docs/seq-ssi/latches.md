---
layout: circuitverse
title: Latches
nav_order: l0s000
cvib_level: basic
parent: Sequential SSI
has_children: false
---


# Latches
{: .no_toc}


## Table of contents
{: .no_toc .text-delta}

1. TOC
{:toc}


## Latches

## Introduction

There are two types of memory elements based on the type of triggering that is suitable to operate it.

1. Latches
1. Flip-flops

Latches operate with enable signal, which is level sensitive. 
Whereas, flip-flops are edge sensitive. 
Let's discuss about flip-flops in next module. 
Latches are basic storage elements that operate with signal levels (rather than signal transitions). They are level-sensitive devices, that are useful for the design of the asynchronous sequential circuits. They, generally, have 2 inputs and 1 output pins. And the process where the output of the circuit depends on the previous state and the present input value(s) supplied, with the output value being constant (changing only for a particular condition in the input(s)), is referred to as latching.

## Differences between latches and flip-flops


| Latches | Flip-flops |
|:---|:---|
| Respond throughout the active enable level | Sample at the active clock edge |
| A clock phase or another control signal can enable the latch | A clock transition controls normal data capture |
| A transparent D latch follows D while enabled and holds its value otherwise | A D flip-flop holds its sampled value between active edges |

Switching activity, circuit implementation and load determine power and timing. Compare the devices under the same operating conditions.

## Sub-modules

Now, let us discuss about SR Latch, D Latch, JK Latch & T Latch one by one.

1. [SR latch](#sr_latch)
2. [D latch](#d_latch)
3. [JK latch](#jk_latch)
4. [T latch](#t_latch) 


## SR latch
{: .no_toc #sr_latch}

## Introduction

SR Latch is also called as Set Reset Latch. This latch affects the outputs as long as the enable, E is maintained at ‘1’. The circuit diagram of SR Latch is shown in the following figure.

{% include image.html url="/assets/images/sr_latch.jpg" description="" %}

This circuit has two inputs S & R and two outputs Q(t) & Q(t)’. The **upper NOR gate** has two inputs R & complement of present state, Q(t)’ and produces next state, Q(t+1) when enable, E is ‘1’.
Similarly, the **lower NOR gate** has two inputs S & present state, Q(t) and produces complement of next state, Q(t+1)’ when enable, E is ‘1’.

A 2-input NOR gate produces an output, which is the complement of another input when one of the input is ‘0’. Similarly, it produces ‘0’ output, when one of the input is ‘1’.

- If S = 1, then next state Q(t + 1) will be equal to ‘1’ irrespective of present state, Q(t) values.

- If R = 1, then next state Q(t + 1) will be equal to ‘0’ irrespective of present state, Q(t) values.

With enable high, S = R = 0 holds the previous state. Setting both inputs to 1 drives both NOR outputs low, so they cease to be complements. Releasing both inputs together can leave the final stored state unpredictable.

## State table 

| S      |    R    |   Q(t+1) |
|:------:|:-------:|:--------:|
|  0     |    0    |  Q(t)    |
|  0     |    1    |    0     |
|  1     |    0    |    1     |
|  1     |    1    |    -     |


Therefore, SR latch performs three types of functions such as Hold, Set & Reset based on the input conditions.



<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/13774" id="sr_latch_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>


## D latch
{: .no_toc #d_latch}

## Introduction

There is one drawback of SR Latch. That is the next state value can’t be predicted when both the inputs S & R are one. So, you can overcome this difficulty by D Latch. It is also called as Data Latch. The circuit diagram of D Latch is shown in the following figure.

{% include image.html url="/assets/images/d_latch.jpg" description="" %}

For an active-high gated D latch, the internal NOR latch receives S = E AND D and R = E AND (NOT D). When E = 0, both are zero and the latch holds its previous value. The next two cases assume E = 1.

- If D = 0 → S = 0 & R = 1, then next state Q(t + 1) will be equal to ‘0’ irrespective of present state, Q(t) values. This is corresponding to the second row of SR Latch state table.

- If D = 1 → S = 1 & R = 0, then next state Q(t + 1) will be equal to ‘1’ irrespective of present state, Q(t) values. This is corresponding to the third row of SR Latch state table.

## State table

| E | D | Q(t + 1) |
|:---:|:---:|:---:|
| 0 | X | Q(t) |
| 1 | 0 | 0 |
| 1 | 1 | 1 |


Therefore, D Latch Hold the information that is available on data input, D. That means the output of D Latch is sensitive to the changes in the input, D as long as the enable is High.

In this module, you implemented various Latches by providing the cross coupling between NOR gates. Similarly, you can implement these Latches using NAND gates.


<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/4276" id="d_latch_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>


## JK latch
{: .no_toc #jk_latch}

## Introduction

Both SR and JK latches store state through feedback. A JK latch also feeds the complementary outputs back into the input logic. For one update, J = K = 1 complements the stored bit. A long active level can allow repeated toggles.

{% include image.html url="/assets/images/jk_latch.png" description="" %}

## State table

| J      |    K    |   Q(t+1) |
|:------:|:-------:|:--------:|
|  0     |    0    |  Q(t)    |
|  0     |    1    |    0     |
|  1     |    0    |    1     |
|  1     |    1    |  Q(t)'   |


## T latch
{: .no_toc #t_latch}

## Introduction

Tie J and K together to form the T input. The table shows a single enabled update. A level-sensitive implementation may toggle repeatedly while T and the enable signal stay high.

## State table 

| T      |   Q(t)  |   Q(t+1) |
|:------:|:-------:|:--------:|
|  0     |    0    |    0     |
|  0     |    1    |    1     |
|  1     |    0    |    1     |
|  1     |    1    |    0     |

{:.quiz}

1. How many inputs and outputs does a basic cross-coupled NOR SR latch have, excluding any enable circuitry?
	*  1 input & 3 outputs
	*  4 inputs only
	*  3 inputs & 1 output
	1. 2 inputs & 2 outputs

2.  From which latch does D latch is obtained ?
	*  JK latch
	*  T latch
	1. SR latch
	*  None of the above 

3.  JK latch is similar to ?
    *  T latch
	*  D latch
	1. RS latch
	*  None of the above

4. Which T input requests a toggle during an enabled update?
    *  Input is low
	1. Input is high
	*  Output is high
	*  Output is low