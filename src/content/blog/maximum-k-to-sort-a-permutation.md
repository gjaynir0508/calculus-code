---
title: "Maximum K to Sort a Permutation"
description: "Detailed solution explanation examining permutation cycles and why cumulative bitwise AND of misplaced elements yields the maximum k."
pubDate: 2025-08-10
source: "LeetCode"
tags: ["LeetCode", "Bit Manipulation", "Algorithms"]
featured: true
math: true
---

*Originally posted on [LeetCode](https://leetcode.com/problems/maximum-k-to-sort-a-permutation/solutions/7063829/detailed-explanation-of-why-cumulative-b-vus6/).*

## Intuition

I will try to be as detailed as possible to avoid misunderstanding and help understand the underlying idea and logic.

> **TL;DR:** `k` must have set bits only when other elements we want to swap it with have set bits.

*Note: Skip to [Approach](#approach) if you want a spoiler or want to figure out intuition yourself.*

0. When sorted, each element will have a value equal to its index. So misplaced elements are those whose indices and values are not equal.
1. Permutations form cycles when we point each number to the number that is currently placed in its correct position.
   - Single element cycles for elements in correct position (e.g.: `[0, 1]`, cycles are `{0}` and `{1}`).
   - Multi element cycles for others. In this case, we note that every element in such cycle should be swapped or moved at least once to reach its right position (e.g.: `[0, 3, 2, 1]`, a multi element cycle is `{3 -> 1 -> 2}` — 3 is misplaced, 1 is placed in 3's correct pos., 2 is placed in 1's correct position and cycle loops back to 3 being placed in 2's correct position).

   There could be multiple such cycles (e.g.: `[0, 2, 1, 3, 5, 4]` has cycles `{0}`, `{2 -> 1}`, `{3}`, `{5 -> 4}`).

2. If we can swap only when `nums[i] & nums[j] == k`, we should be able to either:
   - find a `k` that satisfies `nums[i] & nums[j] == k` for all (or few depending on the cycles formed) pairs of misplaced indices `i` and `j`. This might not even be possible for most permutations if we want to swap only misplaced elements.
   - find a number `nums[i]` that satisfies `nums[i] & nums[j] == k` for all other misplaced elements `j` (**Note** that `nums[i]` need not be misplaced).

3. We can swap two numbers using an auxiliary element if it satisfies given criteria. And this is where we can utilize the fact that `0 & nums[j] == 0` for any element, so the minimum `k` we can use is `0` and using that, we can swap and sort the given permutation using `nums[i]=0` as the auxiliary element.
   - e.g.: consider `[1, 3, 2, 5, 4, 0]` to swap `nums[1]=3` and `nums[3]=5` using auxiliary element `nums[5]=0`, we can first swap `nums[1]=3` with `nums[5]=0` giving us `[1, 0, 2, 5, 4, 3]`, then `nums[3]=5` with `nums[1]=0` giving us `[1, 5, 2, 0, 4, 3]`, and finally `nums[5]=3` with `nums[3]=0` giving us `[1, 5, 2, 3, 4, 0]` (leaving `0` back in its original position and swapping the required ones).

   Similarly, we could use any `nums[i]` that gives the same Bitwise AND result with any other misplaced element `nums[j]`.

4. When we perform Bitwise AND between two numbers `x` and `y`, the result is always less than or equal to the smaller of `x` and `y` and at least `0`, i.e., `0 <= x AND y <= min(x, y)`. So when we want the Bitwise AND results to be the same across multiple pairs, the minimum value of `k` is `0` as seen already and it can go up to some number $k_{\max}$. From the fact that the result of Bitwise AND has a set bit at some position only if both the operands have a set bit there, we can conclude that when we calculate cumulative Bitwise AND over a set of numbers, the result has a set bit only if all numbers have set bits at that position.

5. We can increase the value of `k` by adding more set bits. So, if we want to use the maximum possible under given constraints `k`, it must be such that it has set bits in positions where all the numbers we wish to swap have set bits. We cannot use `k` when it has a set bit in a position that is unset in any of the elements we want to swap as Bitwise AND cannot result in a set bit unless it is already present in operands (e.g.: We can't use `k=2` $(010)_2$ to swap `nums[j]=4` $(100)_2$ as we can never find `nums[i]` that will result in a set bit at $2^1$ position (2nd pos from right)). So we can start at `k=0` and move up and set bits of `k` when all the elements needed to be swapped have set bits. If there is no such position, all bits of `k` will be unset and `k=0` is the best we can get.

6. For a given cycle, to sort the numbers, we should be able to swap all the numbers in the cycle. So whatever `k` we use must have set bits at positions where all elements in that cycle have set bits (e.g.: `{3 -> 5 -> 7}` all have set bits at least significant position, so $k_{\max}=1$, similarly for `{2` $(010)_2$ `-> 6` $(110)_2$ `-> 3` $(011)_2$ `}` all have set bits at position of $2^1$, so $k_{\max}=2$). This can be efficiently computed as the cumulative Bitwise AND of all the numbers in the cycle. Note that this $k_{\max}$ may or may not be in the cycle (like in the first example with `k` outside cycle, and in second `k` within cycle) - and regardless, we use `nums[i]=k` as the aux element to swap as $k_{\max}=k$ must be at least as small as all elements in the cycle and as `k >= 0`, it must be present in the given permutation.

7. Across cycles, we want to choose a `k` such that it can be used to swap all elements in all cycles, so it is simply the cumulative Bitwise AND across all misplaced elements across all cycles.

So, $k_{\max} = \text{cumulative bitwise AND of misplaced elements}$. Also note that this will be the same as the cumulative bitwise AND of all indices with misplaced elements (they form the same set of numbers).

## Approach

With all the intuition from above, the solution is to simply find the cumulative Bitwise AND of all the misplaced elements. This gives us the maximum possible value of `k`. We loop through the possible indices (`0` through `n - 1`) and an element is misplaced if `nums[i] != i`. We can maintain a cumulative AND by initializing it after finding a misplaced element (practically the first misplaced element); we can't use any other general initialization like `0`, `1` or `nums[0]` as computing AND with it would give wrong results (specifically when the initialized value is not a misplaced element).

## Complexity

- **Time complexity:** $O(n)$
- **Space complexity:** [Auxiliary] $O(1)$

## Code

```python
class Solution:
    def sortPermutation(self, nums: List[int]) -> int:
        res = -1
        for i in range(len(nums)):
            if nums[i] != i:
                if res < 0: res = nums[i]
                res &= nums[i]
        return max(res, 0)
```
