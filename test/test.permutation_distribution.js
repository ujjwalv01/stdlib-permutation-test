'use strict';

// MODULES //

var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array-float64' );
var meanDifference = require( './../lib/mean_difference.js' );
var labelShuffler = require( './../lib/label_shuffler.js' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );


// VARIABLES //

var X = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
var LABELS = [ 1, 1, 1, 0, 0, 0 ];


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof permutationDistribution, 'function', 'main export is a function' );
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
			permutationDistribution( X, LABELS, value, 12345 );
		};
	}
});

tape( 'the function throws an error if provided input arrays of unequal length', function test( t ) {
	t.throws( badValue, RangeError, 'throws an error' );
	t.end();

	function badValue() {
		permutationDistribution( X, [ 1, 1, 0, 0 ], 10, 12345 );
	}
});

tape( 'the function returns one difference in means per permutation', function test( t ) {
	var out;

	out = permutationDistribution( X, LABELS, 10000, 12345 );

	t.strictEqual( out instanceof Float64Array, true, 'returns expected value' );
	t.strictEqual( out.length, 10000, 'returns expected value' );
	t.end();
});

tape( 'the function returns the same values as shuffling the labels one permutation at a time', function test( t ) {
	var shuffler;
	var labels;
	var out;
	var i;

	out = permutationDistribution( X, LABELS, 100, 12345 );

	labels = LABELS.slice();
	shuffler = labelShuffler( 12345 );
	for ( i = 0; i < out.length; i++ ) {
		t.strictEqual( out[ i ], meanDifference( X, shuffler( labels ) ), 'returns expected value' );
	}
	t.end();
});

tape( 'the function returns differences which are never larger than the largest possible difference', function test( t ) {
	var out;
	var i;

	// Largest possible difference: (10+12+14)/3 - (8+9+10)/3 = 3
	out = permutationDistribution( X, LABELS, 1000, 12345 );
	for ( i = 0; i < out.length; i++ ) {
		t.strictEqual( out[ i ] <= 3.0 && out[ i ] >= -3.0, true, 'returns expected value' );
	}
	t.end();
});

tape( 'the function does not mutate the input arrays', function test( t ) {
	var labels;
	var x;

	x = X.slice();
	labels = LABELS.slice();

	permutationDistribution( x, labels, 100, 12345 );

	t.deepEqual( x, X, 'returns expected value' );
	t.deepEqual( labels, LABELS, 'returns expected value' );
	t.end();
});

tape( 'the function supports seeding', function test( t ) {
	var out1;
	var out2;
	var out3;

	out1 = permutationDistribution( X, LABELS, 100, 12345 );
	out2 = permutationDistribution( X, LABELS, 100, 12345 );
	out3 = permutationDistribution( X, LABELS, 100, 54321 );

	t.deepEqual( out1, out2, 'returns expected value' );
	t.notDeepEqual( out1, out3, 'returns expected value' );
	t.end();
});
