# Advent of Code - 2026 Day 2
https://adventofcode.com/2026/day/2

| Property | Score |
|-------|---------|
|*Difficulty* :|★★☆☆☆|
|*Fun* :|★★★★★|
|*Time* :| Short (~2 hrs)|
|*Overall* :|★★★★★|

⭐⭐⭐⭐⭐

## Part 1
---
*Backstory* : We are to traverse through a repeating pattern of ROYGBV, and find the total distance traveled.

*Strategy Selected* : Okay, I notice that the previous letter is what you are on, so conceivably you don't actually need to keep track.  You always know.  The distances between letters are always set.

    ROYGBV
    012345

    destination index - current index = difference

    if 0 => 6
    if negative => +6
    if positive => keep as is

## Part 2
---
*Backstory* : You have to rearrange the order to move the farthest distance.

*Strategy Selected* : This feels like a custom sort, pull all the r, then v, then b, etc.  Convceivably, you don't even need to actually rearrange the string.

## Core Concepts :
---
*Puzzle Keys* :
- [MDN - Array Sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) - Sort Docs
- 

## Alternative Strategies
---
- **Risk / Trap** : Tricky thing
- 
