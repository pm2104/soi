export type LegalIcon =
  | "scale"
  | "shield"
  | "cookie"
  | "alert"
  | "receipt"
  | "file";

export interface LegalSection {
  number: number;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: string;
  title: string;
  icon: LegalIcon;
  description: string;
  effectiveDate: string;
  governingLaw: string;
  sections: LegalSection[];
}

/* =========================================================
   PRIVACY POLICY
========================================================= */

export const privacyPolicy: LegalDocument = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  icon: "shield",

  description:
    "This Privacy Policy explains how SUPERVISORS OF INDIA (SOI) collects, uses, stores, protects, and otherwise processes information when you access or use the SOI Platform.",

  effectiveDate: "30 July 2026",
  governingLaw: "Laws of India",

  sections: [
    {
      number: 1,
      title: "About SUPERVISORS OF INDIA (SOI)",
      paragraphs: [
        "SUPERVISORS OF INDIA (SOI) is a private digital marketplace and intermediary platform operating through soiglobal.in. SOI connects Clients, project owners, contractors, developers, businesses, and other users with construction professionals including site supervisors, civil engineers, architects, interior designers, project managers, quantity surveyors, MEP engineers, 3D visualizers, and related professionals.",
        "SOI is not a contractor, employer, construction company, staffing agency, or government platform. This Privacy Policy applies to information processed through the Website, user accounts, professional profiles, forms, communications, and other services made available through the Platform.",
      ],
    },

    {
      number: 2,
      title: "Information We Collect",
      paragraphs: [
        "We may collect information that you provide directly when you create an account, register as a professional, contact us, submit a project requirement, communicate with another user, or otherwise interact with the Platform.",
      ],
      bullets: [
        "Name, email address, phone number, profile photo, and account information.",
        "Professional information such as profession, skills, experience, location, qualifications, portfolio information, and professional description.",
        "Project information, requirements, messages, enquiries, and other information submitted through the Platform.",
        "Information submitted for verification, KYC, or professional approval where applicable.",
        "Payment and transaction-related information where paid services are introduced or used.",
        "Technical information such as IP address, browser type, device information, operating system, approximate location, pages visited, and usage information.",
        "Cookies and similar technologies used to operate, secure, analyse, and improve the Platform.",
      ],
    },

    {
      number: 3,
      title: "How We Use Information",
      paragraphs: [
        "SOI may use information for operating and improving the Platform, creating and maintaining accounts, facilitating connections between users, verifying professionals, responding to enquiries, preventing fraud or misuse, maintaining security, communicating with users, complying with applicable law, and enforcing our policies.",
      ],
      bullets: [
        "To create and manage user accounts.",
        "To display approved professional information to users of the marketplace.",
        "To facilitate enquiries and communications between Clients and Professionals.",
        "To verify information submitted by Professionals.",
        "To provide customer support and respond to requests.",
        "To maintain Platform security and detect fraudulent or abusive activity.",
        "To improve features, usability, performance, and service quality.",
        "To send service-related communications and, where permitted, promotional communications.",
        "To comply with legal, regulatory, court, or governmental requirements.",
      ],
    },

    {
      number: 4,
      title: "Professional Profiles and Public Information",
      paragraphs: [
        "Professionals who register on SOI may choose or be required to provide professional information for marketplace participation. Once a professional profile is approved and made available through the Platform, certain information may be visible publicly, including the professional's name, professional type, location, experience, skills, profile photo, and other information intended for marketplace discovery.",
        "Professionals should not submit confidential, unnecessary, or sensitive personal information in publicly visible profile fields.",
      ],
    },

    {
      number: 5,
      title: "Authentication and Google Sign-In",
      paragraphs: [
        "SOI may provide account authentication through third-party identity providers such as Google. When you use a third-party authentication service, certain account information may be provided to SOI by that provider in accordance with the provider's applicable policies and your account settings.",
        "SOI does not receive or store your third-party account password merely because you use a third-party sign-in mechanism.",
      ],
    },

    {
      number: 6,
      title: "Cookies and Similar Technologies",
      paragraphs: [
        "SOI may use cookies, local storage, analytics technologies, authentication technologies, and similar mechanisms to keep users signed in, remember preferences, maintain security, understand Platform usage, and improve performance.",
        "For additional information, please refer to the SOI Cookie Policy.",
      ],
    },

    {
      number: 7,
      title: "Sharing of Information",
      paragraphs: [
        "SOI does not sell personal information as a standalone data product. Information may nevertheless be shared where necessary to operate the Platform, provide requested services, facilitate user-to-user interactions, process payments, provide hosting or technology services, prevent fraud, comply with law, or protect SOI and its users.",
      ],
      bullets: [
        "With other users where information is intentionally made available through the Platform.",
        "With service providers that help operate hosting, authentication, communications, analytics, security, or payment functions.",
        "With professional advisers, auditors, or legal representatives where reasonably necessary.",
        "With governmental authorities or law-enforcement agencies where required by applicable law or valid legal process.",
        "In connection with a merger, acquisition, restructuring, financing, or transfer of business assets, subject to applicable law.",
      ],
    },

    {
      number: 8,
      title: "Data Security",
      paragraphs: [
        "SOI uses reasonable technical and organisational measures designed to protect information against unauthorised access, loss, misuse, alteration, or disclosure. However, no internet transmission or electronic storage system can be guaranteed to be completely secure.",
        "Users are responsible for protecting their account credentials and should notify SOI promptly if they believe their account has been compromised.",
      ],
    },

    {
      number: 9,
      title: "Data Retention",
      paragraphs: [
        "SOI retains information for as long as reasonably necessary to provide services, maintain accounts and records, meet legal and regulatory requirements, resolve disputes, enforce agreements, prevent fraud, and protect legitimate business interests.",
        "When information is no longer reasonably required, SOI may delete, anonymise, or securely dispose of it, subject to applicable retention requirements.",
      ],
    },

    {
      number: 10,
      title: "Your Rights and Requests",
      paragraphs: [
        "Depending on applicable law and the user's circumstances, users may have rights relating to access, correction, updating, withdrawal of consent where applicable, deletion, grievance redressal, or other rights concerning personal data.",
        "Requests may be submitted to info@soiglobal.in. SOI may need to verify the identity and authority of the requester before processing certain requests.",
      ],
    },

    {
      number: 11,
      title: "Children",
      paragraphs: [
        "The Platform is intended for persons who are legally capable of entering into applicable agreements. SOI does not knowingly seek to collect personal information from children in violation of applicable law.",
        "If you believe a child has provided personal information to SOI improperly, please contact us so that appropriate action can be considered.",
      ],
    },

    {
      number: 12,
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "SOI may update this Privacy Policy from time to time to reflect changes in the Platform, technology, business practices, or applicable law. The revised version will be published on this page with an updated effective date where appropriate.",
      ],
    },

    {
      number: 13,
      title: "Contact and Grievance Redressal",
      paragraphs: [
        "For privacy-related questions, requests, or grievances, please contact SOI at info@soiglobal.in.",
        "SOI will review legitimate requests and respond in accordance with applicable law and its internal grievance procedures.",
      ],
    },
  ],
};

