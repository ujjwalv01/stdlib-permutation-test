'use strict';

// MAIN //

/**
* Computes the difference between the arithmetic means of two groups.
*
* @param {NumericArray} x - input array
* @param {Collection} labels - group labels (`1` for the first group; `0` for the second group)
* @throws {RangeError} input arrays must have the same length
* @returns {number} difference in means
*
* @example
* var x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
* var labels = [ 1, 1, 1, 0, 0, 0 ];
*
* var d = meanDifference( x, labels );
* // returns 3.0
*/
function meanDifference( x, labels ) {
	var sum1;
	var sum0;
	var n1;
	var n0;
	var i;

	if ( x.length !== labels.length ) {
		throw new RangeError( 'invalid arguments. Input arrays must have the same length.' );
	}
	sum1 = 0.0;
	sum0 = 0.0;
	n1 = 0;
	n0 = 0;
	for ( i = 0; i < x.length; i++ ) {
		if ( labels[ i ] === 1 ) {
			sum1 += x[ i ];
			n1 += 1;
		} else {
			sum0 += x[ i ];
			n0 += 1;
		}
	}
	return ( sum1/n1 ) - ( sum0/n0 );
}


// EXPORTS //

module.exports = meanDifference;
