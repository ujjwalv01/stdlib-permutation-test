'use strict';

// MODULES //

var isPositiveInteger = require( '@stdlib/assert-is-positive-integer' ).isPrimitive;
var Float64Array = require( '@stdlib/array-float64' );
var copy = require( '@stdlib/array-base-copy' );
var format = require( '@stdlib/string-format' );
var meanDifference = require( './mean_difference.js' );
var labelShuffler = require( './label_shuffler.js' );


// MAIN //

/**
* Computes the difference in means for random permutations of group labels.
*
* @param {NumericArray} x - input array
* @param {Collection} labels - group labels (`1` for the first group; `0` for the second group)
* @param {PositiveInteger} B - number of permutations
* @param {PositiveInteger} seed - integer-valued seed
* @throws {TypeError} third argument must be a positive integer
* @throws {RangeError} input arrays must have the same length
* @returns {Float64Array} differences in means
*
* @example
* var x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
* var labels = [ 1, 1, 1, 0, 0, 0 ];
*
* var out = permutationDistribution( x, labels, 5, 12345 );
* // e.g., returns <Float64Array>[ -3.0, ~-1.67, -3.0, -3.0, ~-1.67 ]
*/
function permutationDistribution( x, labels, B, seed ) {
	var shuffler;
	var work;
	var out;
	var i;

	if ( !isPositiveInteger( B ) ) {
		throw new TypeError( format( 'invalid argument. Third argument must be a positive integer. Value: `%s`.', B ) );
	}
	shuffler = labelShuffler( seed );
	work = copy( labels );
	out = new Float64Array( B );
	for ( i = 0; i < B; i++ ) {
		out[ i ] = meanDifference( x, shuffler( work ) );
	}
	return out;
}


// EXPORTS //

module.exports = permutationDistribution;