/* =========================================================
   TERMS OF SERVICE
========================================================= */

export const termsOfService: LegalDocument = {
  slug: "terms-of-service",
  title: "Terms & Conditions",
  icon: "scale",

  description:
    "Please read these Terms carefully before using the SOI Platform. By registering or using our services, you agree to be legally bound by these Terms.",

  effectiveDate: "30 July 2026",
  governingLaw: "Laws of India",

  sections: [
    {
      number: 1,
      title: "About SUPERVISORS OF INDIA (SOI)",
      paragraphs: [
        "SUPERVISORS OF INDIA (SOI) is a private digital marketplace and intermediary platform operating at soiglobal.in (the Website or Platform). SOI connects Clients, including project owners, contractors, developers, and businesses, with Construction Professionals such as site supervisors, civil engineers, architects, interior designers, project managers, quantity surveyors, MEP engineers, 3D visualizers, and other construction-related professionals across India.",
        "SOI operates as an intermediary platform and does not itself undertake construction work or supply labour. SOI is not a contractor, employer, recruitment agency, construction company, labour contractor, staffing firm, or government platform.",
      ],
    },

    {
      number: 2,
      title: "Acceptance of Terms",
      paragraphs: [
        "By accessing, registering on, or using the SOI Platform, you unconditionally agree to be legally bound by these Terms and Conditions, together with the Privacy Policy, Cookie Policy, Disclaimer, and Refund & Cancellation Policy published on the Website.",
        "These Terms constitute an agreement between you and SOI under applicable Indian law. If you do not agree with these Terms, you must immediately discontinue use of the Platform.",
        "Your continued use of the Platform following publication of revised Terms constitutes acceptance of the revised Terms to the extent permitted by law.",
      ],
    },

    {
      number: 3,
      title: "Eligibility",
      paragraphs: [
        "To register on or use the SOI Platform, you represent and warrant that:",
      ],
      bullets: [
        "You are at least 18 years of age or are a duly authorised representative of a legal entity.",
        "You are legally competent to enter into applicable agreements.",
        "All information provided by you is accurate, current, complete, and not misleading.",
        "Your use of the Platform does not violate applicable law, regulation, court order, or third-party rights.",
        "You have not previously been suspended or banned from the Platform.",
      ],
    },

    {
      number: 4,
      title: "User Accounts",
      paragraphs: [
        "Certain Platform features require registration. You are responsible for maintaining the confidentiality of your account credentials and for all activity conducted through your account.",
        "You must promptly notify SOI if you suspect unauthorised access to your account. SOI may suspend or restrict accounts where necessary to protect the Platform, users, or third parties.",
      ],
    },

    {
      number: 5,
      title: "Types of Users",
      paragraphs: [
        "The Platform may be used by Clients seeking construction-related professionals and by Professionals offering construction-related skills and services.",
        "Users must accurately represent their role, qualifications, experience, business identity, and other material information.",
      ],
    },

    {
      number: 6,
      title: "Professional Registration and Profile",
      paragraphs: [
        "Professionals may create profiles containing information about their professional background, skills, experience, location, qualifications, portfolio, and services.",
        "SOI may review submitted information and may approve, reject, suspend, or request clarification regarding a professional profile. Approval does not constitute a guarantee, certification, employment relationship, or warranty by SOI regarding the Professional.",
        "Professionals are solely responsible for ensuring that information submitted to SOI remains accurate and current.",
      ],
    },

    {
      number: 7,
      title: "Client Responsibilities",
      paragraphs: [
        "Clients are responsible for evaluating Professionals independently before entering into any engagement. Clients should verify qualifications, experience, availability, pricing, references, documents, and suitability for their particular project.",
        "Clients are responsible for providing accurate project information and for complying with applicable construction, safety, planning, labour, taxation, contractual, and other legal requirements.",
      ],
    },

    {
      number: 8,
      title: "SOI's Role as Intermediary — Limited Liability",
      paragraphs: [
        "SOI provides a technology platform intended to facilitate discovery and communication between users. SOI does not control the acts, omissions, qualifications, representations, pricing, availability, conduct, or performance of independent users.",
        "Where applicable, SOI intends to operate within the intermediary framework recognised under Indian law and will comply with applicable due-diligence and lawful-request requirements.",
        "All engagements, agreements, payments, and project arrangements between Clients and Professionals are entered into by those parties directly unless SOI expressly states otherwise.",
      ],
    },

    {
      number: 9,
      title: "KYC Verification",
      paragraphs: [
        "SOI may request documents or information for identity, professional, business, or other verification purposes. Verification may include review of identity documents, professional credentials, contact information, experience, or other information reasonably required for Platform safety.",
        "A verified or approved status does not guarantee future performance, professional competence, honesty, availability, or suitability for any particular project.",
      ],
    },

    {
      number: 10,
      title: "Membership and Platform Services",
      paragraphs: [
        "SOI may provide free and paid Platform features. Features, pricing, availability, membership benefits, limits, and eligibility may be changed from time to time.",
        "Where a paid service is offered, applicable charges and conditions will be presented to the user before purchase to the extent required by law.",
      ],
    },

    {
      number: 11,
      title: "Payments",
      paragraphs: [
        "Where SOI offers paid services, payments may be processed through third-party payment providers. Users agree to provide accurate billing information and comply with applicable payment-provider terms.",
        "Unless expressly stated otherwise, SOI does not control payment processing systems operated by third parties and cannot guarantee uninterrupted availability of third-party payment services.",
      ],
    },

    {
      number: 12,
      title: "User Content",
      paragraphs: [
        "Users may submit profile information, photographs, documents, project descriptions, messages, reviews, portfolio materials, and other content.",
        "By submitting content, you represent that you have the necessary rights to submit it and that the content does not violate law or third-party rights.",
        "You grant SOI a non-exclusive, limited licence to host, store, reproduce, display, format, and distribute submitted content as reasonably necessary to operate and promote the Platform, subject to applicable law and your account settings.",
      ],
    },

    {
      number: 13,
      title: "Prohibited Activities",
      paragraphs: [
        "Users must not use the Platform for unlawful, fraudulent, abusive, deceptive, or harmful purposes.",
      ],
      bullets: [
        "Providing false or misleading professional or project information.",
        "Impersonating another person, business, or organisation.",
        "Uploading malware or attempting to compromise Platform security.",
        "Using the Platform for spam, harassment, threats, or unlawful solicitation.",
        "Attempting to access another user's account or private information.",
        "Using the Platform to facilitate unlawful construction, labour, financial, or other activities.",
        "Scraping or systematically extracting Platform data without written permission.",
        "Circumventing Platform security, access controls, or usage restrictions.",
      ],
    },

    {
      number: 14,
      title: "Intellectual Property",
      paragraphs: [
        "The SOI name, logo, branding, Website design, software, graphics, text, interface, and other Platform materials are owned by or licensed to SOI and are protected by applicable intellectual property laws.",
        "Users may not copy, reproduce, modify, distribute, sell, reverse engineer, or commercially exploit SOI intellectual property without prior written permission.",
      ],
    },

    {
      number: 15,
      title: "Third-Party Links and Services",
      paragraphs: [
        "The Platform may contain links to third-party websites, services, payment providers, authentication providers, maps, analytics services, or other resources.",
        "SOI does not control third-party services and is not responsible for their content, availability, policies, security, or practices. Users should review the applicable third-party terms and policies.",
      ],
    },

    {
      number: 16,
      title: "Indemnification",
      paragraphs: [
        "To the extent permitted by applicable law, users agree to indemnify and hold harmless SOI, its owners, directors, officers, employees, contractors, and service providers from claims, losses, liabilities, damages, costs, and expenses arising from the user's unlawful conduct, breach of these Terms, violation of third-party rights, or misuse of the Platform.",
      ],
    },

    {
      number: 17,
      title: "Limitation of Liability",
      paragraphs: [
        "To the maximum extent permitted by applicable law, SOI shall not be liable for indirect, incidental, consequential, special, exemplary, or punitive damages arising from use of the Platform.",
        "SOI does not guarantee the availability, accuracy, completeness, suitability, quality, safety, or performance of any Professional, Client, project, service, or user-generated information.",
        "Nothing in these Terms excludes liability that cannot lawfully be excluded under applicable law.",
      ],
    },

    {
      number: 18,
      title: "Disclaimer of Warranties",
      paragraphs: [
        "The Platform is provided on an as-available and as-is basis to the extent permitted by law. SOI does not warrant that the Platform will always operate without interruption, error, delay, security vulnerabilities, or technical defects.",
        "Information on the Platform is provided for marketplace and informational purposes and should not be treated as professional legal, engineering, architectural, financial, construction, or other specialist advice unless expressly provided by a qualified professional independently engaged by the user.",
      ],
    },

    {
      number: 19,
      title: "Suspension and Termination",
      paragraphs: [
        "SOI may suspend, restrict, or terminate access where reasonably necessary because of a violation of these Terms, suspected fraud or abuse, security concerns, legal requirements, repeated complaints, or other legitimate Platform-protection reasons.",
        "Users may stop using the Platform at any time. Certain provisions concerning intellectual property, liability, indemnification, disputes, and accrued obligations may continue after termination.",
      ],
    },

    {
      number: 20,
      title: "Force Majeure",
      paragraphs: [
        "SOI shall not be responsible for delay or failure caused by events beyond its reasonable control, including natural disasters, war, civil unrest, government action, power or telecommunications failures, cyber incidents, infrastructure failures, epidemics, or failures of third-party service providers.",
      ],
    },

    {
      number: 21,
      title: "Grievance Redressal",
      paragraphs: [
        "Users may submit complaints, concerns, or grievances relating to the Platform to info@soiglobal.in. SOI will review complaints and take reasonable action in accordance with applicable law and its internal procedures.",
      ],
    },

    {
      number: 22,
      title: "Privacy",
      paragraphs: [
        "SOI processes personal information in accordance with its Privacy Policy and applicable Indian data-protection requirements. By using the Platform, users acknowledge that information may be processed as described in the Privacy Policy.",
      ],
    },

    {
      number: 23,
      title: "Severability",
      paragraphs: [
        "If any provision of these Terms is determined to be invalid, unlawful, or unenforceable, that provision shall be interpreted or modified to the minimum extent necessary to make it enforceable, and the remaining provisions shall continue in effect.",
      ],
    },

    {
      number: 24,
      title: "Waiver",
      paragraphs: [
        "A failure or delay by SOI in exercising any right under these Terms shall not constitute a waiver of that right. Any waiver must be expressly made in writing.",
      ],
    },

    {
      number: 25,
      title: "Changes to These Terms",
      paragraphs: [
        "SOI may update these Terms from time to time. Updated Terms will be published on the Website and may include a revised effective date.",
        "Users should periodically review the Terms. Continued use of the Platform after an update may constitute acceptance of the revised Terms to the extent permitted by law.",
      ],
    },

    {
      number: 26,
      title: "Governing Law and Dispute Resolution",
      paragraphs: [
        "These Terms are governed by the laws of India.",
        "The parties will attempt in good faith to resolve disputes through communication and reasonable negotiation before pursuing formal proceedings. Subject to applicable law, disputes shall be subject to the jurisdiction of the competent courts in India.",
      ],
    },

    {
      number: 27,
      title: "Entire Agreement",
      paragraphs: [
        "These Terms, together with the Privacy Policy, Cookie Policy, Disclaimer, Refund & Cancellation Policy, and other policies expressly incorporated into them, constitute the agreement between the user and SOI concerning use of the Platform, except where a separate written agreement expressly applies.",
      ],
    },

    {
      number: 28,
      title: "Contact",
      paragraphs: [
        "For questions regarding these Terms, please contact:",
        "SUPERVISORS OF INDIA (SOI)",
        "Email: info@soiglobal.in",
        "Website: soiglobal.in",
      ],
    },

    {
      number: 29,
      title: "Important Disclaimer — No Government Affiliation",
      paragraphs: [
        "SUPERVISORS OF INDIA (SOI) is a private commercial platform. SOI is not owned, operated, endorsed, sponsored, authorised, or affiliated with the Government of India, any State Government, municipal authority, public-sector undertaking, statutory authority, or government department unless expressly stated in writing.",
        "Any reference to Indian laws, regulations, government authorities, professional categories, or regulatory requirements on the Platform is for informational and compliance purposes and does not imply government affiliation or endorsement.",
      ],
    },
  ],
};

