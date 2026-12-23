'use strict';

var dataset = require( '@stdlib/datasets-berndt-cps-wages-1985' );
var dmaxabs = require( '@stdlib/stats-strided-dmaxabs' );
var meanDifference = require( './../lib/mean_difference.js' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var pValue = require( './../lib/p_value.js' );

var observed;
var labels;
var data;
var dist;
var x;
var p;
var i;

data = dataset();

x = [];
labels = [];
for ( i = 0; i < data.length; i++ ) {
	x.push( data[ i ].wage );

	// In the published dataset, `0` indicates a union member:
	labels.push( ( data[ i ].union === 0 ) ? 1 : 0 );
}

observed = meanDifference( x, labels );
dist = permutationDistribution( x, labels, 10000, 12345 );
p = pValue( observed, dist );

console.log( 'Union minus non-union:  $%s per hour', observed.toFixed( 2 ) );
console.log( 'Largest shuffled gap:   $%s per hour', dmaxabs( dist.length, dist, 1 ).toFixed( 2 ) );
console.log( 'p-value:                %s (%d shuffles)', p.toFixed( 4 ), dist.length );
