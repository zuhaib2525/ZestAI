# Design and interaction notes

## Creative direction

The site uses the existing ZestAI wordmark and CSS-built mark with a dark navy canvas, warm paper backgrounds and a restrained lime accent. Large, direct headings pair a clean sans serif with the existing editorial serif accent. Fine borders, small technical labels and ample spacing support a premium B2B feel.

The design uses no stock team photography, AI robot imagery, artificial brain illustrations or borrowed brand layouts. The homepage workflow visual and Zest Engine architecture diagram are original CSS and HTML compositions.

## Homepage story

The first viewport states the service-company category, names invoice reconciliation as the proposed first workflow, and shows inputs becoming reviewed deliverables. Following sections explain the operating gap, compare software, outsourcing and service delivery, describe the proposed finance focus, show the synthetic demo, outline a pilot, define measures and state the long-term ambition.

The visual diagram is illustrative. It does not show live processing or production technology.

## Interactive prototype

The invoice reconciliation sample uses static synthetic inputs and deterministic matching rules. The interface shows match statuses, reasons, exception paths, payment records, filters and a CSV report. All sample data and result counts are labeled synthetic. No model, customer dataset, external system or network request is used.

## Zest Engine diagram

The seven-layer diagram presents inputs, intelligence, execution, reliability, human review, improvement and outputs. Each layer is labeled planned, conceptual, a design principle or prototype. The page states that Zest Engine is not a production platform.

## Responsive behavior and motion

- Home and content heroes use CSS layouts that stack at mobile widths.
- The invoice review list, payment records and metric cards reflow for narrow screens.
- Buttons, links, forms and disclosure controls use native browser semantics and visible focus styling.
- The homepage no longer uses scroll-driven WebGL. The existing selected-organization gallery on the Work page retains its restrained CSS depth effect and reduced-motion support.

## Review limits

Playwright checks cover 390px mobile, 768px tablet and 1440px desktop layouts, overflow, navigation, the demo report download, contact fallback and consent controls. A screen-reader audit, Lighthouse/Core Web Vitals measurement, and a formal WCAG review have not been completed. No production performance score is claimed.
