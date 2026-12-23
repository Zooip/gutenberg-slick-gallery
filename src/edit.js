import './editor.scss';
import _ from 'lodash';
import { __, sprintf } from '@wordpress/i18n';
import {
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	CheckboxControl,
	PanelBody,
	TextControl,
} from '@wordpress/components';
import { compose } from '@wordpress/compose';
import { withSelect } from '@wordpress/data';
import { useState } from '@wordpress/element';
import arrayMove from 'array-move';

const ALLOWED_MEDIA_TYPES = [ 'image' ];

function ImageSelectorEdit( { attributes, setAttributes, images } ) {
	const {
		imageIds = [],
		imageUrls = [],
		imagesHeight,
		slickAutoplay,
		slickSpeed,
		slickAutoplaySpeed,
	} = attributes;
	const [ draggedIndex, setDraggedIndex ] = useState( null );
	const [ dropIndex, setDropIndex ] = useState( null );
	const blockProps = useBlockProps( {
		className: 'gutenberg-slick-gallery-editor',
	} );
	const instructions = (
		<p>
			{ __(
				'To edit the gallery, you need permission to upload media.',
				'gutenberg-slick-gallery'
			) }
		</p>
	);

	const onUpdateImages = ( selectedImages ) =>
		setAttributes( {
			imageIds: selectedImages.map( ( image ) => image.id ),
			imageUrls: selectedImages.map(
				( image ) => image.source_url || image.url
			),
		} );

	const onUpdateNumber = ( value, attribute, min = 0 ) => {
		const intValue = parseInt( value, 10 );
		setAttributes( {
			[ attribute ]: isNaN( intValue ) || intValue < min ? min : intValue,
		} );
	};

	const moveImage = ( oldIndex, newIndex ) => {
		if (
			oldIndex === newIndex ||
			oldIndex < 0 ||
			newIndex < 0 ||
			oldIndex >= imageIds.length ||
			newIndex >= imageIds.length
		)
			return;
		setAttributes( {
			imageIds: arrayMove( imageIds, oldIndex, newIndex ),
			imageUrls: arrayMove( imageUrls, oldIndex, newIndex ),
		} );
	};

	const stopBlockDrag = ( event ) => event.stopPropagation();
	const finishDrag = () => {
		setDraggedIndex( null );
		setDropIndex( null );
	};
	const onDragStart = ( event, index ) => {
		event.stopPropagation();
		setDraggedIndex( index );
		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setData( 'text/plain', String( index ) );
	};
	const onDragOver = ( event, index ) => {
		event.preventDefault();
		event.stopPropagation();
		setDropIndex( index );
		event.dataTransfer.dropEffect = 'move';
	};
	const onDrop = ( event, index ) => {
		event.preventDefault();
		event.stopPropagation();
		moveImage(
			Number.parseInt( event.dataTransfer.getData( 'text/plain' ), 10 ),
			index
		);
		finishDrag();
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Config', 'gutenberg-slick-gallery' ) }
					initialOpen
				>
					<TextControl
						label={ __( 'Height', 'gutenberg-slick-gallery' ) }
						value={ imagesHeight }
						onChange={ ( value ) =>
							onUpdateNumber( value, 'imagesHeight' )
						}
					/>
					<div className="wp-block-gutenberg-slick-gallery-image">
						<MediaUploadCheck fallback={ instructions }>
							<MediaUpload
								title={ __(
									'Gallery images',
									'gutenberg-slick-gallery'
								) }
								onSelect={ onUpdateImages }
								allowedTypes={ ALLOWED_MEDIA_TYPES }
								value={ imageIds }
								multiple
								gallery
								render={ ( { open } ) => (
									<Button
										variant="secondary"
										onClick={ open }
									>
										{ __(
											'Select images',
											'gutenberg-slick-gallery'
										) }
									</Button>
								) }
							/>
						</MediaUploadCheck>
					</div>
				</PanelBody>
				<PanelBody
					title={ __( 'Slick Config', 'gutenberg-slick-gallery' ) }
					initialOpen
				>
					<TextControl
						label={ __( 'Speed', 'gutenberg-slick-gallery' ) }
						value={ slickSpeed }
						onChange={ ( value ) =>
							onUpdateNumber( value, 'slickSpeed' )
						}
					/>
					<CheckboxControl
						label={ __( 'Autoplay', 'gutenberg-slick-gallery' ) }
						checked={ slickAutoplay }
						onChange={ ( value ) =>
							setAttributes( { slickAutoplay: value } )
						}
					/>
					<TextControl
						label={ __(
							'Autoplay Speed',
							'gutenberg-slick-gallery'
						) }
						value={ slickAutoplaySpeed }
						onChange={ ( value ) =>
							onUpdateNumber( value, 'slickAutoplaySpeed' )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps } onDragStart={ stopBlockDrag }>
				{ images.length ? (
					<>
						<p className="gutenberg-slick-gallery-editor__help">
							{ __(
								'Drag a handle or use the arrow buttons to reorder the images.',
								'gutenberg-slick-gallery'
							) }
						</p>
						<div className="gutenberg-slick-gallery-editor__grid">
							{ images.map( ( image, index ) => (
								<div
									key={ `image-${ image.id }` }
									className={ `gutenberg-slick-gallery-editor__item${
										draggedIndex === index
											? ' is-dragging'
											: ''
									}${
										dropIndex === index
											? ' is-drop-target'
											: ''
									}` }
									onDragOver={ ( event ) =>
										onDragOver( event, index )
									}
									onDrop={ ( event ) =>
										onDrop( event, index )
									}
								>
									<img
										src={ image.source_url }
										alt={ image.alt_text || '' }
									/>
									<div className="gutenberg-slick-gallery-editor__controls">
										<Button
											className="gutenberg-slick-gallery-editor__drag-handle"
											draggable
											onPointerDown={ stopBlockDrag }
											onMouseDown={ stopBlockDrag }
											onDragStart={ ( event ) =>
												onDragStart( event, index )
											}
											onDragEnd={ finishDrag }
											label={ sprintf(
												/* translators: %d: image position. */
												__(
													'Move image %d',
													'gutenberg-slick-gallery'
												),
												index + 1
											) }
										>
											<span aria-hidden="true">⋮⋮</span>
										</Button>
										<Button
											icon="arrow-left-alt2"
											label={ __(
												'Move left',
												'gutenberg-slick-gallery'
											) }
											disabled={ index === 0 }
											onClick={ () =>
												moveImage( index, index - 1 )
											}
										/>
										<Button
											icon="arrow-right-alt2"
											label={ __(
												'Move right',
												'gutenberg-slick-gallery'
											) }
											disabled={
												index === images.length - 1
											}
											onClick={ () =>
												moveImage( index, index + 1 )
											}
										/>
									</div>
								</div>
							) ) }
						</div>
					</>
				) : (
					<p className="gutenberg-slick-gallery-editor__empty">
						{ __(
							'Select images from the block settings.',
							'gutenberg-slick-gallery'
						) }
					</p>
				) }
			</div>
		</>
	);
}

export default compose(
	withSelect( ( select, props ) => {
		const { getMedia } = select( 'core' );
		const { imageIds } = props.attributes;
		return {
			images: _.isArray( imageIds )
				? _.compact( imageIds.map( ( id ) => getMedia( id ) ) )
				: [],
		};
	} )
)( ImageSelectorEdit );
