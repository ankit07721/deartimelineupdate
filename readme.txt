=== Dear Timeline (Best Vertical & Horizontal Timeline) ===
Contributors: ankit07721
Tags: timeline, vertical timeline, horizontal timeline, history, roadmap, responsive
Requires at least: 5.6
Tested up to: 7.0
Requires PHP: 7.4
Stable tag: 1.3.1
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

A premium, responsive timeline plugin for WordPress with **three layout modes**: Horizontal (scroll-snap), Classic (zigzag), and Flat (modern cards). Centralized editor, batch event creation, scroll-snap navigation, and custom image dimension controls.

== Description ==

DearTimeline lets you create beautiful, responsive timelines with zero bloat. Unlike other plugins that ship heavy JS slider libraries (Slick.js, Owl Carousel), DearTimeline uses pure CSS techniques — **CSS Scroll Snap** for the horizontal layout and **CSS Flexbox/Grid** for vertical layouts — keeping your pages lightning-fast.

### Horizontal Timeline Layout (NEW)

`[deartimeline layout="horizontal"]`

A fully responsive, scrollable horizontal timeline that rivals premium competitors without their bloat. Built with:

*   **CSS Scroll Snap** — native browser scroll-snapping for butter-smooth card-by-card navigation. Swipe on mobile, scroll on desktop. Zero kilobytes of JavaScript.
*   **Left/Right Arrow Buttons** — lightweight Vanilla JS for desktop users. Smart button states: auto-disabled at the start/end of the track. Uses `requestAnimationFrame` throttling for zero layout thrashing.
*   **Premium Cards** — each event renders as a white rounded card with a gradient accent bar at the top, a calendar-style date box (month/day/year), event title, description, and optional featured image with hover zoom.
*   **Horizontal Spine** — a gradient line passes through color-coded dot markers (one per event). Each dot takes the event's custom color from the "Event Styling" meta box.
*   **Hidden Scrollbar** — the track stays clean and premium on all browsers. Overflow is handled by native scroll, not ugly third-party scrollbars.
*   **Mobile-First** — cards snap to 260px on mobile, 280px on desktop. Navigation buttons shrink fluidly.

The result: a performant, beautiful horizontal timeline that works on every device without weighing down your page.

### Vertical Layouts

For traditional timelines, choose between two polished vertical styles:

*   **Classic** `[deartimeline layout="classic"]` — calendar-box dates (month badge + day number) that alternate left and right around a central spine with square dot markers.
*   **Flat** `[deartimeline layout="flat"]` — modern side-by-side cards: image on the left, text card on the right, alternating in a zigzag pattern around a thin vertical spine. This layout includes scroll-reveal animations via IntersectionObserver.

Both vertical layouts feature year separator labels, configurable per-event background colors, and responsive mobile stacking (single-sided spine, content below).

### Why DearTimeline Plugin for WordPress?
Most timeline plugins clutter your workflow with the complex Block Editor or weigh down your pages with bloated scripts. DearTimeline provides a simplified, centralized "Event Styling" dashboard and uses lightweight, modern CSS techniques for butter-smooth performance on any device.

### Core Features (Explained)
*   **Horizontal Layout**: A sleek, scrollable horizontal timeline using native CSS Scroll Snap — no jQuery UI, no Slick.js, no bloat. Navigate with buttons or swipe. Each card gets a gradient accent bar, calendar-style date box, and a color-coded dot on the spine.
*   **Classic Vertical Layout**: Calendar-box style dates with zigzag alternation around a central spine. Clean, editorial look.
*   **Flat Vertical Layout**: Modern card-based layout with side-by-side image and text panels, automatic zigzag, and scroll-reveal animations.
*   **Centralized Workspace**: Say goodbye to the Block Editor. Manage titles, dates, descriptions, and images from a single, high-priority dashboard in your admin screen.
*   **Integrated Live Preview**: An embedded "Live Desktop Preview" appears directly below your editor, showing your changes instantly as you save.
*   **Frontend Batch Creation**: Use the unique "Add New Event" popup on your website to add multiple events at once using a repeater-style form.
*   **Precision Image Controls**: Every event image can have its own custom width and height, rendered with `object-fit: cover` to ensure professional cropping without distortion.
*   **Per-Event Color**: Each event supports a custom background (vertical layouts) or dot color (horizontal layout) for visual distinction.
*   **Scroll Reveal Animations**: Vertical timeline items fade and slide in as the user scrolls, powered by IntersectionObserver — choose from fade, flip, or zoom.

