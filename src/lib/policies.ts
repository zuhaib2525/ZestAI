import type { PolicySection } from "@/components/policy-page";

export const privacySections: PolicySection[] = [
  { heading: "Who handles your information", paragraphs: ["Zest AI handles information submitted through this website to respond to enquiries, recruitment interest and support requests. For a privacy request, write to contact@zestai.in."] },
  { heading: "Information you submit", bullets: ["Enquiries: your name, work email, company, role, country, selected area of work and message.", "Careers: your name, email, role interest, experience summary and optional LinkedIn or portfolio link. The careers form does not accept resume uploads.", "Support: your name, email, request category, subject and description.", "Technical information used to protect the site, such as request metadata and anti-abuse signals."] },
  { heading: "How information is used", bullets: ["To respond to your enquiry or support request, or to consider your application.", "To protect the forms and website from spam, abuse and security issues.", "To operate and improve the website. Optional analytics and advertising tags run only when enabled in Cookie settings."] },
  { heading: "Form delivery and storage", paragraphs: ["Form details are validated on the server and, when delivery is enabled, sent to the relevant Zest AI inbox through the configured email provider. This website does not keep a submission database or accept file uploads. Email providers and inboxes may retain messages under their own settings and policies.", "If a form reports that it could not submit, the message has not been confirmed as delivered. Please contact the relevant address directly."] },
  { heading: "Service providers", paragraphs: ["The website may use its hosting provider, an email delivery service, managed rate limiting and bot protection to operate forms and protect the site. Google Tag Manager loads with storage denied by default so the container can receive consent updates. Depending on tags configured in the container, Google may receive limited cookieless signals before you choose. Analytics and advertising storage and full measurement activity follow your saved choice. Form contents are not sent to analytics or advertising tags."] },
  { heading: "Retention and requests", paragraphs: ["This website does not set a separate retention period for messages delivered to email inboxes. If you want to ask about or request deletion of a message, email contact@zestai.in. Careers questions can also be sent to careers@zestai.in."] },
  { heading: "Security", paragraphs: ["The site uses server-side form validation, request checks, abuse controls and security headers. These measures reduce common risks. No website can promise that transmission or storage is risk-free, so please do not send passwords, payment details or sensitive personal information through a general form."] },
  { heading: "Changes", paragraphs: ["This notice will be updated when the website’s forms, providers or data practices change. For questions about this notice, email contact@zestai.in."] },
];

export const careerPrivacySections: PolicySection[] = [
  { heading: "Recruitment contact", paragraphs: ["For questions about a careers submission or to request access to or deletion of your application details, email careers@zestai.in."] },
  { heading: "What the form collects", bullets: ["Name and email address.", "Role area and a short description of relevant experience.", "Optional LinkedIn and portfolio or GitHub links.", "Technical information needed to protect the form from abuse.", "The form does not accept resume or CV files."] },
  { heading: "How applications are handled", paragraphs: ["Application details are used to review your interest, contact you about relevant opportunities and protect the form from abuse. When delivery is enabled, the details are sent to the careers inbox through the configured email provider. The website does not maintain an applicant database."] },
  { heading: "Retention and access", paragraphs: ["Application messages may remain in the careers inbox and email provider under their retention settings. Access should be limited to people involved in hiring. To ask about your information or request deletion, contact careers@zestai.in."] },
  { heading: "Please keep applications relevant", paragraphs: ["Do not submit passwords, identity documents, financial information or other sensitive personal details through the careers form. Share a resume only if a Zest AI representative requests it through an agreed channel."] },
];

