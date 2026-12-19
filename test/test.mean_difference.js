'use strict';

// MODULES //

var test = require( 'node:test' );
var assert = require( 'node:assert' );
var meanDifference = require( './../lib/mean_difference.js' );


// TESTS //

test( 'the function returns the difference between the two averages', function onTest() {
	var labels;
	var x;

	// Six people: averages are 12 and 9
	x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
	labels = [ 1, 1, 1, 0, 0, 0 ];

	assert.strictEqual( meanDifference( x, labels ), 3.0 );
});

test( 'swapping the two groups flips the sign', function onTest() {
	var labels;
	var x;

	x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
	labels = [ 0, 0, 0, 1, 1, 1 ];

	assert.strictEqual( meanDifference( x, labels ), -3.0 );
});

test( 'the labels can be in any order', function onTest() {
	var labels;
	var x;

	// First group: 10, 14, 9 (average 11). Second group: 12, 8, 10 (average 10).
	x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
	labels = [ 1, 0, 1, 0, 1, 0 ];

	assert.strictEqual( meanDifference( x, labels ), 1.0 );
});

test( 'the two groups can have different sizes', function onTest() {
	var labels;
	var x;

	// First group: 10 (average 10). Second group: 2, 4, 6 (average 4).
	x = [ 10.0, 2.0, 4.0, 6.0 ];
	labels = [ 1, 0, 0, 0 ];

	assert.strictEqual( meanDifference( x, labels ), 6.0 );
});

test( 'the function returns NaN if a group is empty', function onTest() {
	var d = meanDifference( [ 1.0, 2.0, 3.0 ], [ 1, 1, 1 ] );

	assert.strictEqual( Number.isNaN( d ), true );
});

test( 'the function throws an error if the arguments have different lengths', function onTest() {
	assert.throws( function badValue() {
		meanDifference( [ 1.0, 2.0, 3.0 ], [ 1, 0 ] );
	}, RangeError );
});
