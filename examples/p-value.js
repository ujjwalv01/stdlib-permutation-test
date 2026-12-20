'use strict';

var meanDifference = require( './../lib/mean_difference.js' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var pValue = require( './../lib/p_value.js' );

var observed;
var labels;
var dist;
var x;
var p;

x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
labels = [ 1, 1, 1, 0, 0, 0 ];

observed = meanDifference( x, labels );
dist = permutationDistribution( x, labels, 10000, 12345 );
p = pValue( observed, dist );

console.log( 'Observed difference: %s', observed.toFixed( 2 ) );
console.log( 'Shuffles:            %d', dist.length );
console.log( 'p-value:             %s', p.toFixed( 4 ) );
