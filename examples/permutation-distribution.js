'use strict';

var permutationDistribution = require( './../lib/permutation_distribution.js' );

var counts;
var labels;
var keys;
var out;
var bar;
var B;
var k;
var x;
var i;

x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
labels = [ 1, 1, 1, 0, 0, 0 ];
B = 10000;

out = permutationDistribution( x, labels, B, 12345 );

// Count how often each difference appears:
counts = {};
for ( i = 0; i < out.length; i++ ) {
	k = out[ i ].toFixed( 2 );
	counts[ k ] = ( counts[ k ] || 0 ) + 1;
}
keys = Object.keys( counts ).sort( ascending );

console.log( 'Shuffles: %d', B );
console.log( '' );
console.log( 'difference   count' );
for ( i = 0; i < keys.length; i++ ) {
	k = keys[ i ];
	bar = new Array( Math.round( counts[ k ] / 50 ) + 1 ).join( '#' );
	console.log( '%s   %s   %s', k.padStart( 10 ), String( counts[ k ] ).padStart( 5 ), bar );
}

function ascending( a, b ) {
	return parseFloat( a ) - parseFloat( b );
}
