'use strict';

var dataset = require( '@stdlib/datasets-berndt-cps-wages-1985' );

var nonmembers;
var members;
var data;
var i;


// FUNCTIONS //

/**
* Computes the average of a list of numbers.
*
* @private
* @param {Array<number>} x - list of numbers
* @returns {number} average
*/
function average( x ) {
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

// Split the hourly wages (in dollars) by union membership...
members = [];
nonmembers = [];
for ( i = 0; i < data.length; i++ ) {
	// NOTE: the `union` values in the published stdlib dataset are the opposite of the original source, so here `0` means union member. See http://lib.stat.cmu.edu/datasets/CPS_85_Wages
	if ( data[ i ].union === 0 ) {
		members.push( data[ i ].wage );
	} else {
		nonmembers.push( data[ i ].wage );
	}
}

console.log( 'Union:     %d people, average wage $%s', members.length, average( members ).toFixed( 2 ) );
console.log( 'Non-union: %d people, average wage $%s', nonmembers.length, average( nonmembers ).toFixed( 2 ) );
console.log( 'Difference: $%s', ( average( members ) - average( nonmembers ) ).toFixed( 2 ) );
