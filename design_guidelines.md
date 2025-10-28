# Orbyte Studio - Design Guidelines

## Design Approach
**Reference-Based with Creative Innovation**: Drawing inspiration from Linear's refined typography and Stripe's professional restraint, combined with Awwwards-winning agency boldness. This is a creative agency - the design itself must demonstrate exceptional craft.

## Layout Strategy

**Hero Section (80vh)**: 
Asymmetric split-screen layout - NOT centered. Left 60% features bold, oversized typography with company name and tagline. Right 40% contains a dynamic, animated grid of service icons/SVG illustrations that subtly morph and float. Include a primary CTA with blur backdrop and secondary "View Work" link.

**Viewport & Spacing**:
- Use Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24, 32 for consistency
- Section padding: py-24 on desktop, py-16 on mobile
- Container: max-w-7xl for full sections, max-w-6xl for content-focused
- Never force 100vh on content sections - let content breathe naturally

## Typography Hierarchy

**Primary Font**: Inter or Satoshi (clean, modern sans-serif via Google Fonts)
**Accent Font**: Space Grotesk for headings (distinctive character)

- H1: text-6xl md:text-8xl font-bold (hero only)
- H2: text-4xl md:text-6xl font-bold (section headers)
- H3: text-2xl md:text-3xl font-semibold (subsections)
- Body: text-base md:text-lg leading-relaxed
- Small: text-sm (captions, labels)

## Core Sections

**Services Showcase** (3-column on desktop, 1 on mobile):
Each service card features animated SVG icon, service name, description, and "Learn More" link. Cards expand on hover with subtle scale and glow effects. Grid layout: grid-cols-1 md:grid-cols-3 gap-8.

**Portfolio Gallery**:
Asymmetric masonry layout (NOT uniform grid) using 2-3 column mixed heights on desktop. Each project card shows thumbnail, client name, category tags. Click reveals full case study. Include filter tabs above gallery (All, Marketing, Development, Video).

**Process/Capabilities Section**:
Horizontal timeline on desktop showing 4-step process. Each step includes number, title, description, and animated SVG illustration. Scrolls horizontally on mobile.

**Client Logos/Testimonials** (2-column split):
Left: rotating carousel of client logos with infinite scroll animation
Right: Featured testimonial with quote, client photo, name, company. Swap to stacked on mobile.

**Stats Counter**:
4-column grid showcasing animated numbers: Projects Completed, Clients Served, Years Experience, Team Members. Numbers count up on scroll into view with Framer Motion.

**Contact Section**:
2-column layout - Left: contact form with modern floating labels. Right: office info, email, social links, and embedded map placeholder or office photo. Full-width on mobile.

## Component Library

**Navigation**: 
Fixed header with logo left, menu items center (Services, Work, About, Contact), CTA button right. Hamburger menu on mobile with full-screen overlay navigation.

**Buttons**:
- Primary: Rounded-lg px-8 py-4 with blur backdrop when over images
- Secondary: Border-2 rounded-lg px-6 py-3 outline style
- Text links: Underline decoration with hover width animation

**Cards**:
Rounded-2xl with subtle shadow-lg, border-2 border-neutral-200/50. Padding p-8 to p-12.

**Form Inputs**:
Floating label design with rounded-lg border-2, focus:ring-4 effect. Consistent height h-12 for inputs.

## Animation Strategy

**Purposeful, Not Excessive**:
- Hero: Subtle parallax on scroll, floating SVG elements with stagger animation
- Section reveals: Fade-up with stagger on scroll (Framer Motion viewport triggers)
- Service cards: Scale 1.02 on hover with glow
- Portfolio items: Smooth thumbnail zoom on hover
- Stats: Count-up animation when in viewport
- Page transitions: Smooth fade between sections, no jarring effects

## Images & Icons

**Icons**: Heroicons via CDN for consistency. Use outline style for primary UI, solid for accents.

**Images**:
- Hero: NO large image - focus on typography and animated SVG grid
- Portfolio: Project thumbnails (placeholder with aspect-ratio-16/9 or 4/3)
- About/Team: Team photo or office environment (if applicable)
- Testimonials: Client headshots (rounded-full, 96x96px)

**SVG Illustrations**: 
Custom animated service icons for Marketing (megaphone), Development (code brackets), Video (play/camera). Implement with Framer Motion path animations.

## Multi-Column Guidelines

- Hero: Asymmetric split (60/40)
- Services: 3 columns desktop, stack mobile
- Portfolio: Masonry 2-3 mixed columns
- Testimonials: 2-column split
- Stats: 4 columns desktop, 2 mobile
- Footer: 4-column grid (Company, Services, Resources, Contact)

## Footer

Comprehensive 4-column layout with newsletter signup bar spanning full width above. Include company description, service links, quick links (Privacy, Terms), contact info, social icons. Copyright and credits at bottom.

**Principle**: Every section demonstrates exceptional craft - this is a creative agency's calling card. Bold typography, strategic whitespace, purposeful animation, and asymmetric layouts create distinction.