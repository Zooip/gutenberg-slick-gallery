/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import {__} from '@wordpress/i18n';
import _ from 'lodash'

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/#useBlockProps
 */
import {useBlockProps} from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#save
 *
 * @return {WPElement} Element to render.
 */
export default function Save(props) {
	const {imageUrls, imagesHeight, slickAutoplay, slickAutoplaySpeed, slickSpeed,} = props.attributes
	return (<>
			<div className={"custom-slick-carousel"}
				 data-autoplay={slickAutoplay}
				 data-autoplaySpeed={slickAutoplaySpeed}
				 data-speed={slickSpeed}>
				{_.map(imageUrls, url => (
					<img className="custom-slick-carousel-image" src={url}
						 style={{height: imagesHeight, width: 'auto', 'max-width': 'none'}}/>
				))}
			</div>
		</>

	)
}

