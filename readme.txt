=== Gutenberg Slick Gallery ===
Contributors:      Zooip
Tags:              block, gallery, carousel, slick
Requires at least: 5.8
Tested up to:      7.2
Stable tag:        0.1.5
Requires PHP:      7.4
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

Gallery carousel block for the block editor, built on the Slick library.

== Description ==

Adds a "Gutenberg Slick Gallery" block: pick images from the media library, reorder them, and show them as a Slick carousel. Height, transition speed, autoplay and autoplay speed are set per block.

== Installation ==

1. Download gutenberg-slick-gallery.zip from the latest release: https://github.com/Zooip/gutenberg-slick-gallery/releases/latest
2. In WordPress, go to Plugins > Add New > Upload Plugin, and upload the zip.
3. Activate the plugin.

Later versions appear in Dashboard > Updates, like any other plugin. Auto-updates can be enabled from the Plugins screen.

== Changelog ==

= 0.1.5 =
* Updates now come from the GitHub releases of Zooip/gutenberg-slick-gallery, through Plugin Update Checker 6.0 (disabled when WP_ENVIRONMENT_TYPE is "local").
* Add the Update URI header, so WordPress.org never offers another plugin with the same slug.
* Build: minimist 1.2.8 (CVE-2021-44906, build tooling only).

= 0.1.4 =
* Security: only read autoplay, autoplaySpeed and speed from the block's data attributes, and ignore data-slick (XSS through Slick's HTML options).

= 0.1.3 =
* Fill the left side of variable-width carousels on large screens.

= 0.1.2 =
* Remove carousel pagination dots and their reserved bottom spacing.
* Make the carousel span the full viewport on large screens.

= 0.1.1 =
* Improve compatibility with recent WordPress block editors.
* Add a dedicated drag handle and accessible controls for reordering gallery images.

= 0.1.0 =
* Release
