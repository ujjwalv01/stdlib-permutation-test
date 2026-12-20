'use strict';

// MODULES //

var normal = require( '@stdlib/random-base-normal' ).factory;
var round = require( '@stdlib/math-base-special-round' );
var meanDifference = require( './../lib/mean_difference.js' );
var labelShuffler = require( './../lib/label_shuffler.js' );


// VARIABLES //

var SVG_NS = 'http://www.w3.org/2000/svg';
var N = 30;
var WIDTH = 640;
var HEIGHT = 268;
var PAD = 28;
var RADIUS = 6;
var ROWS = [ 212, 98 ]; // baseline of group `0` and group `1`
var AXIS = 232;
var HISTORY = 8;


// FUNCTIONS //

/**
* Creates an SVG element.
*
* @private
* @param {string} name - element name
* @param {Object} attrs - attributes
* @returns {SVGElement} element
*/
function el( name, attrs ) {
	var keys;
	var out;
	var i;

	out = document.createElementNS( SVG_NS, name );
	keys = Object.keys( attrs );
	for ( i = 0; i < keys.length; i++ ) {
		out.setAttribute( keys[ i ], attrs[ keys[ i ] ] );
	}
	return out;
}

/**
* Returns the heights (in centimeters) of a made-up class.
*
* @private
* @returns {Array<number>} heights
*/
function heights() {
	var rand;
	var out;
	var i;

	rand = normal( 165.0, 7.0, {
		'seed': 2027
	});
	out = [];
	for ( i = 0; i < N; i++ ) {
		out.push( round( rand() ) );
	}
	return out;
}

/**
* Returns labels which assign the tallest half of a class to the first group.
*
* @private
* @param {Array<number>} x - heights
* @returns {Array<number>} labels
*/
function tallest( x ) {
	var idx;
	var out;
	var i;

	idx = [];
	out = [];
	for ( i = 0; i < x.length; i++ ) {
		idx.push( i );
		out.push( 0 );
	}
	idx.sort( descending );
	for ( i = 0; i < x.length/2; i++ ) {
		out[ idx[ i ] ] = 1;
	}
	return out;

	function descending( a, b ) {
		return x[ b ] - x[ a ];
	}
}

/**
* Computes the arithmetic mean of one group.
*
* @private
* @param {Array<number>} x - input array
* @param {Array<number>} labels - group labels
* @param {number} group - group label
* @returns {number} arithmetic mean
*/
function groupMean( x, labels, group ) {
	var sum;
	var n;
	var i;

	sum = 0.0;
	n = 0;
	for ( i = 0; i < x.length; i++ ) {
		if ( labels[ i ] === group ) {
			sum += x[ i ];
			n += 1;
		}
	}
	return sum / n;
}


// MAIN //

