---
layout: circuitverse
title: Negative quantities
nav_order: l0s001
cvib_level: basic
parent: Binary representation
has_children: false
---


# Negative quantities
{: .no_toc}


## Table of contents
{: .no_toc .text-delta}

1. TOC
{:toc}


## Signed and unsigned numbers

An **unsigned** binary number can represent zero or a positive integer. In **sign-magnitude** notation, the leftmost bit gives the sign (0 for positive, 1 for negative) and the remaining bits give the magnitude. This encoding has two representations of zero.

For example, the same eight bits `10000011` represent `131` unsigned, `-3` in sign-magnitude notation, and `-125` in two’s complement. Here is how to read them in sign-magnitude notation.

-   The first bit `1` represents that the number is negative
-   The remaining bits `0000011` represent the actual number, `3`

With eight bits, reserving one bit for the sign leaves seven magnitude bits.

-   The minimum and maximum values for an `unsigned 8-bit` number would be `0` to <code>2<sup>8</sup>-1</code> (`0` to `255`)
-   An 8-bit sign-magnitude number ranges from <code>−(2<sup>7</sup>−1)</code> to <code>2<sup>7</sup>−1</code> (`-127` to `127`).


## Complements in binary system

The Binary system has a base of r = 2. The base has r = 2 so the Binary system two types of complements. They are:

1.  1's complement
2.  2's complement.


### 1's complement

To find the 1's complement of a given number, you should change all the 0's to 1's and then all the 1's to 0's. This process is called as 1's complement. Simply negate each digit present in the binary number. An Example for 1's complement is as follows:

```yaml
Given number        1  0  1  0  1
1's complement      0  1  0  1  0
```


### 2's complement

In order to find 2's complement firstly, evaluate 1's complement of the number, and further add 1 to it. 2's complement = 1's complement + 1. An Example of 2's complement is as follows:

```yaml
Given number        1  0  1  0  1
1's complement      0  1  0  1  0

add 1               +           1
		   ---------------
2's complement      0  1  0  1  1
		   ---------------
```

{:.quiz}

1. Using signed two's complement notation, what is the decimal value of 00010001 ?
	* -47
	* +37
	* -149
	1. +17

2.  What is the most negative integer representable in 8-bit two’s complement?
	* -256
	* -255
	1. -128
	* -127

3. Which 8-bit two’s complement pattern represents −78?
    * 11001110
	* 01001110
	1. 10110010
	* 10110001

4. What is the exact range of nonnegative integers representable in 8-bit two’s complement?
    *  0 to 64
	1. 0 to 127
	* 0 to 256
	* 0 to 100.

