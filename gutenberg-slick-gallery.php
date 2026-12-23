<?php
/**
 * Plugin Name:     Gutenberg Slick Gallery
 * Description:     Galery Carousel using Slick library
 * Version:         0.1.5
 * Requires at least: 5.8
 * Requires PHP:    7.4
 * Author:          Zooip
 * Update URI:      https://github.com/Zooip/gutenberg-slick-gallery
 * License:         GPL-2.0-or-later
 * License URI:     https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:     gutenberg-slick-gallery
 *
 * @package         create-block
 */

defined( 'ABSPATH' ) || exit;

/**
 * Updates come from the GitHub releases of this repository: the release workflow
 * attaches gutenberg-slick-gallery.zip to each v* tag. The header Update URI keeps
 * WordPress.org from offering a plugin with the same slug in its place.
 *
 * Disabled when WP_ENVIRONMENT_TYPE is "local": there the plugin folder is a Git
 * working copy, and an update would replace it with the release.
 */
if ( 'local' !== wp_get_environment_type() ) {
	require __DIR__ . '/lib/plugin-update-checker/plugin-update-checker.php';

	$gutenberg_slick_gallery_updates = YahnisElsts\PluginUpdateChecker\v6\PucFactory::buildUpdateChecker(
		'https://github.com/Zooip/gutenberg-slick-gallery/',
		__FILE__,
		'gutenberg-slick-gallery'
	);
	$gutenberg_slick_gallery_updates->getVcsApi()->enableReleaseAssets( '/^gutenberg-slick-gallery\.zip$/' );
	unset( $gutenberg_slick_gallery_updates );
}

/**
 * Registers all block assets so that they can be enqueued through the block editor
 * in the corresponding context.
 *
 * @see https://developer.wordpress.org/block-editor/tutorials/block-tutorial/applying-styles-with-stylesheets/
 */
function create_block_gutenberg_slick_gallery_block_init() {
	$dir = __DIR__;

	$script_editor_asset_path = "$dir/build/index.asset.php";
	if ( ! file_exists( $script_editor_asset_path ) ) {
		throw new Error(
			'You need to run `npm start` or `npm run build` for the "create-block/gutenberg-slick-gallery" block first.'
		);
	}
	$index_js     = 'build/index.js';
	$script_editor_asset = require( $script_editor_asset_path );
	wp_register_script(
		'create-block-gutenberg-slick-gallery-block-editor',
		plugins_url( $index_js, __FILE__ ),
		$script_editor_asset['dependencies'],
		$script_editor_asset['version']
	);
	wp_set_script_translations( 'create-block-gutenberg-slick-gallery-block-editor', 'gutenberg-slick-gallery' );

	$script_asset_path = "$dir/build/front.asset.php";
	if ( ! file_exists( $script_asset_path ) ) {
		throw new Error(
			'You need to run `npm start` or `npm run build` for the "create-block/gutenberg-slick-gallery" block first.'
		);
	}
	$front_js     = 'build/front.js';
	$script_editor_asset = require( $script_asset_path );
	wp_register_script(
		'create-block-gutenberg-slick-gallery-block-front',
		plugins_url( $front_js, __FILE__ ),
		$script_editor_asset['dependencies'],
		$script_editor_asset['version']
	);
	wp_set_script_translations( 'create-block-gutenberg-slick-gallery-block-front', 'gutenberg-slick-gallery' );


	$editor_css = 'build/index.css';
	wp_register_style(
		'create-block-gutenberg-slick-gallery-block-editor',
		plugins_url( $editor_css, __FILE__ ),
		array(),
		filemtime( "$dir/$editor_css" )
	);

	$style_css = 'build/style-index.css';
	wp_register_style(
		'create-block-gutenberg-slick-gallery-block',
		plugins_url( $style_css, __FILE__ ),
		array(),
		filemtime( "$dir/$style_css" )
	);

	register_block_type(
		'create-block/gutenberg-slick-gallery',
		array(
			'editor_script' => 'create-block-gutenberg-slick-gallery-block-editor',
			'editor_style'  => 'create-block-gutenberg-slick-gallery-block-editor',
			'script'        => 'create-block-gutenberg-slick-gallery-block-front',
			'style'         => 'create-block-gutenberg-slick-gallery-block',
		)
	);
}
add_action( 'init', 'create_block_gutenberg_slick_gallery_block_init' );
