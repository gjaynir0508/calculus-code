---
title: "Count Ways to Choose Coprime Integers from Rows"
description: "Solution write-up on counting coprime combinations across rows using Möbius inversion, plus fast Python and C++ optimizations."
pubDate: 2025-11-13
source: "LeetCode"
tags: ["LeetCode", "Number Theory", "Mathematics"]
featured: true
math: true
---

*Originally posted on [LeetCode](https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/solutions/7346034/counting-coprime-combinations-using-mobi-plt5/).*

## Intuition

As we need to count number of ways to choose such that GCD equals 1, Number Theory and more specifically, Möbius Inversion is useful.

## Approach

**Note**: I am no expert at Number Theory, I just so happened to find the fastest solution (submission) on LeetCode for this problem and it felt like trickery at first glance. After searching for a while, I found that it used **"Möbius inversion formula"** to quickly compute the required answer. Then, I found this blog on Codeforces explaining a bit more: [[Tutorial] - Math note on Möbius inversion](https://codeforces.com/blog/entry/53925). I couldn't find any solutions on LeetCode explaining something like that, so I thought of writing one and maybe introduce this beautiful trick. The DP as per hints or other solutions works but it doesn't utilize Number Theory to the fullest. If you enjoy such tricks like me, hope this helps :)

**Moving on.** *Please go through the blog post linked above to understand the basic notations and the overall idea*. Our problem is similar to Example Problem 1 in that tutorial. We will define the function $f$ as the answer to the current problem.

$$
f(n) = \sum_{a_1 \in r_1} \sum_{a_2 \in r_2} \cdots \sum_{a_M \in r_M} [\gcd(a_1, a_2, \ldots, a_M) = 1]
$$

where $M$ is the number of rows in the input grid and $n$ is just a placeholder for now, we will define it later after we use the result discussed in the blog linked above:

$$
\sum_{d \mid n} \mu(d) = \epsilon(n) = [n = 1] = \begin{cases} 1 & \text{if } n \text{ equals } 1 \\ 0 & \text{otherwise} \end{cases}
$$

The notation for predicate $P$ used is $[P] = \begin{cases} 1 & \text{if } P \text{ is true} \\ 0 & \text{if } P \text{ is false} \end{cases}$

and $d \mid n$ denotes $d$ divides $n$, so we are essentially looping over all the divisors of $n$. Later we will use $d \mid n$ as a predicate — it is true if $d$ divides $n$ perfectly (leaving no remainder), otherwise it is false.

The blog proves that $\sum_{d \mid n} \mu(d) = \epsilon(n) = [n = 1]$, so using that fact, we can convert $[\gcd(a_1, a_2, \ldots, a_M) = 1] = \epsilon(\gcd(a_1, a_2, \ldots, a_M))$ into its equivalent form using the Möbius function $\mu(d)$ as follows:

$$
\begin{aligned}
f(n)
&= \sum_{a_1 \in r_1} \sum_{a_2 \in r_2} \cdots \sum_{a_M \in r_M} \underbrace{\sum_{d \mid \gcd(a_1, a_2, \ldots, a_M)} \mu(d)}_{\text{using the result from above}} \\
&= \sum_{a_1 \in r_1} \sum_{a_2 \in r_2} \cdots \sum_{a_M \in r_M} \underbrace{\sum_{d=1}^{\gcd(a_1, a_2, \ldots, a_M)} [d \mid a_1][d \mid a_2] \cdots [d \mid a_M]\mu(d)}_{\text{gcd(...) of numbers is } d \text{ when each is div. by } d\text{ *}} \\
&= \sum_{d=1}^{\gcd(a_1, a_2, \ldots, a_M)} \mu(d) \underbrace{\sum_{a_1 \in r_1}[d \mid a_1] \sum_{a_2 \in r_2}[d \mid a_2] \cdots \sum_{a_M \in r_M}[d \mid a_M]}_{\text{number of chosen sets having all elements divisible by } d\text{ **}}
\end{aligned}
$$

**[\*]** When we want the GCD of a set of numbers to be $d$, each of the numbers must be divisible by $d$, hence the predicates $d \mid a_i$ are all true if GCD is $d$, and $[d \mid a_i] = 1$ for all $1 \le i \le M$, giving us $[d \mid a_1][d \mid a_2] \cdots [d \mid a_M] = \prod_{i=1}^{M}[d \mid a_i] = 1$. In the case where at least one of the numbers is not divisible by $d$, the corresponding predicate will be false and the product $\prod_{i=1}^{M}[d \mid a_i]$ becomes zero. This allows us to convert the limits on the summation from a divisor based enumeration to sum over all integers from $1$ to $\gcd(a_1, a_2, \ldots, a_M)$.

**[\*\*]** The inner summations we see give us the count of number of ways we can choose a number from each row such that each of the numbers is divisible by $d$ and hence, all the elements chosen are divisible by $d$. (This is so because the entire summation has values $\in \{0, 1\}$ with value being $1$ only when all $[d \mid a_i]$ are true, i.e., all predicates are true $\implies$ all elements are divisible by $d$.)

Let's denote the number of ways to choose elements one from each row such that each is a multiple of $d$ to be $U(d)$. In that case, we can use some combinatorics to calculate such count for each $d$ in $[1, n]$.

So, our function now becomes:

$$
f(n) = \sum_{d=1}^{\gcd(a_1, a_2, \ldots, a_M)} \mu(d)U(d)
$$

Now, we will have to decide a meaningful value for the placeholder $n$ used in function definition. As we loop through the values of $d$ from $1$ to $\gcd(a_1, a_2, \ldots, a_M)$, it is useful to represent that range using $n$, and this is kind of like the general flow in such conversions into arithmetic functions (start with a placeholder $n$ and give it a meaningful value as we proceed). We still can't just say $n = \gcd(a_1, a_2, \ldots, a_M)$ as the right hand side of this eq. is a variable dependent on the choice of $a_1, a_2, \ldots, a_M$. We will instead use the limits on that value to decide the value of $n$. For a given set of numbers $x_1, x_2, \ldots, x_k$, the GCD will always lie between $1$ and $\max_{1 \le i \le k} x_i$, so, for our grid of numbers, it is reasonable to choose the maximum value among all elements in the grid, say `max_value` $= \max_{i,j} a_{i,j} = V$ (represented with `max_v` in code).

Finally, the function we need to compute is:

$$
f(V) = \sum_{d=1}^{V} \mu(d)U(d)
$$

where $V$ is the maximum value in the entire input grid. In fact, computing this function $f(n)$ for any value $n > V$ will yield the same result as for $d > V$, there will be no elements for which $d$ is a divisor and hence, $U(d)$ will be zero, contributing nothing to the sum.

As $d$ ranges from $1$ to $V$ (`max_value`), we can compute the number of ways to choose numbers one from each row such that all of them are divisible by $u$ as a product of number of numbers divisible by $u$ in each row ([Counting Principles in Combinatorics](https://math4cs.university/notes/02-counting/)).

$$
U(d) = \prod_{r_i \in \text{grid}} \#\{\text{elements in row } r_i \text{ divisible by } d\}
$$

We can compute this by creating a frequency table `div_by_u[row][u]` and going over all numbers row by row as below:

```python
for row in range(len(mat)):
    for num in mat[row]:
        i = 1
        while i * i < num:
            if num % i == 0:
                div_by_u[row][i] += 1
                div_by_u[row][num // i] += 1
            i += 1
        if i * i == num:
            div_by_u[row][i] += 1
```

*Extra — Faster Way to compute the same:* This can alternatively be done by looping $k$ from `max_value` down to `1` and computing row-wise frequency of numbers divisible by $k$ in each row.

Then by product rule, the total number of ways for each $u$ can be calculated into frequency list `U[u]`.

Once these pieces are ready, all that's left is to use them to compute $f(V)$ using the final formula derived.

See below for the full code.

This probably is a longer thought process than the DP solution but in my opinion is a very interesting way to solve GCD and related problems, especially since we can achieve time complexity better than the $O(mnV\log V)$ for the DP approach in the hints.

## Complexity

- **Time complexity:** $O(mn\sqrt{V} + mV + V) = O(mn\sqrt{V} + mV)$ where $V$ is the maximum value in the grid. Because we need to go through each value in grid and compute the frequency table, with each number having divisors in the order of $\sqrt{num}$ we need $O(mn\sqrt{V})$ time, and then we compute the ways for selections to be divisible for each $u$ taking $O(mV)$ time for row-wise products, and finally, the computation of the derived function using Möbius inversion takes $O(V)$ time, resulting in a total of $O(mn\sqrt{V} + mV)$ time complexity.
- **Space complexity:** $O(mV + V) = O(mV)$ — the auxiliary space required for the row-wise divisible elements frequency table and the `U[u]` frequencies.

## Code

```python
class Solution:
    def countCoprime(self, mat: List[List[int]]) -> int:
        MOD = 1_000_000_007
        # list of precomputed values of μ(n) for n in 1..150
        # adding dummy value of -2 for index 0
        mu = [-2, 1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0, -1, 1, 1, 0, -1, 0, -1, 0, 1, 1, -1, 0, 0, 1, 0, 0, -1, -1, -1, 0, 1, 1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 0, 1, -1, 0, 0, 0, 1, 0, -1, 0, 1, 0, 1, 1, -1, 0, -1, 1, 0, 0, 1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 0, 0, 1, -1, -1, 0, 0, 1, -1, 0, 1, 1, 1, 0, -1, 0, 1, 0, 1, 1, 1, 0, -1, 0, 0, 0, -1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, -1, 0, 1, -1, -1, 0, 1, 1, 0, 0, -1, -1, -1, 0, 1, 1, 1, 0, 1, 1, 0, 0, -1, 0]
        max_v = max(max(row) for row in mat)
        div_by_u = [[0] * (max_v + 1) for _ in range(len(mat))]
        for row in range(len(mat)):
            for num in mat[row]:
                i = 1
                while i * i < num:
                    if num % i == 0:
                        div_by_u[row][i] += 1
                        div_by_u[row][num // i] += 1
                    i += 1
                if i * i == num:
                    div_by_u[row][i] += 1
        U = [1] * (max_v + 1)
        for i in range(1, max_v + 1):
            for j in range(len(mat)):
                U[i] = (U[i] * div_by_u[j][i]) % MOD
        res = 0
        # print(U)
        for i in range(1, max_v + 1):
            # print(i, mu[i - 1], U[i])
            res = (res + (mu[i] * U[i])) % MOD
        return res
```

### The Fast Solutions I Saw

The C++ one has crazy optimizations: pragmatic compiler directives (disabled fp-checks and stack protection), aggressive inlining, bit-packed storage and access to precomputed $\mu(d)$ values (computed at compile time), optimizing branch-prediction with bitmask based modular arithmetic and maybe more that I missed to understand.

The Python solution seems to use a Linear Sieve to compute $\mu(d)$ as mentioned in one of the comments in the above linked Codeforces blog. Apart from that, it also computes the frequency table for divisible elements differently, first computing frequencies of elements in each row and then using that to compute frequencies for each divisor in $O(mV \log V)$ time.

```python
MOD = 10**9 + 7
class Solution:

    def mobius_upto(self, n: int) -> List[int]:
        mu = [0] * (n + 1)
        mu[1] = 1
        primes = []
        is_comp = [False] * (n + 1)

        for i in range(2, n + 1):
            if not is_comp[i]:
                primes.append(i)
                mu[i] = -1
            for p in primes:
                x = i * p
                if x > n: break
                is_comp[x] = True
                if i % p == 0:
                    mu[x] = 0
                    break
                else:
                    mu[x] = -mu[i]
        return mu

    def countCoprime(self, mat: List[List[int]]) -> int:
        if not mat or not mat[0]:
            return 0
        maxv = max(max(row) for row in mat)
        mu = self.mobius_upto(maxv)

        freq_rows = []
        for row in mat:
            fr = [0] * (maxv + 1)
            for v in row:
                fr[v] += 1
            freq_rows.append(fr)

        ans = 0

        for d in range(1, maxv + 1):
            if mu[d] == 0:
                continue
            ways = 1
            for fr in freq_rows:
                c = 0
                for mult in range(d, maxv + 1, d):
                    c += fr[mult]
                if c == 0:
                    ways = 0
                    break
                ways = (ways * c) % MOD
            if mu[d] == 1:
                ans += ways
            else:
                ans -= ways
        ans %= MOD
        return ans
```

```cpp
#pragma GCC optimize("fast-math","no-stack-protector")

constexpr uint8_t PRIMES[] = {
    2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151
};

constexpr uint8_t P = sizeof PRIMES - 1, M = PRIMES[P-1] + 1, MAXV = 150;

__attribute__((always_inline, hot)) constexpr inline uint8_t mu_mul(const uint8_t a, const uint8_t b) noexcept {
    const uint8_t c = a & b & 1;
    return c | ((a ^ b) & c + c);
}

__attribute__((always_inline, hot)) constexpr inline uint8_t mu_neg(const uint8_t a) noexcept {
    return a ^ 2 & a << 1;
}

__attribute__((always_inline, hot)) constexpr inline uint8_t mu_get(const uint64_t arr[], const uint8_t i) noexcept {
    return arr[i>>5] >> (i & 0x1F) * 2 & 3;
}

__attribute__((always_inline, hot)) constexpr inline void mu_or(uint64_t arr[], const uint8_t i, const uint64_t v) noexcept {
    arr[i>>5] |= v << (i & 0x1F) * 2;
}

__attribute__((always_inline, hot)) constexpr inline void mu_set(uint64_t arr[], const uint8_t i, const uint64_t v) noexcept {
    auto &aq = arr[i>>5];
    aq = aq & ~(3ull << (i & 0x1F) * 2) | v << (i & 0x1F) * 2;
}

template <class P, class W, P m, P w = (m >> 5)>
constexpr array<W, w+1> calc_mobius() noexcept {
    array<W, w+1> mu = { 1 << 2 };
    const auto mud = mu.data();
    array<P, m+1> lp = {};
    for (P i = 2; i <= m; i++) {
        if (!lp[i]) {
            lp[i] = i;
            mu_or(mud, i, 3);
        }
        for (P j = 0, p = PRIMES[0]; p <= i; p = PRIMES[++j]) {
            const uint v = i * p;
            if (v <= m && p <= lp[i]) {
                lp[v] = p;
                mu_set(mud, v, mu_neg(mu_get(mud, i)) & -(p != lp[i]));
            }
        }
    }
    return mu;
}

class Solution {
private:
    static constexpr uint MOD = 1'000'000'007;
    static constexpr uint8_t MAXQ = MAXV >> 5, MAXN = MAXV;

    static constexpr array<uint64_t, MAXQ+1> MOBIUS = calc_mobius<uint8_t,uint64_t,MAXV>();

    static uint8_t rowcnt[MAXN][MAXV];
    static uint8_t freq[MAXV];

    static uint modadd(uint a, const uint b) noexcept __attribute__((always_inline, hot)) {
        a += b;
        return a - (-(a >= MOD) & MOD);
    }

    static uint modsub(const uint a, const uint b) noexcept __attribute__((always_inline, hot)) {
        return modadd(a, MOD - b);
    }

    static uint modadd(const uint a, const uint b, const bool add) noexcept __attribute__((always_inline, hot)) {
        return modadd(a, (-add & b) + (-!add & MOD - b));
    }

    static uint modpow(uint a, uint e) __attribute__((hot)) {
        uint p = 1;
        for ( ; e; e >>= 1) {
            p = p * (e & 1 ? a : 1ull) % MOD;
            a = (uint64_t)a * a % MOD;
        }
        return p;
    }

public:
    static int countCoprime(const vector<vector<int>> &mat) noexcept __attribute__((hot)) {
        const uint8_t m = mat.size(), n = mat.front().size();
        uint8_t ultv = 0;
        for (uint8_t i = 0; i < m; i++) {
            uint8_t maxv = 0;
            for (const uint8_t v : mat[i]) {
                freq[v-1]++;
                maxv = max(v, maxv);
            }
            auto rcr = rowcnt[i];
            for (uint8_t u = 1; u <= maxv; u++) {
                uint c = 0;
                for (uint v = u; v <= maxv; v += u)
                    c += freq[v-1];
                rcr[u-1] = c;
            }
            fill_n(freq, maxv, 0);
            ultv = max(maxv, ultv);
        }
        constexpr auto mud = MOBIUS.data();
        uint total = 0;
        for (uint u = 1; u <= ultv; u++) {
            if (!mu_get(mud, u)) continue;
            uint f = 1;
            for (uint8_t i = 0; i < m && f; i++)
                f = (uint64_t)f * rowcnt[i][u-1] % MOD;
            total = modadd(total, f, mu_get(mud, u) == 1);
        }
        fill_n(&**rowcnt, m * MAXV, 0);
        return total;
    }
};

uint8_t Solution::rowcnt[MAXN][MAXV];
uint8_t Solution::freq[MAXV];

static const auto init = []() noexcept {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cout.tie(nullptr);
    return 0;
}();
```
