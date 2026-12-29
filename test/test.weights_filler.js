'use strict';

// MODULES //

var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array-float64' );
var weightsMatrix = require( './../lib/weights_matrix.js' );
var weightsFiller = require( './../lib/weights_filler.js' );


// VARIABLES //

var LABELS = [ 1, 1, 1, 0, 0, 0 ];


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof weightsFiller, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns a function', function test( t ) {
	var fill = weightsFiller( LABELS, 12345 );
	t.strictEqual( typeof fill, 'function', 'returns expected value' );
	t.end();
});

tape( 'the returned function returns the output matrix', function test( t ) {
	var fill;
	var out;
	var v;

	fill = weightsFiller( LABELS, 12345 );
	out = new Float64Array( 10*LABELS.length );
	v = fill( 10, out );

	t.strictEqual( v, out, 'returns expected value' );
	t.end();
});

tape( 'the returned function gives a weight of 1/n1 to each member of the first group and -1/n0 to each member of the second group', function test( t ) {
	var fill;
	var out;
	var n1;
	var n0;
	var v;
	var i;
	var j;

	fill = weightsFiller( [ 1, 1, 0, 0, 0 ], 12345 );
	out = fill( 100, new Float64Array( 500 ) );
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

tape( 'the returned function continues with the next permutations on each call', function test( t ) {
	var expected;
	var fill;
	var out;
	var N;
	var i;

	N = LABELS.length;
	expected = weightsMatrix( LABELS, 10, 12345 );

	fill = weightsFiller( LABELS, 12345 );
	out = new Float64Array( 4*N );

	// Permutations 1 to 4:
	fill( 4, out );
	for ( i = 0; i < 4*N; i++ ) {
		t.strictEqual( out[ i ], expected[ i ], 'returns expected value' );
	}
	// Permutations 5 to 8:
	fill( 4, out );
	for ( i = 0; i < 4*N; i++ ) {
		t.strictEqual( out[ i ], expected[ (4*N)+i ], 'returns expected value' );
	}
	// Permutations 9 and 10:
	fill( 2, out );
	for ( i = 0; i < 2*N; i++ ) {
		t.strictEqual( out[ i ], expected[ (8*N)+i ], 'returns expected value' );
	}
	t.end();
});

tape( 'the returned function only writes the requested number of rows', function test( t ) {
	var fill;
	var out;
	var N;
	var i;

	N = LABELS.length;
	fill = weightsFiller( LABELS, 12345 );
	out = new Float64Array( 4*N );
	fill( 2, out );
	for ( i = 2*N; i < 4*N; i++ ) {
		t.strictEqual( out[ i ], 0.0, 'returns expected value' );
	}
	t.end();
});

tape( 'the function does not mutate the input array', function test( t ) {
	var labels;
	var fill;

	labels = LABELS.slice();

	fill = weightsFiller( labels, 12345 );
	fill( 100, new Float64Array( 100*labels.length ) );

	t.deepEqual( labels, LABELS, 'returns expected value' );
	t.end();
});

tape( 'the function supports seeding', function test( t ) {
	var out1;
	var out2;
	var out3;
	var N;

	N = LABELS.length;
	out1 = weightsFiller( LABELS, 12345 )( 100, new Float64Array( 100*N ) );
	out2 = weightsFiller( LABELS, 12345 )( 100, new Float64Array( 100*N ) );
	out3 = weightsFiller( LABELS, 54321 )( 100, new Float64Array( 100*N ) );

	t.deepEqual( out1, out2, 'returns expected value' );
	t.notDeepEqual( out1, out3, 'returns expected value' );
	t.end();
});
