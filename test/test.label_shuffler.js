'use strict';

// MODULES //

var tape = require( 'tape' );
var labelShuffler = require( './../lib/label_shuffler.js' );


// VARIABLES //

var LABELS = [ 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ];


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof labelShuffler, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns a function', function test( t ) {
	t.strictEqual( typeof labelShuffler( 12345 ), 'function', 'returns expected value' );
	t.end();
});

tape( 'the returned function returns a shuffled copy', function test( t ) {
	var expected;
	var shuffler;
	var out;

	expected = LABELS.slice();
	shuffler = labelShuffler( 12345 );

	out = shuffler( LABELS );

	t.notEqual( out, LABELS, 'returns a new array' );
	t.deepEqual( LABELS, expected, 'does not mutate the input array' );
	t.end();
});

tape( 'the returned function preserves group sizes', function test( t ) {
	var shuffler;
	var out;
	var n;
	var i;
	var j;

	shuffler = labelShuffler( 12345 );
	for ( i = 0; i < 100; i++ ) {
		out = shuffler( LABELS );
		n = 0;
		for ( j = 0; j < out.length; j++ ) {
			n += out[ j ];
		}
		t.strictEqual( out.length, LABELS.length, 'returns expected value' );
		t.strictEqual( n, 10, 'returns expected value' );
	}
	t.end();
});

tape( 'the function supports seeding', function test( t ) {
	var s1;
	var s2;
	var s3;
	var i;

	s1 = labelShuffler( 12345 );
	s2 = labelShuffler( 12345 );
	for ( i = 0; i < 100; i++ ) {
		t.deepEqual( s1( LABELS ), s2( LABELS ), 'returns expected value' );
	}
	s3 = labelShuffler( 54321 );
	t.notDeepEqual( s1( LABELS ), s3( LABELS ), 'returns expected value' );
	t.end();
});
