'use strict';

// MODULES //

var shuffle = require( '@stdlib/random-shuffle' );


// MAIN //

/**
* Returns a function to randomly permute group labels in place.
*
* @param {PositiveInteger} seed - integer-valued seed
* @returns {Function} shuffle function
*
* @example
* var shuffler = labelShuffler( 12345 );
*
* var labels = [ 1, 1, 1, 0, 0, 0 ];
*
* var out = shuffler( labels );
* // e.g., returns [ 1, 0, 0, 1, 1, 0 ]
*
* var bool = ( out === labels );
* // returns true
*/
function labelShuffler( seed ) {
	return shuffle.factory({
		'seed': seed,
		'copy': 'none'
	});
}


// EXPORTS //

module.exports = labelShuffler;
