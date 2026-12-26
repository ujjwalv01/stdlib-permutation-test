'use strict';

// MODULES //

var isPositiveInteger = require( '@stdlib/assert-is-positive-integer' ).isPrimitive;
var Float64Array = require( '@stdlib/array-float64' );
var dgemm = require( '@stdlib/blas-base-dgemm' );
var format = require( '@stdlib/string-format' );
var weightsMatrix = require( './weights_matrix.js' );


// MAIN //

/**
* Computes the difference in means for random permutations of group labels using a single matrix multiplication.
*
* @param {Float64Array} x - row-major matrix of values with one row per label and one column per measurement
* @param {Collection} labels - group labels (`1` for the first group; `0` for the second group)
* @param {PositiveInteger} B - number of permutations
* @param {PositiveInteger} seed - integer-valued seed
* @throws {TypeError} third argument must be a positive integer
* @throws {RangeError} number of values must be a multiple of the number of labels
* @returns {Float64Array} row-major matrix with one row per permutation and one column per measurement
*
* @example
* var Float64Array = require( '@stdlib/array-float64' );
*
* var x = new Float64Array( [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ] );
* var labels = [ 1, 1, 1, 0, 0, 0 ];
*
* var out = matrixDistribution( x, labels, 5, 12345 );
* // e.g., returns <Float64Array>[ -3.0, ~-1.67, -3.0, -3.0, ~-1.67 ]
*/
function matrixDistribution( x, labels, B, seed ) {
	var out;
	var K;
	var N;
	var W;

	if ( !isPositiveInteger( B ) ) {
		throw new TypeError( format( 'invalid argument. Third argument must be a positive integer. Value: `%s`.', B ) );
	}
	N = labels.length;
	K = x.length / N;
	if ( !isPositiveInteger( K ) ) {
		throw new RangeError( 'invalid arguments. Number of values must be a multiple of the number of labels.' );
	}
	W = weightsMatrix( labels, B, seed );
	out = new Float64Array( B*K );

	// out = W * x, where `W` is B-by-N, `x` is N-by-K, and `out` is B-by-K:
	dgemm( 'row-major', 'no-transpose', 'no-transpose', B, K, N, 1.0, W, N, x, K, 0.0, out, K );
	return out;
}


// EXPORTS //

module.exports = matrixDistribution;
