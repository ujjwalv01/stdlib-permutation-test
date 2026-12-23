'use strict';

// MODULES //

var isPositiveInteger = require( '@stdlib/assert-is-positive-integer' ).isPrimitive;
var Float64Array = require( '@stdlib/array-float64' );
var copy = require( '@stdlib/array-base-copy' );
var format = require( '@stdlib/string-format' );
var labelShuffler = require( './label_shuffler.js' );


// MAIN //

/**
* Returns a matrix of weights for random permutations of group labels.
*
* @param {Collection} labels - group labels (`1` for the first group; `0` for the second group)
* @param {PositiveInteger} B - number of permutations
* @param {PositiveInteger} seed - integer-valued seed
* @throws {TypeError} second argument must be a positive integer
* @returns {Float64Array} row-major matrix with one row per permutation and one column per label
*
* @example
* var labels = [ 1, 1, 0, 0 ];
*
* var out = weightsMatrix( labels, 2, 12345 );
* // e.g., returns <Float64Array>[ 0.5, -0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5 ]
*/
function weightsMatrix( labels, B, seed ) {
	var shuffler;
	var work;
	var out;
	var w1;
	var w0;
	var n1;
	var N;
	var i;
	var j;

	if ( !isPositiveInteger( B ) ) {
		throw new TypeError( format( 'invalid argument. Second argument must be a positive integer. Value: `%s`.', B ) );
	}
	N = labels.length;
	n1 = 0;
	for ( j = 0; j < N; j++ ) {
		if ( labels[ j ] === 1 ) {
			n1 += 1;
		}
	}
	w1 = 1.0 / n1;
	w0 = -1.0 / ( N-n1 );

	shuffler = labelShuffler( seed );
	work = copy( labels );
	out = new Float64Array( B*N );
	for ( i = 0; i < B; i++ ) {
		shuffler( work );
		for ( j = 0; j < N; j++ ) {
			out[ (i*N)+j ] = ( work[ j ] === 1 ) ? w1 : w0;
		}
	}
	return out;
}


// EXPORTS //

module.exports = weightsMatrix;
