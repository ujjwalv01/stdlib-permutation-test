'use strict';

// MODULES //

var shuffle = require( '@stdlib/random-shuffle' );


// MAIN //

/**
* Returns a function to create a random permutation of group labels.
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
* // e.g., returns [ 0, 1, 0, 1, 1, 0 ]
*/
function labelShuffler( seed ) {
	return shuffle.factory({
		'seed': seed,
		'copy': 'shallow'
	});
}


// EXPORTS //

module.exports = labelShuffler;
