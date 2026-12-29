# Is this difference real, or just luck?

A permutation test engine built with [stdlib][stdlib].

> **Status:** work in progress. The loop version and the matrix version (`dgemm`) of the engine work, with tests and examples. Several measurements at once, the checks and the interactive page come next (see [Roadmap](#roadmap)).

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

The real difference is 3. There are only 20 ways to choose which three people are "union", so we can check them all. In 4 of the 20, the difference is 3 or more in either direction, so the p-value is 4 / 20 = **0.20**.

With 534 people there are far too many combinations to check, so the engine uses thousands of random shuffles instead. On the six people, 10,000 random shuffles give 0.2078, close to the exact 0.20 (`node examples/p-value.js`).

## Try it

You need [Node.js][node-js]. The project is tested with Node.js 24.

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

Only 3 of the 10,000 shuffles gave a gap as big as the real one. The engine adds one to both counts, so the p-value is (3 + 1) / (10,000 + 1) and can never be exactly zero.

## How the engine works

The engine is a few small functions in `lib/`. The first four follow the steps of [the idea](#the-idea):

| Step | Function | File | What it does |
| ---- | -------- | ---- | ------------ |
| 1. Measure | `meanDifference( x, labels )` | `lib/mean_difference.js` | Returns the average of group `1` minus the average of group `0`. |
| 2. Shuffle | `labelShuffler( seed )` | `lib/label_shuffler.js` | Returns a function that shuffles the labels in place, using `@stdlib/random-shuffle` with a fixed seed. Both groups keep their size. |
| 3. Repeat | `permutationDistribution( x, labels, B, seed )` | `lib/permutation_distribution.js` | Shuffles one copy of the labels `B` times and measures the difference after each shuffle. |
| 4. Compare | `pValue( observed, dist )` | `lib/p_value.js` | Counts the shuffled differences that are at least as big as the real one, in either direction, and applies the +1 rule. |

This is the **loop version**: it measures one shuffle at a time.

### The matrix version

The matrix version measures many shuffles in one step:

1. **Weights**: `weightsMatrix( labels, B, seed )` in `lib/weights_matrix.js`. Each shuffle becomes a row of weights: 1/n1 for each person in the first group and −1/n0 for each person in the second, where n1 and n0 are the group sizes. Multiplying a row by the values and adding up gives that shuffle's difference in averages.
2. **One multiplication**: `matrixDistribution( x, labels, B, seed )` in `lib/matrix_distribution.js`. Multiplying the whole matrix of weights by the values gives the difference for every shuffle at once. This is a single call to stdlib's `dgemm`.
3. **Batches**: `batchedDistribution( x, labels, B, seed, batchSize )` in `lib/batched_distribution.js`. For 10,000 shuffles of the 534 workers, one multiplication needs 42.7 MB of weights. In batches of 1,000 the same 4.3 MB matrix is filled again for each batch (`weightsFiller` in `lib/weights_filler.js`). The shuffles continue from one batch to the next, so the results are identical.

For the six people, the first shuffle puts persons 1, 4 and 5 in the first group:

```text
values:    10     12     14      8      9     10
weights:   1/3   -1/3   -1/3    1/3    1/3   -1/3

(10 - 12 - 14 + 8 + 9 - 10) / 3 = -3
```

Both versions use the same shuffles for the same seed, so their results can be compared directly. For 1,000 shuffles of the 534 workers, they agree to within 6.4e-15 (`node examples/matrix-distribution.js`).

The values are a matrix too, with one row per person and one column per measurement. With several measurements as columns (wage, education, experience, age), the same multiplication gives every shuffle's difference for every measurement. Using several measurements on the wage data is the next step.

## Examples

Run any example with `node examples/<name>.js`.

| Example | What it shows |
| ------- | ------------- |
| `load-data.js` | The group sizes and average wages in the survey |
| `shuffle-labels.js` | Five shuffles of the six-person labels, and the difference after each one |
| `permutation-distribution.js` | How often each difference appears in 10,000 shuffles of the six people, as a text histogram |
| `p-value.js` | The exact p-value from all 20 splits, next to the estimate from 10,000 shuffles |
| `union-wages.js` | The full test on the 534 workers |
| `weights-matrix.js` | The weights for five shuffles, and that each row gives the same difference as the loop version |
| `matrix-distribution.js` | The loop version next to the matrix version, for the six people and for 1,000 shuffles of the 534 workers |
| `batched-distribution.js` | 10,000 shuffles of the 534 workers in batches of 1,000, next to one multiplication and the loop version |

## Tests

```bash
npm test
```

There are 61 tests in eight files, written with [tape][tape] (4,298 checks). Among other things, they check that:

- shuffles keep the group sizes, and the same seed gives the same shuffles;
- the estimate from 10,000 shuffles is within 0.01 of the exact p-value for the six people;
- the p-value is never zero, and shuffled gaps that differ from the real one only by rounding error are still counted;
- the matrix version gives the same differences as the loop version, and the batched version gives exactly the same differences as one multiplication.

## The web page

`docs/index.html` explains the idea as a short article with live demos. The demos run stdlib in the browser.

- **The classroom:** split a made-up class of 30 students at random, or pick the 15 tallest, and compare the gap between the two average heights.
- **The wage question:** the average wage of each group in the survey.
- **Try it** (coming next): shuffle the union labels and watch a histogram of the gaps fill up.

The built page is in `docs/`, so you can open `docs/index.html` in a browser directly. After changing anything in `page/`, rebuild it with `npm run build`, which uses [esbuild][esbuild] to bundle the page code and its stdlib packages into `docs/bundle.js`. The page is not online yet.

## stdlib packages used

The project uses 12 stdlib packages. Each one is a small standalone package, so the web page only loads what it needs.

| Package | Used for | Where |
| ------- | -------- | ----- |
| [`@stdlib/datasets-berndt-cps-wages-1985`][@stdlib/datasets-berndt-cps-wages-1985] | The survey data: the wage and union membership of 534 workers | examples, page |
| [`@stdlib/random-shuffle`][@stdlib/random-shuffle] | Shuffling the labels, with a seed so that every run gives the same shuffles | `lib/label_shuffler.js` |
| [`@stdlib/array-base-copy`][@stdlib/array-base-copy] | Making one working copy of the labels, so the caller's array is never changed | `lib/permutation_distribution.js`, `lib/weights_filler.js` |
| [`@stdlib/blas-base-dgemm`][@stdlib/blas-base-dgemm] | Multiplying the matrix of weights by the values, which gives the difference for every shuffle in one call | `lib/matrix_distribution.js`, `lib/batched_distribution.js` |
| [`@stdlib/stats-strided-dmaxabs`][@stdlib/stats-strided-dmaxabs] | Finding the largest shuffled gap, and the largest disagreement between the loop and matrix versions | examples |
| [`@stdlib/array-float64`][@stdlib/array-float64] | Storing the values, the shuffled differences and the matrix of weights | `lib`, examples, tests |
| [`@stdlib/math-base-special-abs`][@stdlib/math-base-special-abs] | Comparing the size of gaps in either direction | `lib/p_value.js`, examples, page, tests |
| [`@stdlib/constants-float64-eps`][@stdlib/constants-float64-eps] | Allowing for rounding error, so that a shuffled gap equal to the real one is still counted | `lib/p_value.js` |
| [`@stdlib/assert-is-positive-integer`][@stdlib/assert-is-positive-integer] | Checking that the number of shuffles is a whole number above zero | `lib` |
| [`@stdlib/string-format`][@stdlib/string-format] | Writing error messages | `lib` |
| [`@stdlib/random-base-normal`][@stdlib/random-base-normal] | Making up the heights of the 30 students in the classroom demo (average 165 cm) | `page/class_demo.js` |
| [`@stdlib/math-base-special-round`][@stdlib/math-base-special-round] | Rounding those heights to whole centimeters | `page/class_demo.js` |

Planned for the next steps: `@stdlib/stats-ttest2` and `@stdlib/stats-padjust` for the checks.

## Found in stdlib along the way

| What | What happened |
| ---- | ------------- |
| In `@stdlib/datasets-berndt-cps-wages-1985`, the `0` and `1` values of the `union` and `married` columns were the opposite of the [original source][cps]. The docs also said the wages were log-transformed, but they are plain dollars per hour. | Reported, confirmed by a maintainer, and fixed in stdlib [#17667][pr-17667]. The npm package still has the old data, so this project treats `union === 0` as a union member until a new release. |
| `@stdlib/random-shuffle` makes its default copy (`copy: 'shallow'`) with the general-purpose `utils/copy`. Here, that was about 5 times slower than shuffling in place. | The engine shuffles one working copy in place (`copy: 'none'`). 10,000 shuffles of the 534 workers went from about 1.6 seconds to about 0.15 seconds. |

## Roadmap

- [x] Load the data and measure the real difference
- [x] Shuffle the labels in a loop and compute a p-value
- [x] Compute all shuffles at once with a single matrix multiplication (`dgemm`)
- [x] Run 10,000 shuffles in batches, so the matrix of weights stays small
- [ ] Compare several measurements at once, corrected for testing many things
- [ ] Check the results against a t-test and against pure noise
- [ ] Interactive page that shows the shuffles as they happen

## Good to know

- **What a permutation test cannot say:** it can show that a difference is unlikely to be luck, but not what caused it. Union members in this survey were also older and more experienced on average.
- **Two-sided, and an estimate:** gaps in either direction count, and with 10,000 shuffles the p-value is usually within about 0.01 of the exact value.
- **When shuffling is fair:** the test assumes that, if the labels meant nothing, any person could have had any label. Data in pairs (such as before and after) or in time order need a different kind of shuffle.

## License

[Apache License 2.0](./LICENSE)

[stdlib]: https://github.com/stdlib-js/stdlib
[node-js]: https://nodejs.org
[cps]: http://lib.stat.cmu.edu/datasets/CPS_85_Wages
[tape]: https://github.com/tape-testing/tape
[esbuild]: https://esbuild.github.io
[pr-17667]: https://github.com/stdlib-js/stdlib/pull/17667

[@stdlib/datasets-berndt-cps-wages-1985]: https://www.npmjs.com/package/@stdlib/datasets-berndt-cps-wages-1985
[@stdlib/random-shuffle]: https://www.npmjs.com/package/@stdlib/random-shuffle
[@stdlib/array-base-copy]: https://www.npmjs.com/package/@stdlib/array-base-copy
[@stdlib/blas-base-dgemm]: https://www.npmjs.com/package/@stdlib/blas-base-dgemm
[@stdlib/stats-strided-dmaxabs]: https://www.npmjs.com/package/@stdlib/stats-strided-dmaxabs
[@stdlib/array-float64]: https://www.npmjs.com/package/@stdlib/array-float64
[@stdlib/math-base-special-abs]: https://www.npmjs.com/package/@stdlib/math-base-special-abs
[@stdlib/constants-float64-eps]: https://www.npmjs.com/package/@stdlib/constants-float64-eps
[@stdlib/assert-is-positive-integer]: https://www.npmjs.com/package/@stdlib/assert-is-positive-integer
[@stdlib/string-format]: https://www.npmjs.com/package/@stdlib/string-format
[@stdlib/random-base-normal]: https://www.npmjs.com/package/@stdlib/random-base-normal
[@stdlib/math-base-special-round]: https://www.npmjs.com/package/@stdlib/math-base-special-round
