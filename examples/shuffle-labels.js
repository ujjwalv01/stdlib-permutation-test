'use strict';

var meanDifference = require( './../lib/mean_difference.js' );
var labelShuffler = require( './../lib/label_shuffler.js' );

var shuffler;
var labels;
var out;
var x;
var i;

x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
labels = [ 1, 1, 1, 0, 0, 0 ];

console.log( 'Values:     %s', x.join( ', ' ) );
console.log( 'Labels:     %s   difference: %s', labels.join( ' ' ), meanDifference( x, labels ).toFixed( 2 ) );

shuffler = labelShuffler( 12345 );
for ( i = 0; i < 5; i++ ) {
	out = shuffler( labels );
	console.log( 'Shuffle %d:  %s   difference: %s', i+1, out.join( ' ' ), meanDifference( x, out ).toFixed( 2 ) );
}
