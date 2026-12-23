import jQuery from 'jquery';
import 'slick-carousel';
import defaultSlickConfig from './default-slick-config';

// Seuls ces réglages viennent du HTML du bloc (voir save.js). Les autres
// attributs data-* sont ignorés : passer tout jQuery.data() à slick() laissait
// le contenu d'un article fixer prevArrow, nextArrow, appendArrows, etc., que
// Slick insère comme du HTML (XSS).
const readBoolean = ( value, fallback ) => {
	if ( value === 'true' ) {
		return true;
	}
	if ( value === 'false' ) {
		return false;
	}
	return fallback;
};

const readPositiveInt = ( value, fallback ) => {
	const number = Number.parseInt( value, 10 );
	return Number.isFinite( number ) && number > 0 ? number : fallback;
};

export const carouselSettings = ( carousel ) => ( {
	autoplay: readBoolean(
		carousel.attr( 'data-autoplay' ),
		defaultSlickConfig.autoplay
	),
	autoplaySpeed: readPositiveInt(
		carousel.attr( 'data-autoplayspeed' ),
		defaultSlickConfig.autoplaySpeed
	),
	speed: readPositiveInt( carousel.attr( 'data-speed' ), defaultSlickConfig.speed ),
} );

jQuery( document ).ready( () => {
	jQuery( '.custom-slick-carousel' ).each( function () {
		const carousel = jQuery( this );
		const slideCount = carousel.children().length;
		const slickConfig = {
			...defaultSlickConfig,
			...carouselSettings( carousel ),
			// Slick uses slidesToShow to decide how many infinite clones it
			// creates, including with variableWidth. A single clone leaves an
			// empty area on the left side of wide screens.
			slidesToShow: Math.max( 1, Math.min( 4, slideCount - 1 ) ),
		};
		// Slick lit aussi lui-même data-slick (JSON) et le fusionne aux réglages.
		carousel.removeAttr( 'data-slick' ).removeData( 'slick' );
		carousel.slick( slickConfig );
	} );
} );
