'use strict';

var dataset = require( '@stdlib/datasets-berndt-cps-wages-1985' );

var nonmembers;
var members;
var data;
var i;


// FUNCTIONS //

/**
* Computes the arithmetic mean.
*
* @private
* @param {NumericArray} x - input array
* @returns {number} arithmetic mean
*/
function mean( x ) {
	var sum;
	var i;

	sum = 0.0;
	for ( i = 0; i < x.length; i++ ) {
		sum += x[ i ];
	}
	return sum / x.length;
}


// MAIN //

data = dataset();

members = [];
nonmembers = [];
for ( i = 0; i < data.length; i++ ) {
	// NOTE: in the published dataset, `union` values are inverted (i.e., `0` indicates a union member)
	if ( data[ i ].union === 0 ) {
		members.push( data[ i ].wage );
	} else {
		nonmembers.push( data[ i ].wage );
	}
}

console.log( 'Union:     %d people, average wage $%s', members.length, mean( members ).toFixed( 2 ) );
console.log( 'Non-union: %d people, average wage $%s', nonmembers.length, mean( nonmembers ).toFixed( 2 ) );
console.log( 'Difference: $%s', ( mean( members ) - mean( nonmembers ) ).toFixed( 2 ) );