/* =========================================================
   COOKIE POLICY
========================================================= */

export const cookiePolicy: LegalDocument = {
  slug: "cookie-policy",
  title: "Cookie Policy",
  icon: "cookie",

  description:
    "This Cookie Policy explains how SOI uses cookies and similar technologies to operate, secure, analyse, and improve the Platform.",

  effectiveDate: "30 July 2026",
  governingLaw: "Laws of India",

  sections: [
    {
      number: 1,
      title: "What Are Cookies?",
      paragraphs: [
        "Cookies are small files or pieces of information stored on your device when you visit a website. They allow websites to remember information about your visit and can help provide a consistent and secure experience.",
      ],
    },

    {
      number: 2,
      title: "How SOI Uses Cookies",
      paragraphs: [
        "SOI may use cookies, local storage, session technologies, pixels, and similar technologies for authentication, security, preferences, analytics, performance, and other legitimate Platform purposes.",
      ],
    },

    {
      number: 3,
      title: "Essential Cookies",
      paragraphs: [
        "Essential technologies are required for certain Platform functions to work. These may include login sessions, authentication, security controls, fraud prevention, and basic site functionality.",
        "Disabling these technologies may cause certain features of the Platform to stop working correctly.",
      ],
    },

    {
      number: 4,
      title: "Preference and Functional Technologies",
      paragraphs: [
        "These technologies may remember preferences and settings so that the Platform can provide a more consistent user experience.",
      ],
    },

    {
      number: 5,
      title: "Analytics",
      paragraphs: [
        "SOI may use analytics technologies to understand how users interact with the Platform, identify technical problems, measure performance, and improve website usability.",
        "Analytics information may include pages visited, approximate usage patterns, device information, browser information, and technical events.",
      ],
    },

    {
      number: 6,
      title: "Third-Party Technologies",
      paragraphs: [
        "Certain third-party services used by SOI, such as authentication, hosting, analytics, payment, security, or embedded services, may use their own cookies or similar technologies.",
        "Those services operate according to their respective privacy policies and terms.",
      ],
    },

    {
      number: 7,
      title: "Managing Cookies",
      paragraphs: [
        "Most browsers allow users to view, block, delete, or restrict cookies through browser settings. You may also use available device or browser privacy controls.",
        "Blocking essential cookies may affect login, security, or other Platform functions.",
      ],
    },

    {
      number: 8,
      title: "Changes to This Cookie Policy",
      paragraphs: [
        "SOI may update this Cookie Policy when its technologies, services, or legal requirements change. The updated policy will be published on this page.",
      ],
    },

    {
      number: 9,
      title: "Contact",
      paragraphs: [
        "If you have questions regarding cookies or similar technologies used by SOI, contact info@soiglobal.in.",
      ],
    },
  ],
};

