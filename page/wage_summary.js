'use strict';

// MODULES //

var dataset = require( '@stdlib/datasets-berndt-cps-wages-1985' );
var meanDifference = require( './../lib/mean_difference.js' );


// MAIN //

/**
* Renders the group sizes and average wages.
*
* @param {HTMLElement} root - container element
*/
function wageSummary( root ) {
	var labels;
	var data;
	var sum;
	var n;
	var x;
	var i;

	data = dataset();
	labels = [];
	x = [];
	sum = [ 0.0, 0.0 ];
	n = [ 0, 0 ];
	for ( i = 0; i < data.length; i++ ) {
		// NOTE: in the published package, `0` means union member
		labels.push( ( data[ i ].union === 0 ) ? 1 : 0 );
		x.push( data[ i ].wage );
		sum[ labels[ i ] ] += x[ i ];
		n[ labels[ i ] ] += 1;
	}
	root.querySelector( '.union .value' ).textContent = '$' + ( sum[ 1 ]/n[ 1 ] ).toFixed( 2 );
	root.querySelector( '.union .size' ).textContent = n[ 1 ] + ' workers';
	root.querySelector( '.nonunion .value' ).textContent = '$' + ( sum[ 0 ]/n[ 0 ] ).toFixed( 2 );
	root.querySelector( '.nonunion .size' ).textContent = n[ 0 ] + ' workers';
	root.querySelector( '.difference .value' ).textContent = '$' + meanDifference( x, labels ).toFixed( 2 );
}


// EXPORTS //

module.exports = wageSummary;
