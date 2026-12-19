'use strict';

// MODULES //

var shuffle = require( '@stdlib/random-shuffle' );


// MAIN //

/**
* Returns a function which shuffles group labels.
*
* ## Notes
*
* -   The returned function does not change the list it is given. It returns a shuffled copy.
* -   Shuffling only changes the order of the labels, so each group keeps its size.
* -   Two functions created with the same seed return the same sequence of shuffles. This makes results repeatable.
*
* @param {number} seed - seed for the random number generator
* @returns {Function} function which returns a shuffled copy of a list of labels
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