### Best Use Cases
*   **Company History**: showcase your brand's journey from day one to today — the horizontal layout is perfect for decades-long stories.
*   **Product Roadmaps**: Keep your customers informed about upcoming features and past milestones. The scroll-snap horizontal timeline makes roadmap browsing feel natural and fluid.
*   **Personal Portfolios**: Display your career progression or life story in a visually engaging way — choose horizontal for a modern, magazine-style layout or vertical for a classic timeline.
*   **Event Schedules**: Perfect for conferences or multi-day workshops. The horizontal layout lets attendees swipe through the agenda day by day.
*   **Horizontal Timelines**: Any content that benefits from a left-to-right narrative — annual reports, project phases, step-by-step guides.

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/deartimeline` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the 'Plugins' screen in WordPress.
3. Use the `[deartimeline]` shortcode in any page or post.

== Usage ==

### Basic Shortcode
`[deartimeline]` (displays Flat layout by default)

### Switching Layouts
- **Horizontal Layout**: `[deartimeline layout="horizontal"]` — scrollable cards on a horizontal spine, CSS Scroll Snap, left/right nav buttons.
- **Classic Layout**: `[deartimeline layout="classic"]` — calendar-box style dates with zigzag alternation.
- **Flat Layout**: `[deartimeline layout="flat"]` — modern side-by-side cards with image and text.

### Animations (Vertical layouts only)
Choose from professional entrance effects:
- `[deartimeline animation="fade-in"]` (Default)
- `[deartimeline animation="flip-up"]`
- `[deartimeline animation="zoom"]`

== Screenshots ==

1. The centralized Event Styling workspace.
2. The batch creation repeater form.
3. Live Desktop Preview inside the editor.
4. Horizontal timeline layout with arrow navigation and scroll-snap cards.

== Changelog ==

= 1.3.1 =
* New **Horizontal Layout**: `[deartimeline layout="horizontal"]` — a fully responsive, scroll-snap-powered horizontal timeline. Zero JS slider libraries: uses CSS Flexbox + native Scroll Snap for buttery-smooth mobile swiping and desktop arrow navigation.
* Horizontal cards feature a premium gradient accent bar, calendar-style date box (month/day/year), and per-event color-coded dot markers on a gradient spine line.
* Left/Right navigation buttons with smart disabled state (hidden at start/end of track), implemented in lightweight Vanilla JS with requestAnimationFrame throttling.
* Enhanced card design across all layouts: refined shadows, smoother hover transitions, and consistent min-height for visual balance.

= 1.3.0 =
* Complete flat layout overhaul: modern card-based UI with white cards, rounded corners, and subtle shadows.
* New CSS variables system for easy customization.
* Circular dot markers with indigo accent border instead of square nodes.
* Pill-shaped year separator labels.
* Soft gray central line (configurable).
* Responsive mobile layout: single-sided spine with stacked content.
* Scroll reveal animations via IntersectionObserver.
* Improved zigzag alternation with reliable flexbox ordering.

= 1.2.0 =
* Integrated Featured Image selector into the central meta box.
* Added custom Width and Height controls for event images.
* Added "Live Desktop Preview" directly to the Event Edit screen.
* Refactored frontend popup to support batch event creation.

= 1.1.0 =
* Improved zigzag layout with straight-line alignment.
* Standardized image heights (300px).
* Fixed text domain issues and compliance headers.

= 1.0.0 =
* Initial release.

== Frequently Asked Questions ==

= How do I use the shortcode? =
Simply add `[deartimeline]` to any page or post. By default, this will display all your published timeline events in the Flat layout.

= Can I change the layout? =
Yes! You can choose between three professional styles:
- **Horizontal**: `[deartimeline layout="horizontal"]` — scrollable card row with arrow navigation. Perfect for mobile-first, swipeable timelines.
- **Classic**: `[deartimeline layout="classic"]` — calendar-box style dates with zigzag alternation around a central spine.
- **Flat**: `[deartimeline layout="flat"]` — modern card-based layout with side-by-side image and text panels.

= Are there any animation options? =
For vertical layouts, use the `animation` parameter to pick your entrance effect:
- `[deartimeline animation="fade-in"]` (Subtle)
- `[deartimeline animation="flip-up"]` (Dynamic)
- `[deartimeline animation="zoom"]` (Engaging)

= How do I add multiple events at once? =
On the frontend of your site (when logged in as an admin), click the "Add New Event" button. Use the "+ Add Another Event" button in the popup to fill out multiple entries before hitting "Publish."

= Where do I set the image size? =
Inside the "Event Styling" box on the Edit screen, look for the "Image Width" and "Image Height" fields. You can use pixels (e.g., 300px) or percentages (e.g., 100%).

= How does the horizontal layout work without JavaScript? =
The horizontal timeline uses native CSS `scroll-snap-type: x mandatory` and `overflow-x: auto`. The scroll track works on any device without JavaScript — scroll with a trackpad, swipe on mobile, or use the arrow keys. The Vanilla JS layer (for left/right buttons) enhances but never replaces the core scroll experience.

== Upgrade Notice ==

= 1.3.1 =
New Horizontal Layout with CSS Scroll Snap. Zero JS slider libraries — pure CSS + lightweight Vanilla JS for arrow navigation. See changelog for full details.
