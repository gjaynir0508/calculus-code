---
title: "Minimum Cost to Merge Sorted Lists"
description: "Solution write-up covering bitmask subset/partition DP and order statistics for merging sorted lists with minimum cost."
pubDate: 2026-01-05
source: "LeetCode"
tags: ["LeetCode", "Dynamic Programming", "Algorithms"]
featured: true
math: true
---

*Originally posted on [LeetCode](https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/solutions/7469008/sospartition-dp-and-order-statistics-for-8f4p).*

## Intuition

Greedy fails, so need to check all possibilities efficiently, some sort of DP.

## Approach

To efficiently explore all possibilities, we can utilize bitmask based Subset/Partition DP. We can represent with bitmasks, which lists have been merged. (If you are new to this kind of DP, I would recommend reading about it from other places like [USACO Guide](https://usaco.guide/plat/dp-sos) or CF blogs [1](https://codeforces.com/blog/entry/45223), [2](https://codeforces.com/blog/entry/105247)).

Let each mask represent the following - a set bit at pos $k$ (counted with 0-based indexing from least significant bit), means that this is the state where the list `lists[k]` has been merged. So, individual lists at the beginning are at states $2^i$ for their 0-based index `i` in the lists. e.g.: mask `1101` represents the state where lists at indices $0$, $2$, and $3$ are merged.

Now that we can represent a merged mask, we can calculate minimum cost as the cost to transition from two **proper** submasks (not including 0 and the current mask itself).

$$
\begin{aligned}
\text{dp}[mask] = \min_{m \in mask} \bigl(&\text{dp}[m] + \text{dp}[mask \oplus m] \\
&+ \text{length}[m] + \text{length}[mask \oplus m] + \lvert \text{median}[m] - \text{median}[mask \oplus m] \rvert\bigr)
\end{aligned}
$$

Here, the optimal cost to merge, the length and median of each of the submasks has to be available for transition. We can:

- precompute the lengths and medians for all submasks.
- order the DP computation to calculate in the right order so that submasks are already solved for.

With this set up, we need a way to efficiently compute lengths and medians. Lengths are straightforward to calculate - add lengths of all lists in this mask (set bits represent lists present in this mask, either from scratch, or sum of lengths of masks represented by Least Set Bit (obtainable with `i & -i`) and the precomputed length of remaining part (it is just `i ^ (i & -i)`)), but median needs some more thinking. As the constraints are small, we might be able to calculate in a brute-forced manner the medians for each submask but there is a different (better) approach.

We can use the fact that the total number of elements in the lists is limited to 2000, we can just check all possible elements if they can be the median of the mask.

We can do this using **order statistics**, counting the number of elements less than or equal to the current candidate median across all lists, and the smallest candidate with cumulative count $\ge \lfloor \frac{\text{length} + 1}{2} \rfloor$ (length of the merged list represented by current mask) is the median.

For example, if we have a single list, `[1,2,2,3,4]`, length is `5`, so median should be at index `(5+1)/2 = 3` [keeping in mind the median condition - left middle child for even, we must use `floor((n+1)/2)`] the count of number of elements:

- $\le 1$ is `1` which is less than the required count of `3`.
- $\le 2$ is `3` which is the smallest element with count `>=3`, hence our median.
- $\le 3$ is `4` which is also `>=3` but we have a smaller candidate, so this is not the median.

The idea can be extended similarly to multiple lists, by adding up such counts over all lists (try it yourself as an exercise, or look at the next example or code attached at the end).

Now, one thought to have is that, we can store masks for which lists a particular value is present and use it to verify if it is present in current mask and then see if it is the valid median, but it is actually unnecessary to check for presence in current mask.

The fact we can use is, any element not in the mask *can not be the first to break that threshold* of half the total length of lists represented by current mask, **as it will have the same count as the largest element less than it but present in any of the lists in the mask**. This establishes a monotonic condition, enabling us to use binary search for the candidate on a sorted list of candidate medians (all unique values across all arrays).

e.g.: Say, we want to merge lists `[1,2]` and `[5, 6]`, we have merged length as `4`, so median candidate should have count `c >= floor((4+1)/2)` i.e., `c >= 2` (equivalently, this can be thought of as `c * 2 >= length`), say we have, from all the given lists, all unique values as `[0, 1, 2, 3, 4, 5, 6, 7]`, if we find the order statistics for each value, we see [notation: count (count from list 1 + count from list 2)]:

- $\le 0$ is 0 (0 + 0), less than required count
- $\le 1$ is 1 (1 + 0), less than required count
- $\le 2$ is 2 (2 + 0), equal to the required count `2` → median
- $\le 3$ is 2 (2 + 0), again equal to the required count of `2`, but we notice that $3$ is not in any of the lists currently being merged, so its count is equal to the largest candidate in any of the lists, which is $2$ in this case. Hence $3$ is not the first value to break the monotonic condition (barrier).
- Similarly, other counts can be found and we see that $\# \le 6 = \# \le 7 = 4$ as $7$ is not in the current mask.

So in this example, the median is $2$.

Thus, the median of any subset can be found via order statistics using binary search over all distinct input values.

With this in mind, all that's left to do is iterate over all possible masks, and for each submask for current mask, find the optimal cost.

## Complexity

- **Time complexity:** $O(2^n \cdot \log{V}\cdot n \cdot \log{L} + 3^n)$ where $n$ is the number of lists provided, $V$ is the number of unique values across all lists, and $L$ is the sum of lengths of all lists.
  $2^n$ factor for iterating over all masks, $\log{V}$ for binary searching over all median candidates, and $n\cdot \log{L}$ factor due to iterating over all lists, with a total accumulated size of $L$. Another $O(L\cdot \log{L})$ time factor is required for finding all unique values but it is overshadowed by the other factors.
  The $3^n$ factor comes from the Sum-Over-Subsets part (check the other blogs linked for proof or more info).
- **Space complexity:** $O(2^n+L)$ — to store the precomputed values, DP array and the sorted list of unique values.

## Code

```python
class Solution:
    def minMergeCost(self, lists: List[List[int]]) -> int:
        n = len(lists)
        sz = 1 << n
        med = [0] * sz
        length = [0] * sz
        values = set()
        for i, l in enumerate(lists):
            med[1 << i] = l[(len(l) - 1) // 2]
            length[1 << i] = len(l)
            for v in l:
                values.add(v)

        values = sorted(values)
        vc = len(values)

        def n_lte(mask, x):
            c = 0
            for i in range(n):
                if (mask >> i) & 1:
                    c += bisect_right(lists[i], x)
            return c

        def median(mask, l):
            ok = vc - 1
            ng = -1
            while ng + 1 < ok:
                m = (ok + ng) // 2
                c = n_lte(mask, values[m])
                if 2 * c >= l:
                    ok = m
                else:
                    ng = m
            return values[ok]


        for i in range(sz):
            lsb = i & -i
            l = length[lsb] + length[i ^ lsb]
            length[i] = l
            med[i] = median(i, l)

        dp = [10 ** 12] * sz
        for i in range(n):
            dp[1 << i] = 0

        for i in range(1, sz):
            m = (i - 1) & i
            while m:
                x = i ^ m
                dp[i] = min(dp[i], dp[m] + dp[x] + length[m] + length[x] + abs(med[m] - med[x]))
                m = (m - 1) & i
        return dp[sz - 1]
```
