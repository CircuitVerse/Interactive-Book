---
layout: circuitverse
title: Flip-flops
nav_order: l0s001
cvib_level: basic
parent: Sequential SSI
has_children: false
---


# Flip-flops
{: .no_toc}


## Table of contents
{: .no_toc .text-delta}

1. TOC
{:toc}


## Flip-flops

## Introduction

You covered about latches in the previous modules. Those are the basic building blocks of flip-flops. You can implement flip-flops in two methods.

In first method, cascade two latches in such a way that the first latch is enabled for every positive clock pulse and second latch is enabled for every negative clock pulse. So that the combination of these two latches become a flip-flop.

In second module, you can directly implement the flip-flop, which is edge sensitive. In this module, let us discuss the following flip-flops using second method.

## Differences between latches and flip-flops


| Latches | Flip-flops |
|:---|:---|
| Respond throughout the active enable level | Sample at the active clock edge |
| A clock phase or another control signal can enable the latch | A clock transition controls normal data capture |
| A transparent D latch follows D while enabled and holds its value otherwise | A D flip-flop holds its sampled value between active edges |

Switching activity, circuit implementation and load determine power and timing. Compare the devices under the same operating conditions.


## Sub-modules
A pair of cross-coupled NOR or NAND gates forms a latch. To build a flip-flop, add clock-controlled stages that isolate the stored output from changes at the input between sampling edges.

