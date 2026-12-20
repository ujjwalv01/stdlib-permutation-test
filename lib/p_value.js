'use strict';

// MODULES //

var EPS = require( '@stdlib/constants-float64-eps' );
var abs = require( '@stdlib/math-base-special-abs' );


// MAIN //

/**
* Computes a two-sided p-value from a permutation distribution.
*
* @param {number} observed - observed difference in means
* @param {NumericArray} dist - differences in means for random permutations of group labels
* @returns {number} p-value
*
* @example
* var dist = [ -3.0, 1.0, 3.0, 0.0, 2.0 ];
*
* var p = pValue( 3.0, dist );
* // returns 0.5
*/
function pValue( observed, dist ) {
	var count;
	var tol;
	var B;
	var i;

	B = dist.length;

	// Allow for rounding error so that ties with the observed value are counted:
	tol = 100.0 * EPS * abs( observed );

	count = 0;
	for ( i = 0; i < B; i++ ) {
		if ( abs( dist[ i ] ) >= abs( observed ) - tol ) {
			count += 1;
		}
	}
	return ( count+1 ) / ( B+1 );
}


// EXPORTS //

module.exports = pValue;