/* =========================================================
   DISCLAIMER
========================================================= */

export const disclaimer: LegalDocument = {
  slug: "disclaimer",
  title: "Disclaimer",
  icon: "alert",

  description:
    "This Disclaimer explains the nature of the SOI Platform, the role of SOI as an intermediary, and important limitations concerning information, professionals, projects, and third-party services.",

  effectiveDate: "30 July 2026",
  governingLaw: "Laws of India",

  sections: [
    {
      number: 1,
      title: "Private Platform",
      paragraphs: [
        "SUPERVISORS OF INDIA (SOI) is a privately owned and operated digital marketplace. SOI is not a government website, government department, public authority, statutory body, or government employment platform.",
      ],
    },

    {
      number: 2,
      title: "Intermediary Marketplace",
      paragraphs: [
        "SOI provides a technology platform that facilitates discovery and communication between Clients and independent construction professionals.",
        "SOI does not itself undertake construction projects, employ professionals for Client projects, supply labour, or act as the contractor for work arranged between users.",
      ],
    },

    {
      number: 3,
      title: "No Guarantee of Professional Performance",
      paragraphs: [
        "A professional profile, approval status, verification status, review, rating, experience statement, portfolio, or other information displayed on the Platform does not constitute a guarantee by SOI that a Professional will perform work satisfactorily or meet a particular standard.",
        "Clients are responsible for independently evaluating and selecting Professionals.",
      ],
    },

    {
      number: 4,
      title: "No Professional Advice by SOI",
      paragraphs: [
        "Information published by SOI is intended for general informational and marketplace purposes. SOI does not provide legal, architectural, engineering, construction, financial, taxation, or other professional advice merely by operating the Platform.",
        "Users should obtain independent advice from appropriately qualified professionals where required.",
      ],
    },

    {
      number: 5,
      title: "User-Generated Information",
      paragraphs: [
        "Professional profiles, project descriptions, messages, reviews, portfolio information, and other content may be submitted by users. SOI does not guarantee that all user-generated information is accurate, complete, current, or suitable for a particular purpose.",
      ],
    },

    {
      number: 6,
      title: "Project and Contractual Relationships",
      paragraphs: [
        "Contracts, quotations, scopes of work, fees, timelines, deliverables, warranties, payment terms, safety obligations, and other project arrangements are matters between the Client and Professional unless SOI expressly agrees otherwise in writing.",
        "Users should document their arrangements through appropriate written agreements.",
      ],
    },

    {
      number: 7,
      title: "Third-Party Services",
      paragraphs: [
        "The Platform may rely on or link to third-party services including authentication, payment processing, maps, communications, analytics, hosting, and other technology providers. SOI is not responsible for the independent acts, policies, availability, or security of those third parties.",
      ],
    },

    {
      number: 8,
      title: "Availability and Accuracy",
      paragraphs: [
        "SOI attempts to keep Platform information useful and current but does not guarantee that the Website will always be available, error-free, complete, current, or free from technical interruptions.",
      ],
    },

    {
      number: 9,
      title: "No Government Affiliation",
      paragraphs: [
        "SOI is not affiliated with, endorsed by, sponsored by, or operated by the Government of India or any State Government, municipal body, statutory authority, or government department unless expressly stated in writing.",
      ],
    },

    {
      number: 10,
      title: "Limitation of Responsibility",
      paragraphs: [
        "To the maximum extent permitted by applicable law, SOI is not responsible for losses arising solely from the acts, omissions, representations, conduct, performance, negligence, or contractual disputes of users or third parties.",
        "Nothing in this Disclaimer excludes any liability that cannot lawfully be excluded.",
      ],
    },

    {
      number: 11,
      title: "Changes to This Disclaimer",
      paragraphs: [
        "SOI may update this Disclaimer when the Platform, business model, legal requirements, or services change. The latest version published on the Website will apply from its stated effective date.",
      ],
    },

    {
      number: 12,
      title: "Contact",
      paragraphs: [
        "For questions regarding this Disclaimer, contact SOI at info@soiglobal.in.",
      ],
    },
  ],
};