export const cookieSections: PolicySection[] = [
  { heading: "Your cookie choice", paragraphs: ["The site stores a first-party `zest_consent` preference for up to six months after you make a choice. It records whether optional analytics and advertising are enabled. Cookie settings in the footer lets you change that choice."] },
  { heading: "Optional analytics and advertising", paragraphs: ["Google Tag Manager loads with storage denied by default and receives updates from your saved choice. Depending on tags configured in the container, Google may receive limited cookieless signals before you choose. Google Analytics uses the site's configured measurement ID after you allow Analytics. Optional advertising activity follows your Advertising choice. You can reject both categories and continue to use the site and its forms. Form contents and contact details are not sent to these tags."] },
  { heading: "Changing your choice", paragraphs: ["Open Cookie settings in the footer to accept, reject or change optional categories. If you turn them off, the site updates Google consent signals and attempts to clear common Google measurement and advertising cookies."] },
  { heading: "Essential technical storage", paragraphs: ["The hosting provider and any enabled form protection may use technical storage needed to deliver pages and reduce abuse. Their behavior depends on the services configured for the live website."] },
];

export const termsSections: PolicySection[] = [
  { heading: "Using this website", paragraphs: ["This website introduces Zest AI and its AI, automation and engineering capabilities. By using it, you agree not to disrupt the site, attempt unauthorised access or submit unlawful, malicious or infringing material."] },
  { heading: "Enquiries and services", paragraphs: ["Information on the site is general and describes possible ways of working. Sending an enquiry or application does not create a services agreement. Project scope, fees, deliverables, data responsibilities and service levels are agreed separately in writing before work begins."] },
  { heading: "Intellectual property", paragraphs: ["Website text, design and original materials belong to their respective owners. Client and third-party names, logos and marks remain the property of their owners. Their appearance on this site does not transfer ownership of those marks."] },
  { heading: "Availability and updates", paragraphs: ["Website content and availability may change as services evolve. The site is provided for general information and is not a guarantee that a particular technology or approach will suit a specific business."] },
  { heading: "Questions", paragraphs: ["For questions about these website terms, contact contact@zestai.in. A separate signed agreement governs any services engagement."] },
];

export const dataProcessingSections: PolicySection[] = [
  { heading: "Website forms", bullets: ["Contact, careers and support details are validated on the server and, when delivery is enabled, sent to the relevant inbox through the configured email provider.", "The website does not maintain a submission database and does not accept files through these forms.", "The forms use request checks and configurable rate limiting. Bot protection may be enabled for additional abuse prevention.", "Google tags start with storage denied. Full analytics and advertising activity follows the visitor's consent choice; limited cookieless signals may be sent by configured tags before consent. Form values are not sent to analytics or advertising services."] },
  { heading: "When Zest AI works with a client", paragraphs: ["Data responsibilities for a client project depend on the systems, purposes and instructions involved. The parties should agree in writing on the data handled, access, providers, locations, retention, deletion and incident responsibilities before personal or confidential data is processed."] },
  { heading: "Contact", paragraphs: ["For a question about information submitted to this website, email contact@zestai.in."] },
];

export const securitySections: PolicySection[] = [
  { heading: "Report a security concern", paragraphs: ["Email security concerns to support@zestai.in with a brief description and the affected page. Do not include credentials, personal data or exploit payloads in the message. Please allow time for the team to review and respond."] },
  { heading: "Website safeguards", bullets: ["Server-side validation and controlled email delivery for public forms.", "Same-origin checks, request-size limits, honeypot handling and configurable rate limiting.", "Optional server-verified bot protection.", "A nonce-based Content Security Policy, HSTS in production, frame restrictions, content-type protection, referrer policy and a restricted browser permissions policy.", "No login area, file-upload endpoint, public submission database or client-side email API credential is included."] },
  { heading: "Responsible use", paragraphs: ["Do not attempt to disrupt, probe or gain unauthorised access to the website or its infrastructure. Zest AI reviews reports and may update this page as its security practices evolve."] },
];

export const accessibilitySections: PolicySection[] = [
  { heading: "Our approach", paragraphs: ["We aim to make this website usable across keyboard, screen reader, zoom and mobile experiences. The animated hero is decorative; the service information is also available as text and static content."] },
  { heading: "Report an access barrier", paragraphs: ["If something prevents you from using a page or form, email contact@zestai.in and describe the page, task and assistive technology involved. We use reports to prioritise improvements."] },
];
