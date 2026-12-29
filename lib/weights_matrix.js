'use strict';

// MODULES //

var isPositiveInteger = require( '@stdlib/assert-is-positive-integer' ).isPrimitive;
var Float64Array = require( '@stdlib/array-float64' );
var format = require( '@stdlib/string-format' );
var weightsFiller = require( './weights_filler.js' );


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
	var fill;

	if ( !isPositiveInteger( B ) ) {
		throw new TypeError( format( 'invalid argument. Second argument must be a positive integer. Value: `%s`.', B ) );
	}
	fill = weightsFiller( labels, seed );
	return fill( B, new Float64Array( B*labels.length ) );
}


// EXPORTS //

module.exports = weightsMatrix;
