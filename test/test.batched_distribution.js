'use strict';

// MODULES //

var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array-float64' );
var abs = require( '@stdlib/math-base-special-abs' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var matrixDistribution = require( './../lib/matrix_distribution.js' );
var batchedDistribution = require( './../lib/batched_distribution.js' );


// VARIABLES //

var X = new Float64Array( [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ] );
var LABELS = [ 1, 1, 1, 0, 0, 0 ];


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof batchedDistribution, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function throws an error if provided a third argument which is not a positive integer', function test( t ) {
	var values;
	var i;

	values = [
		'5',
		0,
		-5,
		3.14,
		NaN,
		true,
		null,
		void 0,
		[],
		{}
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), TypeError, 'throws an error when provided '+values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			batchedDistribution( X, LABELS, value, 12345, 10 );
		};
	}
});

tape( 'the function throws an error if provided a fifth argument which is not a positive integer', function test( t ) {
	var values;
	var i;

	values = [
		'5',
		0,
		-5,
		3.14,
		NaN,
		true,
		null,
		void 0,
		[],
		{}
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), TypeError, 'throws an error when provided '+values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			batchedDistribution( X, LABELS, 100, 12345, value );
		};
	}
});

tape( 'the function throws an error if the number of values is not a multiple of the number of labels', function test( t ) {
	t.throws( badValue, RangeError, 'throws an error' );
	t.end();

	function badValue() {
		batchedDistribution( X, [ 1, 1, 0, 0 ], 10, 12345, 5 );
	}
});

tape( 'the function returns one difference in means per permutation', function test( t ) {
	var out;

	out = batchedDistribution( X, LABELS, 1000, 12345, 100 );

	t.strictEqual( out instanceof Float64Array, true, 'returns expected value' );
	t.strictEqual( out.length, 1000, 'returns expected value' );
	t.end();
});

tape( 'the function returns the same differences in means as a single matrix multiplication', function test( t ) {
	var expected;
	var out;

	expected = matrixDistribution( X, LABELS, 1000, 12345 );

	out = batchedDistribution( X, LABELS, 1000, 12345, 100 );
	t.deepEqual( out, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports a batch size which does not divide the number of permutations', function test( t ) {
	var expected;
	var out;

	expected = matrixDistribution( X, LABELS, 1000, 12345 );

	out = batchedDistribution( X, LABELS, 1000, 12345, 300 );
	t.deepEqual( out, expected, 'returns expected value' );

	out = batchedDistribution( X, LABELS, 1000, 12345, 7 );
	t.deepEqual( out, expected, 'returns expected value' );

	out = batchedDistribution( X, LABELS, 1000, 12345, 999 );
	t.deepEqual( out, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports a batch size of one', function test( t ) {
	var expected;
	var out;

	expected = matrixDistribution( X, LABELS, 100, 12345 );
	out = batchedDistribution( X, LABELS, 100, 12345, 1 );

	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function supports a batch size greater than or equal to the number of permutations', function test( t ) {
	var expected;
	var out;

	expected = matrixDistribution( X, LABELS, 100, 12345 );

	out = batchedDistribution( X, LABELS, 100, 12345, 100 );
	t.deepEqual( out, expected, 'returns expected value' );

	out = batchedDistribution( X, LABELS, 100, 12345, 5000 );
	t.deepEqual( out, expected, 'returns expected value' );

	t.end();
});

tape( 'the function returns the same differences in means as the loop version', function test( t ) {
	var expected;
	var delta;
	var out;
	var i;

	out = batchedDistribution( X, LABELS, 1000, 12345, 300 );
	expected = permutationDistribution( X, LABELS, 1000, 12345 );
	for ( i = 0; i < out.length; i++ ) {
		delta = abs( out[ i ] - expected[ i ] );
		t.ok( delta <= 1.0e-12, 'within tolerance. permutation: '+i+'. value: '+out[ i ]+'. expected: '+expected[ i ]+'. delta: '+delta+'.' );
	}
	t.end();
});

tape( 'the function supports several measurements', function test( t ) {
	var expected;
	var out;
	var x;

	// Two measurements for each of the six people:
	x = new Float64Array( [ 10.0, 16.0, 12.0, 12.0, 14.0, 18.0, 8.0, 11.0, 9.0, 12.0, 10.0, 14.0 ] );

	expected = matrixDistribution( x, LABELS, 100, 12345 );
	out = batchedDistribution( x, LABELS, 100, 12345, 30 );

	t.strictEqual( out.length, 200, 'returns expected value' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function does not mutate the input arrays', function test( t ) {
	var labels;
	var x;

	x = new Float64Array( X );
	labels = LABELS.slice();

	batchedDistribution( x, labels, 100, 12345, 30 );

	t.deepEqual( x, X, 'returns expected value' );
	t.deepEqual( labels, LABELS, 'returns expected value' );
	t.end();
});

tape( 'the function supports seeding', function test( t ) {
	var out1;
	var out2;
	var out3;

	out1 = batchedDistribution( X, LABELS, 100, 12345, 30 );
	out2 = batchedDistribution( X, LABELS, 100, 12345, 30 );
	out3 = batchedDistribution( X, LABELS, 100, 54321, 30 );

	t.deepEqual( out1, out2, 'returns expected value' );
	t.notDeepEqual( out1, out3, 'returns expected value' );
	t.end();
});
