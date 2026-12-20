'use strict';

// Browser stand-in for the Node.js `buffer` module, which some stdlib packages require but this page never uses.
function Buffer() {
	throw new Error( 'not supported' );
}

module.exports = {
	'Buffer': Buffer
};
