'use strict';

// MODULES //

var copy = require( '@stdlib/array-base-copy' );
var labelShuffler = require( './label_shuffler.js' );


// MAIN //

/**
* Returns a function to fill a matrix with weights for random permutations of group labels.
*
* @param {Collection} labels - group labels (`1` for the first group; `0` for the second group)
* @param {PositiveInteger} seed - integer-valued seed
* @returns {Function} function to fill a matrix
*
* @example
* var Float64Array = require( '@stdlib/array-float64' );
*
* var fill = weightsFiller( [ 1, 1, 0, 0 ], 12345 );
*
* var out = new Float64Array( 8 );
* fill( 2, out );
* // e.g., out => <Float64Array>[ 0.5, -0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5 ]
*/
function weightsFiller( labels, seed ) {
	var shuffler;
	var work;
	var w1;
	var w0;
	var n1;
	var N;
	var k;

	N = labels.length;
	n1 = 0;
	for ( k = 0; k < N; k++ ) {
		if ( labels[ k ] === 1 ) {
			n1 += 1;
		}
	}
	w1 = 1.0 / n1;
	w0 = -1.0 / ( N-n1 );

	shuffler = labelShuffler( seed );
	work = copy( labels );

	return fill;

	/**
	* Fills a matrix with weights for the next random permutations of the group labels.
	*
	* @private
	* @param {PositiveInteger} B - number of permutations
	* @param {Float64Array} out - row-major output matrix with one row per permutation and one column per label
	* @returns {Float64Array} output matrix
	*/
	function fill( B, out ) {
		var i;
		var j;

		for ( i = 0; i < B; i++ ) {
			shuffler( work );
			for ( j = 0; j < N; j++ ) {
				out[ (i*N)+j ] = ( work[ j ] === 1 ) ? w1 : w0;
			}
		}
		return out;
	}
}


// EXPORTS //

module.exports = weightsFiller;
