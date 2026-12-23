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

tape( 'the returned function shuffles the input array in place', function test( t ) {
	var shuffler;
	var labels;
	var out;

	labels = LABELS.slice();
	shuffler = labelShuffler( 12345 );

	out = shuffler( labels );

	t.strictEqual( out, labels, 'returns the input array' );
	t.notDeepEqual( out, LABELS, 'returns expected value' );
	t.end();
});

tape( 'the returned function preserves group sizes', function test( t ) {
	var shuffler;
	var labels;
	var out;
	var n;
	var i;
	var j;

	labels = LABELS.slice();
	shuffler = labelShuffler( 12345 );
	for ( i = 0; i < 100; i++ ) {
		out = shuffler( labels );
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
	var a;
	var b;
	var c;
	var i;

	a = LABELS.slice();
	b = LABELS.slice();
	c = LABELS.slice();
	s1 = labelShuffler( 12345 );
	s2 = labelShuffler( 12345 );
	for ( i = 0; i < 100; i++ ) {
		t.deepEqual( s1( a ), s2( b ), 'returns expected value' );
	}
	s3 = labelShuffler( 54321 );
	t.notDeepEqual( s1( a ), s3( c ), 'returns expected value' );
	t.end();
});