/* =========================================================
   REFUND & CANCELLATION
========================================================= */

export const refundCancellation: LegalDocument = {
  slug: "refund-cancellation",
  title: "Refund & Cancellation",
  icon: "receipt",

  description:
    "This Refund & Cancellation Policy explains the general rules applicable to cancellations, refunds, paid Platform services, and transaction-related requests on SOI.",

  effectiveDate: "30 July 2026",
  governingLaw: "Laws of India",

  sections: [
    {
      number: 1,
      title: "Scope of This Policy",
      paragraphs: [
        "This Refund & Cancellation Policy applies to paid services offered directly by SOI through the Platform unless a specific service page, order confirmation, written agreement, or applicable law provides different terms.",
        "Transactions between Clients and Professionals are generally independent arrangements between those parties unless SOI expressly processes the transaction as a payment service.",
      ],
    },

    {
      number: 2,
      title: "Free Platform Services",
      paragraphs: [
        "There is no monetary refund for free services because no payment is collected for those services. Users may discontinue use of free Platform features at any time, subject to account and data-retention requirements.",
      ],
    },

    {
      number: 3,
      title: "Paid Platform Services",
      paragraphs: [
        "Where SOI offers a paid membership, listing, promotional service, subscription, lead service, verification service, or other paid feature, the applicable price and service conditions will be presented before purchase.",
        "Specific cancellation or refund terms displayed at the time of purchase may apply in addition to this general policy.",
      ],
    },

    {
      number: 4,
      title: "Cancellation by User",
      paragraphs: [
        "A user may request cancellation of an eligible paid service by contacting SOI at info@soiglobal.in or through the cancellation mechanism provided with the relevant service.",
        "Cancellation does not automatically create a right to a refund. Eligibility depends on the service purchased, the stage of service delivery, applicable published terms, and applicable law.",
      ],
    },

    {
      number: 5,
      title: "Refund Eligibility",
      paragraphs: [
        "Where a refund is legally required or expressly offered by SOI's applicable service terms, SOI will process the eligible refund using the payment method or account information reasonably available for the original transaction.",
        "Refund eligibility may depend on whether the relevant service has already been substantially delivered, consumed, activated, or used.",
      ],
    },

    {
      number: 6,
      title: "Non-Refundable Services",
      paragraphs: [
        "Unless otherwise required by applicable law or expressly stated at purchase, certain services may be non-refundable once they have been activated, delivered, consumed, or materially performed.",
        "Examples may include completed verification services, promotional placements already delivered, consumed digital services, or services specifically identified as non-refundable before purchase.",
      ],
    },

    {
      number: 7,
      title: "Duplicate or Incorrect Payments",
      paragraphs: [
        "If you believe that you have been charged twice or that an incorrect amount was charged, contact info@soiglobal.in with the relevant transaction details. SOI may request additional information to verify the transaction.",
      ],
    },

    {
      number: 8,
      title: "Payment Processor Issues",
      paragraphs: [
        "Payments may be processed through third-party payment providers. If a payment is reversed, declined, delayed, duplicated, or otherwise affected by the payment provider, SOI may coordinate with the provider where reasonably necessary.",
      ],
    },

    {
      number: 9,
      title: "Client-Professional Transactions",
      paragraphs: [
        "SOI is generally not a party to contracts between Clients and Professionals. Disputes concerning professional fees, project cancellations, work quality, delays, scope changes, or refunds owed by one user to another should ordinarily be addressed between the contracting parties.",
        "SOI may assist with Platform-related complaints where appropriate but does not guarantee recovery of amounts owed between users.",
      ],
    },

    {
      number: 10,
      title: "Fraudulent or Abusive Transactions",
      paragraphs: [
        "SOI may suspend, cancel, reverse, or refuse transactions where it reasonably suspects fraud, misuse, payment abuse, unlawful activity, account compromise, or violation of Platform policies, subject to applicable law.",
      ],
    },

    {
      number: 11,
      title: "Processing Time",
      paragraphs: [
        "Approved refunds will generally be initiated within a reasonable processing period. The time required for the refund to appear in the user's bank account, card account, or payment instrument may depend on the relevant payment provider and financial institution.",
      ],
    },

    {
      number: 12,
      title: "Changes to This Policy",
      paragraphs: [
        "SOI may update this policy when its services, payment processes, or legal requirements change. The version published on the Website will state the applicable effective date.",
      ],
    },

    {
      number: 13,
      title: "Contact",
      paragraphs: [
        "For refund, cancellation, or payment-related queries, contact:",
        "Email: info@soiglobal.in",
        "Please include your registered email address and relevant transaction details so that SOI can investigate the request.",
      ],
    },
  ],
};

/* =========================================================
   EXPORT MAP
========================================================= */

export const LEGAL_DOCUMENTS = {
  "privacy-policy": privacyPolicy,
  "terms-of-service": termsOfService,
  "cookie-policy": cookiePolicy,
  disclaimer,
  "refund-cancellation": refundCancellation,
} as const;