1. [SR flip-flop](#sr_flipflop)
2. [D flip-flop](#d_flipflop)
3. [JK flip-flop](#jk_flipflop)
4. [T flip-flop](#t_flipflop)
5. [Master-slave JK flip-flop](#m_flipflop)


## SR flip-flop
{: .no_toc #sr_flipflop}

## Introduction

SR flip-flop operates with only positive clock transitions or negative clock transitions. Whereas, SR latch operates with enable signal. The circuit diagram of SR flip-flop is shown in the following figure.

{% include image.html url="/assets/images/sr_flipflop.jpg" description="" %}

This circuit has two inputs S & R and two outputs Q(t) & Q(t)’. Unlike the SR latch which responds to enable levels, the SR flip-flop is edge-triggered — outputs change only on the positive clock transition.

## State table 

| S      |    R    |   Q(t+1) |
|:-------|:--------|:---------|
|  0     |    0    |  Q(t)    |
|  0     |    1    |    0     |
|  1     |    0    |    1     |
|  1     |    1    |    -     |

Here, Q(t) & Q(t + 1) are present state & next state respectively. So, SR flip-flop can be used for one of these three functions such as Hold, Reset & Set based on the input conditions, when positive transition of clock signal is applied. 

## Characteristic table 

Therefore, SR Flip Flop performs three types of functions such as Hold, Set & Reset based on the input conditions.

| S      |    R    |   Q(t) |   Q(t+1) |
|:-------|:--------|:-------|:---------|
|0	|0	|0	|0|
|0	|0	|1	|1|
|0	|1	|0	|0|
|0	|1	|1	|0|
|1	|0	|0	|1|
|1	|0	|1	|1|
|1	|1	|0	|x|
|1	|1	|1	|x|

By using three **variable K-Map**, you can get the simplified expression for next state, Q(t + 1). The three variable K-Map for next state, Q(t + 1) is shown in the following figure.

{% include image.html url="/assets/images/3_variable_k_map_next_state.jpg" description="" %}

The maximum possible groupings of adjacent ones are already shown in the figure. Therefore, the simplified expression for next state Q(t + 1) is
```yaml
          Q(t + 1) = S + R'.Q(t)
```

<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/12264" id="sr_flipflop_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>


## D flip-flop
{: .no_toc #d_flipflop}

## Introduction

D flip-flop operates with only positive clock transitions or negative clock transitions. Whereas, D latch operates with enable signal. That means, the output of D flip-flop is insensitive to the changes in the input, D except for active transition of the clock signal. The circuit diagram of D flip-flop is shown in the following figure.

{% include image.html url="/assets/images/d_flipflop.jpg" description="" %}

This circuit has single input D and two outputs Q(t) & Q(t)’. Unlike the D latch which is level-sensitive (output follows input whenever enable is HIGH), the D flip-flop is edge-triggered — it updates output Q only on the rising edge of the clock signal, ignoring changes to D at all other times.


## State table

| D    |    Q(t+1) | 
|:-------|:--------|
|  0     |    0    | 
|  1     |    1    |


Therefore, D flip-flop always Hold the information, which is available on data input, D of earlier positive transition of clock signal. From the above state table, the next state equation can be directly written as
```yaml
        Q(t + 1) = D
```
Next state of D flip-flop is always equal to data input, D for every positive transition of the clock signal. Hence, D flip-flops can be used in registers, shift registers and some of the counters.

<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/12254" id="d_flipflop_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>

## Mapping to Verilog

CircuitVerse implements the D flip-flop as **edge-triggered**.
The exported Verilog reflects this correctly:
```verilog
// D Flip-Flop — edge-triggered (what CircuitVerse implements)
always @(posedge clk) begin
    Q <= D;
end
```

This is fundamentally different from a D latch, which would use:
```verilog
// D Latch — level-sensitive (NOT what CircuitVerse implements)
always @(D or en) begin
    if (en) Q = D;
end
```

> **Note:** Always use `<=` (non-blocking assignment) inside
> `always @(posedge clk)` blocks. Using `=` (blocking assignment)
> in clocked flip-flop logic is a common mistake that causes
> simulation mismatches.

## JK flip-flop
{: .no_toc #jk_flipflop}

## Introduction

JK flip-flop is the modified version of SR flip-flop. It operates with only positive clock transitions or negative clock transitions. The circuit diagram of JK flip-flop is shown in the following figure.

{% include image.html url="/assets/images/jk_flipflop.jpg" description="" %}

This circuit has two inputs J & K and two outputs Q(t) & Q(t)’. The operation of JK flip-flop is similar to SR flip-flop. Here, the inputs of SR flip-flop are considered as **S = J Q(t)’** and **R = KQ(t)** in order to utilize the modified SR flip-flop for 4 combinations of inputs.

## State table 

| J      |    K    |   Q(t+1) |
|:-------|:--------|:---------|
|  0     |    0    |  Q(t)    |
|  0     |    1    |    0     |
|  1     |    0    |    1     |
|  1     |    1    |  Q(t)’   |

Here, Q(t) & Q(t + 1) are present state & next state respectively. So, JK flip-flop can be used for one of these four functions such as Hold, Reset, Set & Complement of present state based on the input conditions, when positive transition of clock signal is applied.

## Characteristic table 


| J      |    K    |   Q(t) |   Q(t+1) |
|:-------|:--------|:-------|:---------|
|0	|0	|0	|0|
|0	|0	|1	|1|
|0	|1	|0	|0|
|0	|1	|1	|0|
|1	|0	|0	|1|
|1	|0	|1	|1|
|1	|1	|0	|1|
|1	|1	|1	|0|

By using three variable K-Map, you can get the simplified expression for next state, Q(t + 1). The **three variable K-Map** for next state, Q(t + 1) is shown in the following figure.

{% include image.html url="/assets/images/jk_3_variable_kmap.jpg" description="" %}

The maximum possible groupings of adjacent ones are already shown in the figure. Therefore, the simplified expression for next state Q(t+1) is
```yaml
          Q(t + 1) = J.Q(t)' + K'.Q(t)
```

<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/12263" id="jk_flipflop_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>


## T flip-flop
{: .no_toc #t_flipflop}

## Introduction

T flip-flop is the simplified version of JK flip-flop. It is obtained by connecting the same input ‘T’ to both inputs of JK flip-flop. It operates with only positive clock transitions or negative clock transitions. The circuit diagram of T flip-flop is shown in the following figure.

{% include image.html url="/assets/images/t_flipflop.jpg" description="" %}

This circuit has single input T and two outputs Q(t) & Q(t)’. The operation of T flip-flop is same as that of JK flip-flop. Here, the inputs of JK flip-flop are considered as J = T and K = T in order to utilize the modified JK flip-flop for 2 combinations of inputs. So, the other two combinations of J & K are eliminated, for which those two values are complement to each other in T flip-flop.

## State table 


| T    |    Q(t+1) | 
|:-------|:--------|
|  0     |    Q(t)    | 
|  1     |    Q(t)'    |

Here, Q(t) & Q(t + 1) are present state & next state respectively. So, T flip-flop can be used for one of these two functions such as Hold, & Complement of present state based on the input conditions, when positive transition of clock signal is applied. 


## Characteristic table


|T	     |Q(t)	   |Q(t + 1)|
|:-------|:--------|:-------|
|0	|0	|0|
|0	|1	|1|
|1	|0	|1|
|1	|1	|0|

From the above characteristic table, the next state equation can be directly written as:


```yaml
          Q(t + 1) = T'.Q(t) + T.Q(t)'
          => Q(t + 1) = T ⊕ Q(t)
```

The output of T flip-flop always toggles for every positive transition of the clock signal, when input T remains at logic High (1). Hence, T flip-flop can be used in counters.


<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/12258" id="t_flipflop_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>


## Master-slave JK flip-Flop
{: .no_toc #m_flipflop}

## Introduction

A master-slave JK flip-flop uses two latches enabled on opposite clock levels. Only one stage is transparent at a time.

{% include image.html url="/assets/images/masterslave_jk_flipflop.png" description="" %}

In this design, the master is enabled while the clock is high and the slave holds its previous value. When the clock falls, the master closes and the slave copies the stored value.

## Master-slave JK flip-flop constructed by using NAND gates

{% include image.html url="/assets/images/masterslave_jk_flipflop_nand.png" description="" %}

## State table

This table assumes that J and K remain stable throughout the high phase of the clock and meet the timing requirements at the falling edge. A brief pulse while the master is transparent can change its stored state even if the input returns to its previous value before the falling edge. The slave then copies that stored state.

| Clock | J | K | Q(n+1) | Operation |
|:---:|:-:|:-:|:------:|:----------:|
| No falling edge | X | X | Q(n) | Hold |
| Falling edge | 0 | 0 | Q(n) | Hold |
| Falling edge | 0 | 1 | 0 | Reset |
| Falling edge | 1 | 0 | 1 | Set |
| Falling edge | 1 | 1 | NOT Q(n) | Toggle |

Here, Q(n) is the present state and Q(n+1) is the next state.

## Characteristic table

| Q(n) | J | K | Q(n+1) |
|:---:|:-:|:-:|:------:|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |


## Excitation table

| Q(n) | Q(n+1) | J | K |
|:---:|:-:|:-:|:------:|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | X |
| 1 | 0 | X | 1 |
| 1 | 1 | X | 0 |


## Characteristic equation

````
Q(n+1) = Q(n)'J + Q(n)K'
````
<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/47630" id="masterslave_jk_flipflop_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>

### Race-Around Condition
In a level-sensitive JK circuit with J = K = 1, feedback can trigger several toggles during a sufficiently long active pulse. In the master-slave circuit, the output stage holds its value while the master is transparent. The output updates when the slave opens.


---


## Flip-flops interaction

{% include flipflop2.html %}
