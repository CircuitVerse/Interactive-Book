---
layout: circuitverse
title: Race conditions
nav_order: l1s000
cvib_level: medium
parent: Sequential Design
has_children: false
---


# Race conditions
{: .no_toc}


## Table of contents
{: .no_toc .text-delta}

1. TOC
{:toc}

## Introduction

Before getting into the _race around condition_, let us have a look at the JK flip-flop's truth table.

| Clock Input | Inputs || Outputs || Comments |
| | J | K | Q | Q' | |
|---|---|---|------------------|------------------|-----------|
| 0 | X | X | Same as previous | Same as previous | No change |
| 1 | 0 | 0 | Same as previous | Same as previous | No change |
| 1 | 0 | 1 | 0 | 1 | Reset |
| 1 | 1 | 0 | 1 | 0 | Set |
| 1 | 1 | 1 | Opposite of previous | Opposite of previous | Toggle |

Q and its inverse are complementary outputs observed at the same time. With J = K = 1, one enabled update complements the previous Q.

Now, let us look at the timing diagram of JK flip-flop.

{% include image.html url="/assets/images/JK_timingdiagram.png" description="" %}

Here, T is the time period of the clock whereas delta t is the propagation delay. The delay between input and output is called a propagation delay.

This is what was expected, but the output may not be like this all the time. This is where **Race around condition** comes into the play.

Let us look at the timing diagram of JK flip-flop when the race around condition is considered.

{% include image.html url="/assets/images/JK_timingdiagram_race.png" description="" %}

With J = K = 1 in a level-sensitive circuit, the first toggle takes a finite time. If the output can feed back and trigger another toggle before the enable closes, the final state depends on how many toggles fit into the pulse. This is **race around**. The same risk applies when J and K are tied high as a T input.

## Methods to eliminate race around condition

### Pulse timing

The active pulse width is only part of the period T. For example, a 10 ns clock with a 40% high duty cycle is high for 4 ns. A pulse must allow the intended update while preventing a second feedback transition. Relying on a fixed delay is fragile because delays vary with operating conditions.

### Use of edge-triggered flip-flop
 
An edge-triggered flip-flop samples at its specified transition. Holding the clock high afterward creates no additional sampling edges. The device still requires its specified minimum pulse widths and setup and hold times.

### Use of master-slave JK flip-flop

If the flip flop is made to toggle over one clock period then racing around condition can be eliminated.
This is done by using Master-Slave JK flip-flop.

{:.quiz}

1. The delay between input and output is called `______`.
   1. Propagation delay
   * Contamination delay
   * Rise time
   * Edge rate
2. Which design separates input capture and output transfer into opposite clock phases?
   1. A master-slave JK flip-flop
   * A single transparent D latch
   * A combinational XOR gate
3. What causes race around in an enabled level-sensitive JK circuit?
   1. J and K are both high and the pulse allows repeated feedback transitions.
   * J and K are both low.
   * The clock is held at its inactive level.
