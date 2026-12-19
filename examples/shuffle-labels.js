'use strict';

var meanDifference = require( './../lib/mean_difference.js' );
var labelShuffler = require( './../lib/label_shuffler.js' );

var shuffler;
var labels;
var out;
var x;
var i;

// Six people: three in the first group (label `1`) and three in the second group (label `0`)...
x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
labels = [ 1, 1, 1, 0, 0, 0 ];

console.log( 'Values: %s', x.join( ', ' ) );
console.log( '' );
console.log( 'Real labels:  %s   difference: %s', labels.join( ' ' ), meanDifference( x, labels ).toFixed( 2 ) );
console.log( '' );

// Create a shuffler with a fixed seed so that every run prints the same result:
shuffler = labelShuffler( 12345 );

// Mix up the labels a few times and see what difference chance alone gives...
for ( i = 0; i < 5; i++ ) {
	out = shuffler( labels );
	console.log( 'Shuffle %d:    %s   difference: %s', i+1, out.join( ' ' ), meanDifference( x, out ).toFixed( 2 ) );
}
