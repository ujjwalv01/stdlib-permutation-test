'use strict';

// MODULES //

var test = require( 'node:test' );
var assert = require( 'node:assert' );
var labelShuffler = require( './../lib/label_shuffler.js' );


// FUNCTIONS //

/**
* Counts how many labels are equal to `1`.
*
* @private
* @param {Array<number>} labels - group labels
* @returns {number} count
*/
function countOnes( labels ) {
	var n;
	var i;

	n = 0;
	for ( i = 0; i < labels.length; i++ ) {
		if ( labels[ i ] === 1 ) {
			n += 1;
		}
	}
	return n;
}

/**
* Returns a list of ten labels equal to `1` followed by ten labels equal to `0`.
*
* @private
* @returns {Array<number>} group labels
*/
function twentyLabels() {
	var labels;
	var i;

	labels = [];
	for ( i = 0; i < 20; i++ ) {
		labels.push( ( i < 10 ) ? 1 : 0 );
	}
	return labels;
}


// TESTS //

test( 'the function returns a function', function onTest() {
	assert.strictEqual( typeof labelShuffler( 12345 ), 'function' );
});

test( 'shuffling keeps the size of each group', function onTest() {
	var shuffler;
	var labels;
	var out;
	var i;

	shuffler = labelShuffler( 12345 );
	labels = twentyLabels();

	for ( i = 0; i < 100; i++ ) {
		out = shuffler( labels );
		assert.strictEqual( out.length, 20 );
		assert.strictEqual( countOnes( out ), 10 );
	}
});

test( 'shuffling does not change the original list', function onTest() {
	var shuffler;
	var labels;
	var out;

	shuffler = labelShuffler( 12345 );
	labels = twentyLabels();

	out = shuffler( labels );

	assert.notStrictEqual( out, labels );
	assert.deepStrictEqual( labels, twentyLabels() );
});

test( 'the same seed gives the same sequence of shuffles', function onTest() {
	var labels;
	var a;
	var b;
	var i;

	a = labelShuffler( 12345 );
	b = labelShuffler( 12345 );
	labels = twentyLabels();

	for ( i = 0; i < 100; i++ ) {
		assert.deepStrictEqual( a( labels ), b( labels ) );
	}
});

test( 'different seeds give different shuffles', function onTest() {
	var labels;
	var a;
	var b;

	a = labelShuffler( 12345 );
	b = labelShuffler( 54321 );
	labels = twentyLabels();

	assert.notDeepStrictEqual( a( labels ), b( labels ) );
});

test( 'calling the function again gives a new shuffle', function onTest() {
	var shuffler;
	var labels;

	shuffler = labelShuffler( 12345 );
	labels = twentyLabels();

	assert.notDeepStrictEqual( shuffler( labels ), shuffler( labels ) );
});
