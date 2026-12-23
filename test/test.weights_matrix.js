'use strict';

// MODULES //

var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array-float64' );
var abs = require( '@stdlib/math-base-special-abs' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var weightsMatrix = require( './../lib/weights_matrix.js' );


// VARIABLES //

var X = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
var LABELS = [ 1, 1, 1, 0, 0, 0 ];


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof weightsMatrix, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function throws an error if provided a second argument which is not a positive integer', function test( t ) {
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
			weightsMatrix( LABELS, value, 12345 );
		};
	}
});

tape( 'the function returns one row of weights per permutation', function test( t ) {
	var out;

	out = weightsMatrix( LABELS, 10, 12345 );

	t.strictEqual( out instanceof Float64Array, true, 'returns expected value' );
	t.strictEqual( out.length, 10*LABELS.length, 'returns expected value' );
	t.end();
});

tape( 'each row gives a weight of 1/n1 to each member of the first group and -1/n0 to each member of the second group', function test( t ) {
	var out;
	var n1;
	var n0;
	var v;
	var i;
	var j;

	out = weightsMatrix( [ 1, 1, 0, 0, 0 ], 100, 12345 );
	for ( i = 0; i < 100; i++ ) {
		n1 = 0;
		n0 = 0;
		for ( j = 0; j < 5; j++ ) {
			v = out[ (i*5)+j ];
			if ( v === 1.0/2.0 ) {
				n1 += 1;
			} else if ( v === -1.0/3.0 ) {
				n0 += 1;
			}
		}
		t.strictEqual( n1, 2, 'returns expected value' );
		t.strictEqual( n0, 3, 'returns expected value' );
	}
	t.end();
});

tape( 'the rows give the same differences in means as the loop version', function test( t ) {
	var delta;
	var dist;
	var out;
	var sum;
	var N;
	var i;
	var j;

	N = X.length;
	out = weightsMatrix( LABELS, 100, 12345 );
	dist = permutationDistribution( X, LABELS, 100, 12345 );
	for ( i = 0; i < 100; i++ ) {
		sum = 0.0;
		for ( j = 0; j < N; j++ ) {
			sum += out[ (i*N)+j ] * X[ j ];
		}
		delta = abs( sum - dist[ i ] );
		t.ok( delta <= 1.0e-12, 'within tolerance. row: '+i+'. value: '+sum+'. expected: '+dist[ i ]+'. delta: '+delta+'.' );
	}
	t.end();
});

tape( 'the function does not mutate the input array', function test( t ) {
	var labels;

	labels = LABELS.slice();

	weightsMatrix( labels, 100, 12345 );

	t.deepEqual( labels, LABELS, 'returns expected value' );
	t.end();
});

tape( 'the function supports seeding', function test( t ) {
	var out1;
	var out2;
	var out3;

	out1 = weightsMatrix( LABELS, 100, 12345 );
	out2 = weightsMatrix( LABELS, 100, 12345 );
	out3 = weightsMatrix( LABELS, 100, 54321 );

	t.deepEqual( out1, out2, 'returns expected value' );
	t.notDeepEqual( out1, out3, 'returns expected value' );
	t.end();
});
