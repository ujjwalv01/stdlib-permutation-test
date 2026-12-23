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

The words used on this page are explained in [Terms](#terms).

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

## stdlib packages used

The project uses 11 stdlib packages. Each one is a small standalone package, so the web page only loads what it needs.

| Package | Used for | Where |
| ------- | -------- | ----- |
| [`@stdlib/datasets-berndt-cps-wages-1985`][@stdlib/datasets-berndt-cps-wages-1985] | The survey data: the wage and union membership of 534 workers | examples, page |
| [`@stdlib/random-shuffle`][@stdlib/random-shuffle] | Shuffling the labels, with a seed so that every run gives the same shuffles | `lib/label_shuffler.js` |
| [`@stdlib/array-base-copy`][@stdlib/array-base-copy] | Making one working copy of the labels, so the caller's array is never changed | `lib/permutation_distribution.js`, `lib/weights_matrix.js` |
| [`@stdlib/array-float64`][@stdlib/array-float64] | Storing the shuffled differences and the matrix of weights | `lib`, tests |
| [`@stdlib/math-base-special-abs`][@stdlib/math-base-special-abs] | Comparing the size of gaps in either direction | `lib/p_value.js`, examples, page, tests |
| [`@stdlib/constants-float64-eps`][@stdlib/constants-float64-eps] | Allowing for rounding error, so that a shuffled gap equal to the real one is still counted | `lib/p_value.js` |
| [`@stdlib/assert-is-positive-integer`][@stdlib/assert-is-positive-integer] | Checking that the number of shuffles is a whole number above zero | `lib` |
| [`@stdlib/string-format`][@stdlib/string-format] | Writing error messages | `lib` |
| [`@stdlib/stats-strided-dmaxabs`][@stdlib/stats-strided-dmaxabs] | Finding the largest shuffled gap | `examples/union-wages.js` |
| [`@stdlib/random-base-normal`][@stdlib/random-base-normal] | Making up the heights of the 30 students in the classroom demo (average 165 cm) | `page/class_demo.js` |
| [`@stdlib/math-base-special-round`][@stdlib/math-base-special-round] | Rounding those heights to whole centimeters | `page/class_demo.js` |

Planned for the next steps: `@stdlib/blas-base-dgemm` for the matrix version, and `@stdlib/stats-ttest2` and `@stdlib/stats-padjust` for the checks.

## Good to know

- **About the data:** the workers come from the [1985 Current Population Survey][cps], available in stdlib as `@stdlib/datasets-berndt-cps-wages-1985`. In the published package, the `union` values are the opposite of the original source, so this project treats `0` as a union member.
- **What a permutation test cannot say:** it can show that a difference is unlikely to be luck, but not what caused it. Union members in this survey were also older and more experienced on average.

## Terms

| Term | Meaning |
| ---- | ------- |
| Label | The group a person belongs to. Here `1` means union member and `0` means non-member. |
| Difference in averages | The average of the first group minus the average of the second. In the survey: $10.80 − $8.64 = $2.16 per hour. |
| Shuffle | A random reordering of the labels. Everyone keeps their own wage but may get another person's label, and both groups keep their size. Another word for it is **permutation**. |
| Permutation test | A test that compares the real difference with the differences from many shuffles. This project builds one. |
| p-value | The share of shuffles that give a difference at least as big as the real one, in either direction. A small p-value means that luck alone rarely gives such a gap. It does not say how big or how important the gap is. |
| Exact p-value | The p-value from checking every possible way to split the people into the two groups. Only possible for small groups: six people have 20 splits. |
| Estimated p-value | The p-value from a random sample of shuffles, such as 10,000. More shuffles bring it closer to the exact value. |
| +1 rule | The engine adds one to the count and to the number of shuffles: p = (count + 1) / (shuffles + 1). The real labels are one of the possible orders, so they are counted too. As a result, the p-value is never exactly zero. |
| Seed | A number that fixes which shuffles are drawn, so a run gives the same result every time. The examples use `12345`. |
| Weights | A way to write a difference in averages as one sum: each member of the first group gets 1/n1 and each member of the second group gets −1/n0, where n1 and n0 are the group sizes. In the survey: 1/96 and −1/438. |
| Matrix of weights | One row of weights per shuffle. Multiplying it by the wages gives the difference for every shuffle at once. |
| `dgemm` | The stdlib function (`@stdlib/blas-base-dgemm`) that multiplies two matrices of numbers. It comes from BLAS, a standard set of routines for linear algebra. |
| Testing many things | Checking several measurements at once, such as wage, education, experience and age. The more things you check, the more likely one shows a big gap by luck, so the p-values need a correction. Also called **multiple comparisons**. |
| t-test | A standard formula for testing a difference in averages, in stdlib as `@stdlib/stats-ttest2`. This project uses it as a check. |
| Pure noise test | Running the engine on made-up data where the two groups are the same by design. If a p-value below 0.05 counts as an alarm, only about 5% of runs should raise one. Many more would mean a bug. |

## License

[Apache License 2.0](./LICENSE)

[stdlib]: https://github.com/stdlib-js/stdlib
[node-js]: https://nodejs.org
[cps]: http://lib.stat.cmu.edu/datasets/CPS_85_Wages

[@stdlib/datasets-berndt-cps-wages-1985]: https://www.npmjs.com/package/@stdlib/datasets-berndt-cps-wages-1985
[@stdlib/random-shuffle]: https://www.npmjs.com/package/@stdlib/random-shuffle
[@stdlib/array-base-copy]: https://www.npmjs.com/package/@stdlib/array-base-copy
[@stdlib/array-float64]: https://www.npmjs.com/package/@stdlib/array-float64
[@stdlib/math-base-special-abs]: https://www.npmjs.com/package/@stdlib/math-base-special-abs
[@stdlib/constants-float64-eps]: https://www.npmjs.com/package/@stdlib/constants-float64-eps
[@stdlib/assert-is-positive-integer]: https://www.npmjs.com/package/@stdlib/assert-is-positive-integer
[@stdlib/string-format]: https://www.npmjs.com/package/@stdlib/string-format
[@stdlib/stats-strided-dmaxabs]: https://www.npmjs.com/package/@stdlib/stats-strided-dmaxabs
[@stdlib/random-base-normal]: https://www.npmjs.com/package/@stdlib/random-base-normal
[@stdlib/math-base-special-round]: https://www.npmjs.com/package/@stdlib/math-base-special-round
