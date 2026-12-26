'use strict';

var Float64Array = require( '@stdlib/array-float64' );
var dataset = require( '@stdlib/datasets-berndt-cps-wages-1985' );
var dmaxabs = require( '@stdlib/stats-strided-dmaxabs' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var matrixDistribution = require( './../lib/matrix_distribution.js' );

var labels;
var delta;
var data;
var loop;
var mat;
var x;
var B;
var i;

// Six people, five shuffles:
x = new Float64Array( [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ] );
labels = [ 1, 1, 1, 0, 0, 0 ];
B = 5;

loop = permutationDistribution( x, labels, B, 12345 );
mat = matrixDistribution( x, labels, B, 12345 );
for ( i = 0; i < B; i++ ) {
	console.log( 'Shuffle %d:   loop: %s   matrix: %s', i+1, loop[ i ].toFixed( 2 ).padStart( 5 ), mat[ i ].toFixed( 2 ).padStart( 5 ) );
}

// The 534 workers, 1,000 shuffles:
data = dataset();
x = new Float64Array( data.length );
labels = [];
for ( i = 0; i < data.length; i++ ) {
	x[ i ] = data[ i ].wage;

	// In the published dataset, `0` indicates a union member:
	labels.push( ( data[ i ].union === 0 ) ? 1 : 0 );
}
B = 1000;

loop = permutationDistribution( x, labels, B, 12345 );
mat = matrixDistribution( x, labels, B, 12345 );

delta = new Float64Array( B );
for ( i = 0; i < B; i++ ) {
	delta[ i ] = mat[ i ] - loop[ i ];
}
console.log( '' );
console.log( 'Wage data, %d shuffles of %d workers in one multiplication', B, x.length );
console.log( 'Largest shuffled gap (loop):    $%s per hour', dmaxabs( B, loop, 1 ).toFixed( 4 ) );
console.log( 'Largest shuffled gap (matrix):  $%s per hour', dmaxabs( B, mat, 1 ).toFixed( 4 ) );
console.log( 'Largest disagreement:           %s', dmaxabs( B, delta, 1 ).toExponential( 1 ) );
