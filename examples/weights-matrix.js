'use strict';

var permutationDistribution = require( './../lib/permutation_distribution.js' );
var weightsMatrix = require( './../lib/weights_matrix.js' );

var labels;
var dist;
var row;
var sum;
var B;
var N;
var w;
var x;
var i;
var j;

x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
labels = [ 1, 1, 1, 0, 0, 0 ];
B = 5;
N = x.length;

w = weightsMatrix( labels, B, 12345 );
dist = permutationDistribution( x, labels, B, 12345 );

row = [];
for ( j = 0; j < N; j++ ) {
	row.push( x[ j ].toFixed( 2 ).padStart( 6 ) );
}
console.log( 'Wages:     %s', row.join( '' ) );

for ( i = 0; i < B; i++ ) {
	row = [];
	sum = 0.0;
	for ( j = 0; j < N; j++ ) {
		row.push( w[ (i*N)+j ].toFixed( 2 ).padStart( 6 ) );
		sum += w[ (i*N)+j ] * x[ j ];
	}
	console.log( 'Shuffle %d: %s   row times wages: %s   loop: %s', i+1, row.join( '' ), sum.toFixed( 2 ).padStart( 5 ), dist[ i ].toFixed( 2 ).padStart( 5 ) );
}
