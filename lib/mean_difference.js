'use strict';

// MAIN //

/**
* Computes the difference between the averages of two groups.
*
* ## Notes
*
* -   Each value belongs to one of two groups. A label of `1` puts a value in the first group, and a label of `0` puts it in the second group.
* -   The result is the average of the first group minus the average of the second group.
* -   If either group is empty, the function returns `NaN`.
*
* @param {Array<number>} x - values (e.g., hourly wages)
* @param {Array<number>} labels - group labels (`1` for the first group, `0` for the second group)
* @throws {RangeError} both arguments must have the same length
* @returns {number} difference between the two averages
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
		throw new RangeError( 'invalid arguments. Both arguments must have the same length.' );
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
	return ( sum1 / n1 ) - ( sum0 / n0 );
}


// EXPORTS //

module.exports = meanDifference;
