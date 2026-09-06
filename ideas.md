# Design direction

## Three stylistic approaches

### Theme Name: Editorial Systems
Very brief intro: A quiet, publication-like interface where project evidence, technical diagrams, and clear hierarchy do the visual work. It treats the portfolio as a field guide to building AI systems rather than as a personal brand billboard.
Probability: 0.07

### Theme Name: Monochrome Instrument
Very brief intro: A high-contrast black-and-white interface with compact data labels, sharp rules, and a utilitarian control-panel rhythm. It would make the work feel rigorous and operational.
Probability: 0.03

### Theme Name: Field Notes
Very brief intro: A warmer research-notebook direction using off-white surfaces, annotated margins, and soft blue marks to make the site feel exploratory and human without becoming informal.
Probability: 0.09

## Selected approach: Editorial Systems

### Design Movement
Contemporary Swiss editorial design translated into a digital research portfolio: asymmetric compositions, precise typographic hierarchy, visible structure, generous margins, and diagrams that explain instead of decorate.

### Core Principles
1. Proof before personality: the work and its evidence lead every section.
2. Quiet precision: color, motion, and ornament remain subordinate to comprehension.
3. Asymmetric rhythm: layouts alternate between text, diagrams, metadata, and whitespace so the site never collapses into a generic card grid.
4. Honest scope: claims, metrics, and technologies appear only when grounded in the source repositories.

### Color Philosophy
Cool white and graphite create an editorial paper-and-ink base. Slate blue is used as a signal color for systems, active states, links, and evidence markers; it is deliberately muted so it feels dependable rather than futuristic. Dark mode becomes a separate charcoal surface system with tuned off-white text and softened blue accents instead of a simple inversion.

### Layout Paradigm
Use a narrow reading rail paired with wide evidence bands. Homepage sections should place labels and metadata in a left column, narrative in the center, and purpose-built project visuals or technical artifacts in a right or alternating column. Detail pages should read like compact technical essays, not dashboards.

### Signature Elements
1. Blue evidence ticks and vertical rules that mark validated signals.
2. Editorial project numbers set large and lightly behind the content.
3. Purpose-built system diagrams with thin charcoal lines and one muted blue decision point.

### Interaction Philosophy
Interactions should clarify state and invite exploration without turning the interface into a toy. Links shift color and underline with a short snap; project rows reveal a little more structure on hover; theme toggling is instant and accessible. No decorative scroll theatrics.

### Animation
Use 160–240ms transitions with an ease-out curve. Reveal section content through opacity and a short upward transform only when reduced motion is not requested. Hover states should move at most a few pixels and never change layout. Buttons should compress slightly on active press. Avoid looped motion except for a very subtle hero signal line.

### Typography System
Use Aptos as the primary readable sans-serif. Use a Satoshi-style display stack (`Satoshi`, `Aptos Display`, `Aptos`, system sans-serif) for large headings and project names, with tighter tracking and restrained weight. Use `ui-monospace` only for metadata, routes, technologies, and small evidence labels. Headings should be compact and editorial; body copy should remain comfortably wide with generous line height.

### Brand Essence
Sanjay Aanand is an AI + software engineer for teams that need systems to be understood, evaluated, and shipped—not just demoed. Personality: precise, curious, grounded.

### Brand Voice
Headlines are direct and specific. CTAs invite inspection rather than hype. Microcopy acknowledges uncertainty and limits. Example lines: “Build the system. Find the failure.” and “See the evidence behind the interface.”

### Wordmark & Logo
Use the Sanjay mark as a geometric open-square symbol with a single blue node, paired with the name in a custom-tracked wordmark treatment rather than a default logo lockup.

### Signature Brand Color
Slate Blue `#54708c` — a calm signal color that belongs to the evidence layer of the brand.

## Style Decisions

- Use the generated editorial grid and project diagram assets only where they clarify project concepts; keep the visual system sparse.
- Prefer CSS and SVG structure for small UI diagrams and use generated visuals for larger featured project surfaces.
- Keep the typography close to Aptos/Satoshi, with a local fallback stack so the site remains readable if external font loading is unavailable.

## Style Decisions

- Evidence diagrams must always include a thin charcoal structure, one muted slate-blue decision or validation point, and at least one explanatory annotation so they read as technical artifacts rather than decorative panels.
- The Sanjay wordmark uses a custom-tracked treatment paired with the open-square mark and a single slate-blue node; the header name should not read like default bold navigation text.
- Slate Blue `#54708c` belongs primarily to the evidence layer: validation ticks, active links, decision points, key numerals, and primary inspection CTAs.
- Generated visual assets are used as low-opacity evidence textures behind the deterministic diagrams so the prominent visual surfaces have both authored structure and project-specific texture.
