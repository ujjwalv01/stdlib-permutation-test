'use strict';

var Float64Array = require( '@stdlib/array-float64' );
var dataset = require( '@stdlib/datasets-berndt-cps-wages-1985' );
var dmaxabs = require( '@stdlib/stats-strided-dmaxabs' );
var meanDifference = require( './../lib/mean_difference.js' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var matrixDistribution = require( './../lib/matrix_distribution.js' );
var batchedDistribution = require( './../lib/batched_distribution.js' );
var pValue = require( './../lib/p_value.js' );

var BATCH_SIZE = 1000;
var B = 10000;

var observed;
var batched;
var labels;
var delta;
var data;
var loop;
var mat;
var N;
var x;
var i;

data = dataset();
N = data.length;
x = new Float64Array( N );
labels = [];
for ( i = 0; i < N; i++ ) {
	x[ i ] = data[ i ].wage;

	// In the published dataset, `0` indicates a union member:
	labels.push( ( data[ i ].union === 0 ) ? 1 : 0 );
}

observed = meanDifference( x, labels );
loop = permutationDistribution( x, labels, B, 12345 );
mat = matrixDistribution( x, labels, B, 12345 );
batched = batchedDistribution( x, labels, B, 12345, BATCH_SIZE );

console.log( 'Wage data, %d shuffles of %d workers', B, N );
console.log( '' );
console.log( 'Matrix of weights, one multiplication:  %d x %d numbers = %s MB', B, N, ( B*N*8/1.0e6 ).toFixed( 1 ) );
console.log( 'Matrix of weights, batches of %d:     %d x %d numbers = %s MB (used %d times)', BATCH_SIZE, BATCH_SIZE, N, ( BATCH_SIZE*N*8/1.0e6 ).toFixed( 1 ), B/BATCH_SIZE );

delta = new Float64Array( B );
for ( i = 0; i < B; i++ ) {
	delta[ i ] = batched[ i ] - mat[ i ];
}
console.log( '' );
console.log( 'Largest disagreement with one multiplication:  %d', dmaxabs( B, delta, 1 ) );

for ( i = 0; i < B; i++ ) {
	delta[ i ] = batched[ i ] - loop[ i ];
}
console.log( 'Largest disagreement with the loop version:    %s', dmaxabs( B, delta, 1 ).toExponential( 1 ) );

console.log( '' );
console.log( 'Union minus non-union:  $%s per hour', observed.toFixed( 2 ) );
console.log( 'Largest shuffled gap:   $%s per hour', dmaxabs( B, batched, 1 ).toFixed( 2 ) );
console.log( 'p-value:                %s (%d shuffles)', pValue( observed, batched ).toFixed( 4 ), B );
