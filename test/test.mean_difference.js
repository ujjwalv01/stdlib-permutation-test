'use strict';

// MODULES //

var tape = require( 'tape' );
var meanDifference = require( './../lib/mean_difference.js' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof meanDifference, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function throws an error if provided arrays having different lengths', function test( t ) {
	t.throws( badValue, RangeError, 'throws an error' );
	t.end();

	function badValue() {
		meanDifference( [ 1.0, 2.0, 3.0 ], [ 1, 0 ] );
	}
});

tape( 'the function computes the difference between the arithmetic means of two groups', function test( t ) {
	var labels;
	var x;

	x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];

	labels = [ 1, 1, 1, 0, 0, 0 ];
	t.strictEqual( meanDifference( x, labels ), 3.0, 'returns expected value' );

	labels = [ 0, 0, 0, 1, 1, 1 ];
	t.strictEqual( meanDifference( x, labels ), -3.0, 'returns expected value' );

	labels = [ 1, 0, 1, 0, 1, 0 ];
	t.strictEqual( meanDifference( x, labels ), 1.0, 'returns expected value' );

	t.end();
});

tape( 'the function supports groups having different sizes', function test( t ) {
	var labels;
	var x;

	x = [ 10.0, 2.0, 4.0, 6.0 ];
	labels = [ 1, 0, 0, 0 ];

	t.strictEqual( meanDifference( x, labels ), 6.0, 'returns expected value' );
	t.end();
});

tape( 'if a group is empty, the function returns `NaN`', function test( t ) {
	var v;

	v = meanDifference( [ 1.0, 2.0, 3.0 ], [ 1, 1, 1 ] );
	t.strictEqual( v !== v, true, 'returns expected value' );

	v = meanDifference( [ 1.0, 2.0, 3.0 ], [ 0, 0, 0 ] );
	t.strictEqual( v !== v, true, 'returns expected value' );

	t.end();
});