/**
* Renders the classroom demo.
*
* @param {HTMLElement} root - container element
*/
function classDemo( root ) {
	var shuffler;
	var history;
	var labels;
	var means;
	var names;
	var dots;
	var svg;
	var lo;
	var hi;
	var x;
	var i;

	x = heights();
	lo = Math.min.apply( null, x ) - 2;
	hi = Math.max.apply( null, x ) + 2;

	labels = [];
	for ( i = 0; i < N; i++ ) {
		labels.push( ( i < N/2 ) ? 1 : 0 );
	}
	shuffler = labelShuffler( 12345 );
	history = [];

	svg = el( 'svg', {
		'viewBox': '0 0 ' + WIDTH + ' ' + HEIGHT,
		'role': 'img',
		'aria-label': 'Heights of 30 students, split into two groups of 15'
	});
	axis();
	means = [ meanLine( 0 ), meanLine( 1 ) ];
	names = [ rowLabel( 0 ), rowLabel( 1 ) ];
	dots = [];
	for ( i = 0; i < N; i++ ) {
		dots.push( dot( i ) );
	}
	root.querySelector( '.plot' ).appendChild( svg );

	root.querySelector( '.random' ).addEventListener( 'click', onRandom );
	root.querySelector( '.tallest' ).addEventListener( 'click', onTallest );

	onRandom();

	/**
	* Maps a height to a horizontal position.
	*
	* @private
	* @param {number} v - height
	* @returns {number} position
	*/
	function scale( v ) {
		return PAD + ( ( ( v-lo ) / ( hi-lo ) ) * ( WIDTH - ( 2*PAD ) ) );
	}

	/**
	* Draws the horizontal axis.
	*
	* @private
	*/
	function axis() {
		var text;
		var v;

		svg.appendChild( el( 'line', {
			'class': 'axis',
			'x1': PAD,
			'x2': WIDTH - PAD,
			'y1': AXIS,
			'y2': AXIS
		}));
		for ( v = 5 * Math.ceil( lo/5 ); v <= hi; v += 5 ) {
			text = el( 'text', {
				'class': 'tick',
				'x': scale( v ),
				'y': AXIS + 18,
				'text-anchor': 'middle'
			});
			text.textContent = v + ' cm';
			svg.appendChild( text );
		}
	}

	/**
	* Draws the line marking the average of one group.
	*
	* @private
	* @param {number} group - group label
	* @returns {SVGElement} line
	*/
	function meanLine( group ) {
		var line = el( 'line', {
			'class': 'mean g' + group,
			'x1': 0,
			'x2': 0,
			'y1': ROWS[ group ] - 62,
			'y2': ROWS[ group ] + 10
		});
		svg.appendChild( line );
		return line;
	}

	/**
	* Draws the label of one group.
	*
	* @private
	* @param {number} group - group label
	* @returns {SVGElement} text element
	*/
	function rowLabel( group ) {
		var text;

		svg.appendChild( el( 'circle', {
			'class': 'swatch g' + group,
			'cx': PAD + 5,
			'cy': ROWS[ group ] - 82,
			'r': 5
		}));
		text = el( 'text', {
			'class': 'name',
			'x': PAD + 16,
			'y': ROWS[ group ] - 78
		});
		svg.appendChild( text );
		return text;
	}

	/**
	* Draws the dot for one student.
	*
	* @private
	* @param {number} i - student index
	* @returns {SVGElement} circle
	*/
	function dot( i ) {
		var title;
		var c;

		c = el( 'circle', {
			'class': 'dot',
			'r': RADIUS
		});
		title = el( 'title', {} );
		title.textContent = 'Student ' + ( i+1 ) + ': ' + x[ i ] + ' cm';
		c.appendChild( title );
		svg.appendChild( c );
		return c;
	}

	/**
	* Updates the plot and the text below it.
	*
	* @private
	* @param {string} how - how the groups were formed
	*/
	function render( how ) {
		var stack;
		var gap;
		var key;
		var m;
		var g;
		var k;
		var i;

		stack = {};
		for ( i = 0; i < N; i++ ) {
			g = labels[ i ];
			key = g + ':' + x[ i ];
			k = stack[ key ] || 0;
			stack[ key ] = k + 1;
			dots[ i ].setAttribute( 'class', 'dot g' + g );
			dots[ i ].style.transform = 'translate(' + scale( x[ i ] ) + 'px,' + ( ROWS[ g ] - ( k * ( ( 2*RADIUS ) + 2 ) ) ) + 'px)';
		}
		for ( g = 0; g < 2; g++ ) {
			m = groupMean( x, labels, g );
			means[ g ].style.transform = 'translateX(' + scale( m ) + 'px)';
			names[ g ].textContent = ( ( g === 1 ) ? 'Group A' : 'Group B' ) + ': average ' + m.toFixed( 1 ) + ' cm';
		}
		gap = Math.abs( meanDifference( x, labels ) );
		root.querySelector( '.how' ).textContent = how;
		root.querySelector( '.gap' ).textContent = gap.toFixed( 1 ) + ' cm';
		return gap;
	}

	/**
	* Splits the class at random.
	*
	* @private
	*/
	function onRandom() {
		var gap;
		var out;
		var i;

		labels = shuffler( labels );
		gap = render( 'Groups picked at random' );

		history.unshift( gap );
		if ( history.length > HISTORY ) {
			history.pop();
		}
		out = [];
		for ( i = 0; i < history.length; i++ ) {
			out.push( history[ i ].toFixed( 1 ) );
		}
		root.querySelector( '.history' ).textContent = out.join( ', ' ) + ' cm';
	}

	/**
	* Puts the tallest half of the class in the first group.
	*
	* @private
	*/
	function onTallest() {
		labels = tallest( x );
		render( 'Group A is the 15 tallest students' );
	}
}


// EXPORTS //

module.exports = classDemo;
