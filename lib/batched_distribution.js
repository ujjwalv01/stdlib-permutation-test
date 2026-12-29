'use strict';

// MODULES //

var isPositiveInteger = require( '@stdlib/assert-is-positive-integer' ).isPrimitive;
var Float64Array = require( '@stdlib/array-float64' );
var dgemm = require( '@stdlib/blas-base-dgemm' ).ndarray;
var format = require( '@stdlib/string-format' );
var weightsFiller = require( './weights_filler.js' );


// MAIN //

/**
* Computes the difference in means for random permutations of group labels using one matrix multiplication per batch of permutations.
*
* @param {Float64Array} x - row-major matrix of values with one row per label and one column per measurement
* @param {Collection} labels - group labels (`1` for the first group; `0` for the second group)
* @param {PositiveInteger} B - number of permutations
* @param {PositiveInteger} seed - integer-valued seed
* @param {PositiveInteger} batchSize - maximum number of permutations per batch
* @throws {TypeError} third argument must be a positive integer
* @throws {TypeError} fifth argument must be a positive integer
* @throws {RangeError} number of values must be a multiple of the number of labels
* @returns {Float64Array} row-major matrix with one row per permutation and one column per measurement
*
* @example
* var Float64Array = require( '@stdlib/array-float64' );
*
* var x = new Float64Array( [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ] );
* var labels = [ 1, 1, 1, 0, 0, 0 ];
*
* var out = batchedDistribution( x, labels, 5, 12345, 2 );
* // e.g., returns <Float64Array>[ -3.0, ~-1.67, -3.0, -3.0, ~-1.67 ]
*/
function batchedDistribution( x, labels, B, seed, batchSize ) {
	var fill;
	var out;
	var K;
	var N;
	var W;
	var b;
	var i;

	if ( !isPositiveInteger( B ) ) {
		throw new TypeError( format( 'invalid argument. Third argument must be a positive integer. Value: `%s`.', B ) );
	}
	if ( !isPositiveInteger( batchSize ) ) {
		throw new TypeError( format( 'invalid argument. Fifth argument must be a positive integer. Value: `%s`.', batchSize ) );
	}
	N = labels.length;
	K = x.length / N;
	if ( !isPositiveInteger( K ) ) {
		throw new RangeError( 'invalid arguments. Number of values must be a multiple of the number of labels.' );
	}
	b = ( batchSize < B ) ? batchSize : B;
	fill = weightsFiller( labels, seed );
	W = new Float64Array( b*N );
	out = new Float64Array( B*K );
	for ( i = 0; i < B; i += b ) {
		if ( B-i < b ) {
			b = B - i;
		}
		fill( b, W );

		// Rows `i` to `i+b-1` of `out` = W * x, where `W` is b-by-N and `x` is N-by-K:
		dgemm( 'no-transpose', 'no-transpose', b, K, N, 1.0, W, N, 1, 0, x, K, 1, 0, 0.0, out, K, 1, i*K );
	}
	return out;
}


// EXPORTS //

module.exports = batchedDistribution;
