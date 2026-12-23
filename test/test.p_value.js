'use strict';

// MODULES //

var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array-float64' );
var abs = require( '@stdlib/math-base-special-abs' );
var permutationDistribution = require( './../lib/permutation_distribution.js' );
var pValue = require( './../lib/p_value.js' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof pValue, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function computes a two-sided p-value', function test( t ) {
	var dist;
	var p;

	dist = [ -3.0, 1.0, 3.0, 0.0, 2.0 ];

	// Two of five values are at least as far from zero as 3: (2+1)/(5+1)
	p = pValue( 3.0, dist );
	t.strictEqual( p, 0.5, 'returns expected value' );

	p = pValue( -3.0, dist );
	t.strictEqual( p, 0.5, 'returns expected value' );

	// Three of five: (3+1)/(5+1)
	p = pValue( 2.0, dist );
	t.strictEqual( p, 4.0/6.0, 'returns expected value' );
	t.end();
});

tape( 'the function never returns zero', function test( t ) {
	var dist;
	var p;

	dist = [ -1.0, 1.0, 0.0, 0.5 ];

	p = pValue( 10.0, dist );
	t.strictEqual( p, 1.0/5.0, 'returns expected value' );
	t.end();
});

tape( 'the function returns one if every value is at least as extreme as the observed value', function test( t ) {
	var dist;
	var p;

	dist = [ -1.0, 1.0, 2.0, -5.0 ];

	p = pValue( 0.0, dist );
	t.strictEqual( p, 1.0, 'returns expected value' );
	t.end();
});

tape( 'the function counts values which differ from the observed value only by rounding error', function test( t ) {
	var dist;
	var p;

	dist = [ 2.9999999999999996, 0.0, 0.0, 0.0 ];

	p = pValue( 3.0, dist );
	t.strictEqual( p, 2.0/5.0, 'returns expected value' );
	t.end();
});

tape( 'the function returns a value close to the exact p-value', function test( t ) {
	var labels;
	var delta;
	var dist;
	var x;
	var p;

	x = [ 10.0, 12.0, 14.0, 8.0, 9.0, 10.0 ];
	labels = [ 1, 1, 1, 0, 0, 0 ];

	// Exact value: 4 of the 20 ways to split six people into two groups of three
	dist = permutationDistribution( x, labels, 10000, 12345 );
	p = pValue( 3.0, dist );
	delta = abs( p - 0.2 );
	t.ok( delta <= 0.01, 'within tolerance. p: '+p+'. expected: 0.2. delta: '+delta+'.' );
	t.end();
});

tape( 'the function supports typed arrays', function test( t ) {
	var dist;
	var p;

	dist = new Float64Array( [ -3.0, 1.0, 3.0, 0.0, 2.0 ] );

	p = pValue( 3.0, dist );
	t.strictEqual( p, 0.5, 'returns expected value' );
	t.end();
});
