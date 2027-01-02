---
layout: circuitverse
title: Encoders/Decoders
nav_order: l0s001
cvib_level: basic
parent: Combinational MSI
has_children: false
---


# Encoders and Decoders
{: .no_toc}


## Table of contents
{: .no_toc .text-delta}

1. TOC
{:toc}


## Encoder

## Introduction

Encoder is a combinational circuit which is designed to perform the inverse operation of the decoder. 
An encoder has n number of input lines and m number of output lines. An encoder produces an m bit binary code corresponding to the digital input number. 
The encoder accepts an n input digital word and converts it into an m bit another digital word.

## Block diagram

{% include image.html url="/assets/images/encoder_blockdiagram.jpg" description="" %}

### Examples of encoders ::
   
 * Priority encoders
 * Decimal to BCD encoder
 * Octal to binary encoder
 * Hexadecimal to binary encoder

## Priority encoder

This is a special type of encoder. 
Priority is given to the input lines. 
If two or more input line are 1 at the same time, then the input line with highest priority will be considered. 
There are four input D0, D1, D2, D3 and two output Y0, Y1. 
Out of the four input D3 has the highest priority and D0 has the lowest priority. 
If D3 = 1, the output Y1 Y0 is 11 regardless of the other inputs. If D3 = 0 and D2 = 1, the output is 10 regardless of D1 and D0.

## Block diagram

{% include image.html url="/assets/images/priorityencoder_blockdiagram.jpg" description="" %}

### Truth table

{% include image.html url="/assets/images/priorityencoder_truthtable.jpg" description="" %}

### Logic circuit

{% include image.html url="/assets/images/priorityencoder_logiccircuit.jpg" description="" %}

<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/762" id="encoder_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>

## Decimal to BCD encoder

The Decimal to Binary Encoder usually consists of 10 input lines and 4 output lines. The input is a number written in base 10 and the output is its corresponding equivalent binary coded decimal number (of 4 bits). 

## Octal to binary encoder

The Octal to Binary Encoder encoder usually consists of 8 inputs lines and 3 outputs lines. The input is a number written in base 8 and the output is its corresponding equivalent number in base 2.

## Hexadecimal to binary encoder

A hexadecimal encoder has 16 input lines and four output lines. When exactly one input is active, the output is its four-bit binary index. For example, input F produces 1111.


## Decoder

## Introduction

A decoder is a combinational circuit. 
A full binary decoder with n address inputs has 2<sup>n</sup> outputs, one per address.
Decoder is identical to a demultiplexer without any data input. 
It performs operations which are exactly opposite to those of an encoder.


## Block diagram

{% include image.html url="/assets/images/decoder_blockdiagram.jpg" description="" %}

### Examples of decoders ::
   
 * Code converters
 * BCD to seven segment decoders
 * Nixie tube decoders
 * Relay actuator

## 2-to-4 line decoder

The block diagram of 2 to 4 line decoder is shown in the fig. 
A and B select one of four outputs, D0 through D3. With A as the most significant bit, 00 selects D0, 01 selects D1, 10 selects D2 and 11 selects D3.
Truth table explains the operations of a decoder. 
It shows that each output is 1 for only a specific combination of inputs.

## Block diagram

{% include image.html url="/assets/images/two_fourdecoder_blockdiagram.jpg" description="" %}

## Truth table

{% include image.html url="/assets/images/two_fourdecoder_truthtable.jpg" description="" %}

## Logic circuit

{% include image.html url="/assets/images/two_fourdecoder_logiccircuit.jpg" description="" %}


<iframe width="100%" height="400px" src="https://circuitverse.org/simulator/embed/763" id="decoder_01" scrolling="no" webkitAllowFullScreen mozAllowFullScreen allowFullScreen> </iframe>


{:.quiz}

1. How many input lines exist in Decimal to BCD Encoder ?
	* 4
	1. 10
	* 8
	* 2

2. How many output lines exist in Decimal to BCD Encoder ?
    * 1
	1. 4
	* 3
	* 2

3. For conversion of BCD to seven segment display which of the following component will you use ?
    * Encoder
	1. Decoder
	* Comparator
	* Multiplexer

4. Identify the decoder IC ?
    * 7890
	1. 8870
	* 4047
	* 4041

5. Given both the true and complemented address bits, which gate combines the matching literals for one active-high decoder output?
    1. AND
    * OR
    * NOT

