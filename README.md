# Is this difference real, or just luck?

A permutation test engine built with [stdlib][stdlib].

> **Status:** work in progress. The loop version of the engine works today. The matrix version and the checks come next (see [Roadmap](#roadmap)).

## The problem

In a 1985 survey of 534 US workers, union members earned **$2.16 more per hour** than non-members ($10.80 against $8.64).

Does that gap mean something, or did the survey happen to include a few high earners in one group? The averages alone cannot tell us.

## The idea

If union membership made no difference to pay, the labels "union" and "non-union" would be meaningless, and we could mix them up freely. So we do exactly that:

1. Measure the real difference between the two groups.
2. Shuffle the labels and measure the difference again.
3. Repeat many times.
4. Count how often a shuffled difference is at least as big as the real one.

That share is the **p-value**. A small value means that luck alone rarely produces such a gap.

## A tiny example

Six people, three in each group:

| Group     | Wages      | Average |
| --------- | ---------- | ------- |
| Union     | 10, 12, 14 | 12      |
| Non-union | 8, 9, 10   | 9       |

The real difference is 3. There are only 20 ways to choose which three people are "union", so we can check them all. In 4 of the 20, the difference is 3 or more in either direction.

The p-value is 4 / 20 = **0.20**. Luck alone gives a gap this big one time in five, so six people are not enough to call it real.

With 534 people there are far too many combinations to check, so the engine uses thousands of random shuffles instead. On the six people, 10,000 random shuffles give 0.2078, close to the exact 0.20 (`node examples/p-value.js`).

## Try it

You need [Node.js][node-js].

```bash
git clone https://github.com/ujjwalv01/stdlib-permutation-test.git
cd stdlib-permutation-test
npm install
node examples/union-wages.js
```

Output:

```text
Union minus non-union:  $2.16 per hour
Largest shuffled gap:   $2.54 per hour
p-value:                0.0004 (10000 shuffles)
```

Only 3 of the 10,000 shuffles gave a gap as big as the real one. The engine adds one to both counts, so the p-value is (3 + 1) / (10,000 + 1) and can never be exactly zero. Luck alone rarely produces a gap this big.

To see the group sizes and averages, run `node examples/load-data.js`.

## Roadmap

- [x] Load the data and measure the real difference
- [x] Shuffle the labels in a loop and compute a p-value
- [ ] Compute all shuffles at once with a single matrix multiplication (`dgemm`)
- [ ] Compare several measurements at once, corrected for testing many things
- [ ] Check the results against a t-test and against pure noise
- [ ] Interactive page that shows the shuffles as they happen

## Good to know

- **About the data:** the workers come from the [1985 Current Population Survey][cps], available in stdlib as `@stdlib/datasets-berndt-cps-wages-1985`. In the published package, the `union` values are the opposite of the original source, so this project treats `0` as a union member.
- **What a permutation test cannot say:** it can show that a difference is unlikely to be luck, but not what caused it. Union members in this survey were also older and more experienced on average.

## License

[Apache License 2.0](./LICENSE)

[stdlib]: https://github.com/stdlib-js/stdlib
[node-js]: https://nodejs.org
[cps]: http://lib.stat.cmu.edu/datasets/CPS_85_Wages
