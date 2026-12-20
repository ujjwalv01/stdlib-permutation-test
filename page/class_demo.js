'use strict';

// MODULES //

var normal = require( '@stdlib/random-base-normal' ).factory;
var round = require( '@stdlib/math-base-special-round' );
var abs = require( '@stdlib/math-base-special-abs' );
var meanDifference = require( './../lib/mean_difference.js' );
var labelShuffler = require( './../lib/label_shuffler.js' );


// VARIABLES //

var SVG_NS = 'http://www.w3.org/2000/svg';
var NAMES = [ 'Group B', 'Group A' ];
var N = 30;
var HALF = 15;
var WIDTH = 680;
var HEIGHT = 226;
var PANEL_X = [ 396, 60 ]; // left edge of group `0` and group `1`
var PANEL_W = 270;
var GUTTER = 363;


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
* Maps a height (in centimeters) to a vertical position.
*
* @private
* @param {number} v - height
* @returns {number} position
*/
function scaleY( v ) {
	return 206 - ( ( v-148 ) * 4.5 );
}


// MAIN //

/**
* Renders the classroom demo.
*
* @param {HTMLElement} root - container element
*/
function classDemo( root ) {
	var students;
	var shuffler;
	var history;
	var bracket;
	var labels;
	var sorted;
	var means;
	var names;
	var rand;
	var svg;
	var gap;
	var x;
	var i;

	// Heights of a made-up class, sorted from shortest to tallest:
	rand = normal( 165.0, 7.0, {
		'seed': 2027
	});
	x = [];
	for ( i = 0; i < N; i++ ) {
		x.push( round( rand() ) );
	}
	x.sort( ascending );

	shuffler = labelShuffler( 12345 );
	history = [];

	svg = el( 'svg', {
		'viewBox': '0 0 ' + WIDTH + ' ' + HEIGHT
	});
	for ( i = 150; i <= 180; i += 10 ) {
		svg.appendChild( el( 'line', {
			'class': 'grid',
			'x1': PANEL_X[ 1 ],
			'x2': PANEL_X[ 0 ] + PANEL_W,
			'y1': scaleY( i ),
			'y2': scaleY( i )
		}));
		text( PANEL_X[ 1 ] - 10, scaleY( i ) + 4, 'end', '' ).textContent = i + ' cm';
	}
	names = [
		text( PANEL_X[ 0 ], 20, 'start', 'name' ),
		text( PANEL_X[ 1 ], 20, 'start', 'name' )
	];
	students = [];
	for ( i = 0; i < N; i++ ) {
		students.push( student( i ) );
	}
	means = [];
	for ( i = 0; i < 2; i++ ) {
		means.push( el( 'line', {
			'class': 'mean g' + i,
			'x1': ( i === 1 ) ? PANEL_X[ 1 ] : GUTTER - 8,
			'x2': ( i === 1 ) ? GUTTER + 8 : PANEL_X[ 0 ] + PANEL_W
		}));
		svg.appendChild( means[ i ] );
	}
	bracket = el( 'line', {
		'class': 'bracket',
		'x1': GUTTER,
		'x2': GUTTER
	});
	svg.appendChild( bracket );
	gap = text( GUTTER - 4, 0, 'start', 'name' );
	root.querySelector( '.plot' ).appendChild( svg );

	root.querySelector( '.random' ).addEventListener( 'click', onRandom );
	root.querySelector( '.tallest' ).addEventListener( 'click', onTallest );

	onRandom();

	/**
	* Comparison function for sorting in ascending order.
	*
	* @private
	* @param {number} a - first value
	* @param {number} b - second value
	* @returns {number} difference
	*/
	function ascending( a, b ) {
		return a - b;
	}

	/**
	* Adds a text element to the plot.
	*
	* @private
	* @param {number} x - horizontal position
	* @param {number} y - vertical position
	* @param {string} anchor - text anchor
	* @param {string} name - class name
	* @returns {SVGElement} text element
	*/
	function text( x, y, anchor, name ) {
		var out = el( 'text', {
			'class': name,
			'x': x,
			'y': y,
			'text-anchor': anchor
		});
		svg.appendChild( out );
		return out;
	}

	/**
	* Draws one student as a head and a body.
	*
	* @private
	* @param {number} i - student index
	* @returns {SVGElement} group element
	*/
	function student( i ) {
		var title;
		var g;

		g = el( 'g', {} );
		g.appendChild( el( 'rect', {
			'x': -6,
			'y': 14,
			'width': 12,
			'height': 24,
			'rx': 6
		}));
		g.appendChild( el( 'circle', {
			'cy': 6.5,
			'r': 6.5
		}));
		title = el( 'title', {} );
		title.textContent = x[ i ] + ' cm (click to move to the other group)';
		g.appendChild( title );
		g.addEventListener( 'click', onClick );
		svg.appendChild( g );
		return g;

		function onClick() {
			labels[ i ] = 1 - labels[ i ];
			if ( labels.indexOf( 0 ) === -1 || labels.indexOf( 1 ) === -1 ) {
				// A group must keep at least one student:
				labels[ i ] = 1 - labels[ i ];
				return;
			}
			render( 'Groups picked by you' );
		}
	}

	/**
	* Updates the plot and the text below it.
	*
	* @private
	* @param {string} how - how the groups were formed
	* @returns {number} gap between the two averages
	*/
	function render( how ) {
		var count;
		var step;
		var sum;
		var pos;
		var d;
		var g;
		var k;
		var y;
		var i;

		count = [ 0, 0 ];
		sum = [ 0.0, 0.0 ];
		for ( i = 0; i < N; i++ ) {
			count[ labels[ i ] ] += 1;
			sum[ labels[ i ] ] += x[ i ];
		}
		k = [ 0, 0 ];
		for ( i = 0; i < N; i++ ) {
			g = labels[ i ];
			step = PANEL_W / Math.max( count[ g ], HALF );
			pos = PANEL_X[ g ] + ( ( k[ g ]+0.5 ) * step );
			students[ i ].setAttribute( 'class', 'student g' + g );
			students[ i ].style.transform = 'translate(' + pos + 'px,' + scaleY( x[ i ] ) + 'px)';
			k[ g ] += 1;
		}
		y = [];
		for ( g = 0; g < 2; g++ ) {
			y.push( scaleY( sum[ g ] / count[ g ] ) );
			means[ g ].setAttribute( 'y1', y[ g ] );
			means[ g ].setAttribute( 'y2', y[ g ] );
			names[ g ].textContent = NAMES[ g ] + ': ' + count[ g ] + ' students, average ' + ( sum[ g ] / count[ g ] ).toFixed( 1 ) + ' cm';
		}
		d = abs( meanDifference( x, labels ) );
		bracket.setAttribute( 'y1', y[ 0 ] );
		bracket.setAttribute( 'y2', y[ 1 ] );
		gap.setAttribute( 'y', Math.min( y[ 0 ], y[ 1 ] ) - 9 );
		gap.textContent = 'gap ' + d.toFixed( 1 ) + ' cm';

		root.querySelector( '.how' ).textContent = how;
		root.querySelector( '.gap' ).textContent = d.toFixed( 1 ) + ' cm';
		return d;
	}

	/**
	* Splits the class at random.
	*
	* @private
	*/
	function onRandom() {
		var i;

		labels = [];
		for ( i = 0; i < N; i++ ) {
			labels.push( ( i < HALF ) ? 1 : 0 );
		}
		labels = shuffler( labels );

		history.unshift( render( 'Groups picked at random' ).toFixed( 1 ) );
		root.querySelector( '.history' ).textContent = history.slice( 0, 8 ).join( ', ' ) + ' cm';
	}

	/**
	* Puts the tallest half of the class in the first group.
	*
	* @private
	*/
	function onTallest() {
		var i;

		for ( i = 0; i < N; i++ ) {
			labels[ i ] = ( i < HALF ) ? 0 : 1;
		}
		render( 'Group A is the 15 tallest students' );
	}
}


// EXPORTS //

module.exports = classDemo;
