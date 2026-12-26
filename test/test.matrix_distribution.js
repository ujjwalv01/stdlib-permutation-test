'use strict';

// MODULES //

var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array-float64' );
var abs = require( '@stdlib/math-base-special-abs' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var matrixDistribution = require( './../lib/matrix_distribution.js' );


// VARIABLES //

var X = new Float64Array( [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ] );
var LABELS = [ 1, 1, 1, 0, 0, 0 ];


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof matrixDistribution, 'function', 'main export is a function' );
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
			matrixDistribution( X, LABELS, value, 12345 );
		};
	}
});

tape( 'the function throws an error if the number of values is not a multiple of the number of labels', function test( t ) {
	t.throws( badValue, RangeError, 'throws an error' );
	t.end();

	function badValue() {
		matrixDistribution( X, [ 1, 1, 0, 0 ], 10, 12345 );
	}
});

tape( 'the function returns one difference in means per permutation', function test( t ) {
	var out;

	out = matrixDistribution( X, LABELS, 1000, 12345 );

	t.strictEqual( out instanceof Float64Array, true, 'returns expected value' );
	t.strictEqual( out.length, 1000, 'returns expected value' );
	t.end();
});

tape( 'the function returns the same differences in means as the loop version', function test( t ) {
	var expected;
	var delta;
	var out;
	var i;

	out = matrixDistribution( X, LABELS, 1000, 12345 );
	expected = permutationDistribution( X, LABELS, 1000, 12345 );
	for ( i = 0; i < out.length; i++ ) {
		delta = abs( out[ i ] - expected[ i ] );
		t.ok( delta <= 1.0e-12, 'within tolerance. permutation: '+i+'. value: '+out[ i ]+'. expected: '+expected[ i ]+'. delta: '+delta+'.' );
	}
	t.end();
});

tape( 'the function supports several measurements', function test( t ) {
	var expected;
	var delta;
	var out;
	var x1;
	var x2;
	var x;
	var i;
	var j;

	x1 = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
	x2 = [ 16.0, 12.0, 18.0, 11.0, 12.0, 14.0 ];
	x = new Float64Array( 12 );
	for ( j = 0; j < 6; j++ ) {
		x[ j*2 ] = x1[ j ];
		x[ (j*2)+1 ] = x2[ j ];
	}
	out = matrixDistribution( x, LABELS, 100, 12345 );
	t.strictEqual( out.length, 200, 'returns expected value' );

	expected = [
		permutationDistribution( x1, LABELS, 100, 12345 ),
		permutationDistribution( x2, LABELS, 100, 12345 )
	];
	for ( i = 0; i < 100; i++ ) {
		for ( j = 0; j < 2; j++ ) {
			delta = abs( out[ (i*2)+j ] - expected[ j ][ i ] );
			t.ok( delta <= 1.0e-12, 'within tolerance. permutation: '+i+'. measurement: '+j+'. delta: '+delta+'.' );
		}
	}
	t.end();
});

tape( 'the function does not mutate the input arrays', function test( t ) {
	var labels;
	var x;

	x = new Float64Array( X );
	labels = LABELS.slice();

	matrixDistribution( x, labels, 100, 12345 );

	t.deepEqual( x, X, 'returns expected value' );
	t.deepEqual( labels, LABELS, 'returns expected value' );
	t.end();
});

tape( 'the function supports seeding', function test( t ) {
	var out1;
	var out2;
	var out3;

	out1 = matrixDistribution( X, LABELS, 100, 12345 );
	out2 = matrixDistribution( X, LABELS, 100, 12345 );
	out3 = matrixDistribution( X, LABELS, 100, 54321 );

	t.deepEqual( out1, out2, 'returns expected value' );
	t.notDeepEqual( out1, out3, 'returns expected value' );
	t.end();
});
