'use strict';

var abs = require( '@stdlib/math-base-special-abs' );
var meanDifference = require( './../lib/mean_difference.js' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var pValue = require( './../lib/p_value.js' );

var observed;
var labels;
var split;
var count;
var total;
var dist;
var x;
var p;
var i;
var j;
var k;

x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
labels = [ 1, 1, 1, 0, 0, 0 ];

observed = meanDifference( x, labels );
dist = permutationDistribution( x, labels, 10000, 12345 );
p = pValue( observed, dist );

// Check all 20 ways to choose three of the six people as the first group:
count = 0;
total = 0;
for ( i = 0; i < x.length; i++ ) {
	for ( j = i+1; j < x.length; j++ ) {
		for ( k = j+1; k < x.length; k++ ) {
			split = [ 0, 0, 0, 0, 0, 0 ];
			split[ i ] = 1;
			split[ j ] = 1;
			split[ k ] = 1;
			if ( abs( meanDifference( x, split ) ) >= abs( observed ) ) {
				count += 1;
			}
			total += 1;
		}
	}
}

console.log( 'Observed difference: %s', observed.toFixed( 2 ) );
console.log( 'Exact p-value:       %s (%d of %d splits)', ( count/total ).toFixed( 4 ), count, total );
console.log( 'Estimated p-value:   %s (%d shuffles)', p.toFixed( 4 ), dist.length );
