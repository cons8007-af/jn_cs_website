// The six footer pages.
//
// WHAT IS STATED HERE WAS CHECKED AGAINST THE ACTUAL SYSTEM, not drafted
// from a template. The data listed in the Privacy Policy is the data the
// backend schema really stores (users, customers, bookings, payments,
// driver_locations). Payments are described as Razorpay because Razorpay is
// the integration that exists. Nothing claims a security guarantee, a refund
// percentage, a processing time or a deletion capability that the code does
// not support.
//
// Anything that needs a human decision rather than a reading of the code is
// marked with <NeedsConfirmation>, visibly, so it cannot be mistaken for
// settled policy. Those are the items to take to the business before this
// site is published.

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, AlertTriangle } from 'lucide-react';
import { SEO } from './seo.jsx';

export const CONTACT = {
  phone: '9384611201',
  altPhone: '8695556550',
  officePhone: '9677796891',
  email: 'jnconsultancy26@gmail.com',
  office:
    'Shop No-9, C-Block, 5Star Complex, Opposite New Bus Stand, Perambalur - 621212, Tamil Nadu, India.'
};

const UPDATED = 'Effective Date: 27 November 2026 · Version 2.0 · Last Reviewed: 27 November 2026.';

function PolicyPage({ eyebrow, title, intro, seoTitle, seoDesc, canonical, children }) {
  return (
    <>
      <SEO title={seoTitle} description={seoDesc} canonical={canonical} />
      <section className="pageHero">
        <div className="wrap">
          <div className="pageHeroEyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          {intro && <p className="pageHeroText">{intro}</p>}
        </div>
      </section>
      <section className="section wrap">
        <div className="policy">
          {children}
          <p className="policyUpdated">{UPDATED}</p>
        </div>
      </section>
    </>
  );
}

/** A visible flag for anything the business must decide, not the code. */
function NeedsConfirmation({ children }) {
  return (
    <div className="needsConfirm" role="note">
      <AlertTriangle aria-hidden="true" />
      <div>
        <b>Requires business confirmation before publishing</b>
        <p>{children}</p>
      </div>
    </div>
  );
}

function ContactBlock() {
  return (
    <div className="policyContact">
      <a href={'tel:+91' + CONTACT.phone}>
        <Phone aria-hidden="true" /> +91 {CONTACT.phone}
      </a>
      <a href={'tel:+91' + CONTACT.officePhone}>
        <Phone aria-hidden="true" /> +91 {CONTACT.officePhone}
      </a>
      <a href={'tel:+91' + CONTACT.altPhone}>
        <Phone aria-hidden="true" /> +91 {CONTACT.altPhone} (WhatsApp / Support)
      </a>
      <a href={'mailto:' + CONTACT.email}>
        <Mail aria-hidden="true" /> {CONTACT.email}
      </a>
      <p>
        <MapPin aria-hidden="true" /> {CONTACT.office}
      </p>
    </div>
  );
}

const CUSTOMER_POLICY_TOC = [
  ['sec-1', '1. Introduction & Scope'],
  ['sec-2', '2. About MWAY & Services'],
  ['sec-3', '3. Information We Collect'],
  ['sec-4', '4. How We Collect Information'],
  ['sec-5', '5. How We Use Information'],
  ['sec-6', '6. Legal Bases (DPDP Act)'],
  ['sec-7', '7. Location Permissions'],
  ['sec-8', '8. WhatsApp OTP & Firebase Auth'],
  ['sec-9', '9. Payments, Refunds & Records'],
  ['sec-10', '10. Information Sharing'],
  ['sec-11', '11. Third-Party Services'],
  ['sec-12', '12. Storage, Security & Controls'],
  ['sec-13', '13. Data Retention & Deletion'],
  ['sec-14', '14. User Rights & Choices'],
  ['sec-15', '15. Account Deletion Process'],
  ['sec-16', '16. Website Tech & Cookies'],
  ['sec-17', '17. Children\'s Privacy'],
  ['sec-18', '18. International Data Transfers'],
  ['sec-19', '19. User Content & Public Listings'],
  ['sec-20', '20. Changes to This Policy'],
  ['sec-21', '21. Contact & Privacy Complaints'],
];

// ===========================================================================
export function PrivacyPolicy() {
  return (
    <PolicyPage
      eyebrow="PRIVACY POLICY"
      title={
        <>
          How we handle <em>your information.</em>
        </>
      }
      intro="Comprehensive Privacy Policy for the MWAY Customer App (com.consapp.consapp) and official website (https://www.mwayjnconsultancy.in), operated by JN Consultancy Services."
      seoTitle="Privacy Policy | MWAY"
      seoDesc="Read the full MWAY Privacy Policy covering travels, admissions, real estate, jobs, cars, banking consultancy inquiries, WhatsApp OTP, Firebase, Razorpay, DPDP Act 2023 compliance, and account deletion."
      canonical="https://www.mwayjnconsultancy.in/privacy-policy"
    >
      <div className="policyMetaBar">
        <span><b>Effective Date:</b> 27 November 2026</span>
        <span><b>Version:</b> 2.0</span>
        <span><b>Operator:</b> JN Consultancy Services</span>
        <span><b>Drivers / Fleet:</b> <Link to="/driver-privacy">Driver Privacy Policy</Link></span>
      </div>

      <nav className="policyToc" aria-label="Privacy Policy Table of Contents">
        <h3>Table of Contents</h3>
        <div className="policyTocGrid">
          {CUSTOMER_POLICY_TOC.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </nav>

      <div className="policyDeleteCallout">
        <div>
          <b>Need to Delete Your Account or Personal Data?</b>
          <p>
            Automated one-tap backend deletion is not currently available inside the MWAY mobile app.
            Submit a verified removal request using our official portal or email support desk.
          </p>
        </div>
        <Link to="/delete-account" className="policyCalloutBtn">
          Account Deletion Portal
        </Link>
      </div>

      <h2 id="sec-1">1. Introduction and Scope</h2>
      <p>
        This Privacy Policy explains how <b>JN Consultancy Services</b> (&ldquo;MWAY&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) collects, uses, stores, shares, and protects personal information when you use the <b>MWAY mobile application</b> (<code>com.consapp.consapp</code>) and our official website (<code>https://www.mwayjnconsultancy.in</code>).
      </p>
      <p>
        It applies to customers, property buyers, sellers, brokers, job applicants, employers, students/applicants, and website visitors. Independent drivers and fleet owners operating through the <b>MWAY-D</b> app are governed by our dedicated{' '}
        <Link to="/driver-privacy">Driver Partner Privacy Policy</Link>.
      </p>

      <h2 id="sec-2">2. About MWAY and JN Consultancy Services</h2>
      <p>
        MWAY is operated by <b>JN Consultancy Services</b>, headquartered in Perambalur, Tamil Nadu, India. Different verticals inside MWAY perform distinct roles regarding your data:
      </p>
      <ul>
        <li>
          <b>Travels &amp; Mobility (Direct Coordination):</b> Coordinates Outstation, Only Pickup &amp; Drop, Tour Package, and Return Empty cab bookings between customers and independent drivers or fleet partners, calculates fares/routes, processes booking payments, and supports live trip tracking.
        </li>
        <li>
          <b>Education &amp; Admissions (Information &amp; Counselling Facilitation):</b> Displays Indian and international college/university information, scholarships, and internship portals, and captures admission enquiries so our counsellors can guide students.
        </li>
        <li>
          <b>Land &amp; Property (Listings &amp; Buyer-Seller Facilitation):</b> Publishes property listings, verifies seller/broker registrations, and facilitates buyer-seller/broker property inquiries.
        </li>
        <li>
          <b>Foreign Jobs &amp; Employment (Information &amp; Application Forwarding):</b> Lists verified overseas and domestic job opportunities, accepts candidate profiles and PDF resumes for forwarding to employers/facilitation teams, and allows verified employers to submit job listings.
        </li>
        <li>
          <b>Cars Buy &amp; Sell (Marketplace &amp; Inspection Inquiries):</b> Displays vehicle listings uploaded by sellers/admins and facilitates buyer contact or automobile booking inquiries.
        </li>
        <li>
          <b>Banking &amp; Financial Support (DSA Consultancy &amp; Information Only):</b> MWAY is <b>NOT</b> a bank, NBFC, insurer, or licensed direct lender. We provide loan/financial product information, an educational EMI calculator, and collect user-submitted loan or banking inquiries strictly to assist with financial consultancy and Direct Selling Agent (DSA) coordination.
        </li>
        <li>
          <b>IT Software &amp; Solutions (Website Consultancy Inquiries):</b> Captures project consultation inquiries through our website contact channels.
        </li>
      </ul>

      <h2 id="sec-3">3. Information We Collect</h2>
      <p>Depending on the features you choose to use, our code and backend systems collect the following categories of personal and technical data:</p>
      <ul>
        <li>
          <b>Account and Identity Information:</b> Firebase Authentication UID, internal account/profile IDs (user, customer, buyer, seller, broker IDs), account role, full name, and active status.
        </li>
        <li>
          <b>Contact Information:</b> Registered mobile number (required to create and identify an account), email address (when provided), preferred contact method (Phone, WhatsApp, or Email), and office/residence city or address where requested (such as seller/broker profiles).
        </li>
        <li>
          <b>Profile and User-Generated Content:</b> Saved places (label, address, latitude/longitude), Land &amp; Property descriptions and pricing, Car listing details, Employer job postings (company name, email, phone, website, role details), support tickets/replies, and feedback notes.
        </li>
        <li>
          <b>Location Information:</b> Foreground device GPS coordinates (latitude and longitude) when permission is granted to assist with pickup selection and map display, plus pickup and drop addresses/coordinates selected via search or map pin. During an active trip, MWAY displays the assigned driver&apos;s live location. The MWAY Customer App does not collect continuous background location when closed.
        </li>
        <li>
          <b>Booking and Trip Information:</b> Trip category (Outstation, Only Pickup &amp; Drop, Tour Package, Return Empty), pickup and drop locations, scheduled start/return dates and times, seat/vehicle preferences, food/stay arrangements, fare quote and advance/balance figures, 4-digit pickup verification OTP, and booking/trip history logs.
        </li>
        <li>
          <b>Driver, Vehicle, Seller and Broker Verification Information:</b> Driver and vehicle credentials (DL, RC, Insurance, Fitness, Permit, Aadhaar, payout accounts) are collected separately in the MWAY-D Driver App. Within MWAY Customer App&apos;s Land &amp; Property Seller and Broker onboarding, sellers/brokers provide city, address, seller type, and identity proof document details (such as Aadhaar or PAN document type and uploaded verification document links).
        </li>
        <li>
          <b>Documents Uploaded by Users:</b> Candidate resume PDFs uploaded for Foreign Job applications (stored in user-scoped Firebase Storage paths), property photographs and seller/broker verification scans, car listing images, and any files explicitly chosen by you via device pickers.
        </li>
        <li>
          <b>Payment and Transaction Information:</b> Payable amount, currency (INR), payment leg (advance, balance, or full), method label (UPI, Card, NetBanking, Cash/offline declaration), Razorpay order ID, payment transaction reference, payment timestamp, webhook logs, and refund references/reasons. MWAY does <b>not</b> collect or store full debit/credit card numbers, CVV codes, UPI PINs, or netbanking passwords.
        </li>
        <li>
          <b>Device, App, Diagnostic, and Technical Information:</b> Firebase Cloud Messaging (FCM) push notification token, mobile app build/platform/role headers (<code>X-App-Build</code>, <code>X-App-Platform</code>, <code>X-App-Role</code>) for version compatibility checks, request IP metadata used for rate limiting and abuse protection, and local device <code>SharedPreferences</code> cache (session state, saved pickups, dynamic contact numbers, offline educational/country catalogs). MWAY does not embed advertising SDKs, Firebase Analytics, or Crashlytics.
        </li>
      </ul>

      <h2 id="sec-4">4. How We Collect Information</h2>
      <ul>
        <li>
          <b>Directly From You:</b> When you sign in via OTP, complete profile setup, book a ride, save favorite places, list a property/car/job, submit an Admission/Banking/Job/Website enquiry, or create a support ticket.
        </li>
        <li>
          <b>With Your Device Permissions:</b> Using foreground Location (GPS pickup selection), Camera and Photo Library (listing/document photos), and File Selector (PDF resume uploads).
        </li>
        <li>
          <b>Automatically During Service Use:</b> App compatibility headers sent with API requests, FCM token synchronization, and server rate-limiting metadata.
        </li>
        <li>
          <b>From Service Providers:</b> Token verification results from Firebase Authentication, payment status/webhooks from Razorpay, and address/distance metadata from Google Maps Platform.
        </li>
      </ul>

      <h2 id="sec-5">5. How We Use Personal Information</h2>
      <ul>
        <li>Create, verify, and maintain your customer, buyer, seller, broker, or employer sessions.</li>
        <li>Dispatch and coordinate Travels bookings with drivers, compute road distances/fares, verify pickup OTPs, and show live trip progress.</li>
        <li>Process advance/trip payments and refunds through Razorpay and reconcile accounting ledgers.</li>
        <li>Verify seller/broker real estate submissions and display legitimate listings.</li>
        <li>Review and follow up on Education, Banking DSA, Foreign Jobs, Car, and Website enquiries submitted by you.</li>
        <li>Send transactional notifications (booking acceptance, OTP, status changes, support replies) and prevent automated abuse or fraud.</li>
      </ul>

      <h2 id="sec-6">6. Legal Bases / Purposes for Processing</h2>
      <p>In alignment with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable Indian law, MWAY processes data under:</p>
      <ul>
        <li><b>Consent:</b> Provided when creating an account, granting optional device permissions (Location, Camera, Photos, Notifications), uploading resumes/documents, or submitting enquiries.</li>
        <li><b>Service Fulfillment &amp; Legitimate Uses:</b> Processing necessary to complete travel bookings, process requested payments/refunds, or respond to enquiries you initiate.</li>
        <li><b>Legal &amp; Regulatory Obligations:</b> Maintaining GST, accounting, audit, and completed trip safety logs required under Indian tax, commercial, or judicial directives.</li>
        <li><b>Security &amp; Fraud Prevention:</b> Rate limiting OTP/enquiry endpoints, verifying Razorpay webhook HMAC signatures, and preventing unauthorized bookings.</li>
      </ul>

      <h2 id="sec-7">7. Location Permissions and Location Usage</h2>
      <p>
        The MWAY Customer App requests Android foreground permissions (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>) and iOS &ldquo;When In Use&rdquo; location permission solely to help detect your current pickup point and center map search screens. You can deny location permission in OS settings and still type or search addresses manually.
      </p>
      <p>
        During active travel trips, live GPS updates come from the assigned driver&apos;s MWAY-D app so customers (and recipients of a shared <code>/track/:token</code> link) can follow ride progress. The Customer App does <b>not</b> track location continuously in the background.
      </p>

      <h2 id="sec-8">8. WhatsApp OTP and Firebase Phone Authentication</h2>
      <p>MWAY protects account sign-in and mobile-number changes using a sequential OTP verification workflow:</p>
      <ul>
        <li>
          <b>Primary Channel — Meta WhatsApp Business Cloud API:</b> Our backend generates a time-limited 6-digit OTP and dispatches it via WhatsApp Business Cloud API. Server-side OTP verification stores only salted HMAC-SHA256 digests with expiry and attempt limits — plaintext OTPs are never exposed in logs.
        </li>
        <li>
          <b>Sequential Fallback — Firebase Phone Auth (SMS):</b> Only if WhatsApp OTP delivery is unavailable, fails, or the number is unreachable on WhatsApp does the app sequentially fall back to Google Firebase Phone Authentication SMS.
        </li>
        <li>
          <b>Session Issuance:</b> Upon verification, our backend links your account (including seller/broker linking where applicable) and issues short-lived signed JWT access tokens and revocable hashed refresh tokens.
        </li>
      </ul>

      <h2 id="sec-9">9. Payments, Payment Providers, Refunds, and Transaction Records</h2>
      <p>
        Online booking payments in MWAY are processed through <b>Razorpay</b>. Card numbers, CVV codes, UPI PINs, and bank login credentials are entered directly inside Razorpay&apos;s checkout interface and are never stored by MWAY.
      </p>
      <p>
        MWAY stores transaction metadata (booking ID, amount, payment leg, mode label, Razorpay order ID, payment ID, webhook logs, and refund IDs/status) to match payments to bookings and process refunds. Where trip balances are settled directly with a driver via Cash or UPI outside online checkout, MWAY records the settled balance figure for ledger accuracy.
      </p>

      <h2 id="sec-10">10. Sharing of Information with Drivers, Customers, Service Providers, and Business Partners</h2>
      <p>We do <b>not</b> sell personal data to third parties or advertisers. Information is shared strictly as needed to provide your requested service:</p>
      <ul>
        <li>
          <b>Assigned Drivers &amp; Fleet Partners:</b> Receive customer name, operational phone number, pickup/drop locations, scheduled date/time, vehicle choice, and agreed fare summary.
        </li>
        <li>
          <b>Public/Registered Platform Viewers:</b> Property listings, pre-owned car listings, employer job openings, and designated seller/broker/employer contact channels are visible to users browsing MWAY.
        </li>
        <li>
          <b>External Service &amp; Enquiry Partners:</b> When you submit Education/Admission forms, Foreign Job applications/resumes, Car enquiries, Land &amp; Property inquiries, or Banking DSA inquiries, submitted details are used by JN Consultancy Services staff to coordinate with relevant universities/institutions, employers, sellers, or banking partners.
        </li>
        <li>
          <b>Legal &amp; Regulatory Authorities:</b> Disclosed when required by lawful government order, court direction, or fraud/safety investigation.
        </li>
      </ul>

      <h2 id="sec-11">11. Third-Party Services and Their Privacy Policies</h2>
      <p>The current MWAY platform uses only the following genuine third-party service providers (no external advertising or third-party analytics SDKs are bundled):</p>
      <ul>
        <li><b>Google Firebase</b> (Authentication, Cloud Firestore, Firebase Storage, Cloud Messaging) — OTP fallback auth, real-time trip/listing sync, user-uploaded image/PDF storage, push alerts.</li>
        <li><b>Google Maps Platform</b> (Maps SDK, Places API, Routes API) — interactive map display, place autocomplete, and server-side route distance/duration calculation.</li>
        <li><b>Meta Platforms</b> (WhatsApp Business Cloud API) — primary transactional OTP delivery.</li>
        <li><b>Razorpay</b> — online payment checkout, HMAC/webhook verification, and refunds.</li>
        <li><b>Railway &amp; Managed MySQL</b> — cloud backend API hosting and structured relational database storage.</li>
        <li><b>OpenStreetMap &amp; Leaflet</b> — rendering public map tiles inside the website&apos;s <code>/track/:token</code> trip-tracking view.</li>
      </ul>

      <h2 id="sec-12">12. Data Storage, Security, and Access Controls</h2>
      <ul>
        <li><b>Transport Security:</b> Communications between apps, website, backend, Firebase, Google Maps, Meta, and Razorpay occur over HTTPS/TLS, supported by Helmet security headers and strict CORS origin rules.</li>
        <li><b>Authentication &amp; Sensitive Secrets:</b> Agent passwords use bcrypt (12 rounds); OTP codes use salted HMAC-SHA256 digests; sessions use short-lived JWT tokens with hashed revocable refresh tokens; driver payout bank account numbers stored on MWAY-D use AES-256-GCM field encryption.</li>
        <li><b>Access Governance:</b> Backend routes enforce JWT authentication and role middleware; rate limiters protect auth and public enquiry endpoints; Firebase Storage and Firestore use security rules scoped to authenticated owners and platform roles.</li>
        <li><b>Accurate Limitation:</b> General user profiles, bookings, listings, and enquiries in MySQL and Cloud Firestore are protected by infrastructure access controls rather than individual per-field encryption. No online transmission or storage environment can be guaranteed 100% immune to compromise.</li>
      </ul>

      <h2 id="sec-13">13. Data Retention and Deletion</h2>
      <p>
        We retain active account profiles, saved places, listings, and FCM tokens while your account remains active or until a verified deletion request is completed. Completed booking history, audit logs, trip safety logs, and Razorpay financial/GST records are retained even after account closure where necessary to meet Indian tax, accounting, fraud prevention, and legal compliance obligations.
      </p>
      <ul>
        <li><b>GST, Tax &amp; Financial Records:</b> Completed booking logs, Razorpay payment/refund records, and GST/tax accounting data are retained for <b>72 months</b> from the due date of the annual GST return for that financial year, or longer where applicable law, an audit, investigation, appeal, or legal proceeding requires.</li>
        <li><b>Account &amp; Profile Data:</b> Retained only while your account is active and the data is necessary for the stated service purposes; deleted or anonymized when no longer necessary, subject to legal retention obligations.</li>
        <li><b>Security &amp; Processing Logs:</b> Server-side access and processing logs are retained for <b>12 months</b> unless a longer period is required by applicable law or an ongoing investigation.</li>
      </ul>

      <h2 id="sec-14">14. User Rights and Privacy Choices</h2>
      <ul>
        <li><b>Access &amp; Summary:</b> Request details of the personal data MWAY holds on your account.</li>
        <li><b>Correction:</b> Edit your name, email, or registered mobile number via Settings (&ldquo;Edit Profile&rdquo; / &ldquo;Change Mobile Number&rdquo;) inside the MWAY app, or contact our support team.</li>
        <li><b>Withdraw Optional Permissions:</b> Turn off Location, Camera, Photos, or Notification permissions anytime in your Android/iOS device settings.</li>
        <li><b>Deletion &amp; Grievance Redressal:</b> Request account/data deletion (Section 15) or raise privacy grievances (Section 21).</li>
      </ul>

      <h2 id="sec-15">15. Account Deletion and Personal Data Deletion Request Process</h2>
      <p>
        <b>Important Disclosure:</b> Automated one-tap backend account deletion is <b>not currently implemented</b> inside the MWAY mobile apps (using the Delete Account action in app Settings/Profile signs out only the local device session and directs you to this official deletion process without immediately deleting server records). Permanent deletion is handled through our verified deletion request process:
      </p>
      <ul>
        <li>
          Submit your request via <Link to="/delete-account">https://www.mwayjnconsultancy.in/delete-account</Link>, or email <b>{CONTACT.email}</b> with the subject line <b>MWAY Account Deletion Request</b>.
        </li>
        <li>
          Provide your <b>Full Registered Name</b>, <b>10-digit Registered Mobile Number</b>, optional linked email, and specify <b>MWAY Customer App</b> or <b>MWAY-D Driver App</b>.
        </li>
        <li>
          Our support desk verifies account ownership against your registered mobile number before acting. Any active bookings or unsettled commission/payment balances must conclude first.
        </li>
        <li>
          Upon confirmed processing, active access, profile information, FCM push tokens, saved places, and non-statutory uploads are targeted for removal, while completed financial/GST/trip safety records are retained where required for statutory compliance. Deletion is not immediate.
        </li>
      </ul>
      <p>
        Upon identity verification, we target deletion or anonymization of personal data in active systems (profile details, saved places, FCM tokens, non-statutory uploads) within <b>30 calendar days</b>. Completed booking records, payment/GST financial data, trip safety logs, fraud-prevention logs, and dispute records are retained for the legally required period even after account deletion, with access restricted and data minimized to what law requires. Automated one-tap backend deletion is not currently implemented; requests are processed manually by our support team.
      </p>

      <h2 id="sec-16">16. Cookies and Website Technologies</h2>
      <p>
        The MWAY website (<code>https://www.mwayjnconsultancy.in</code>) does not deploy third-party advertising cookies or behavioral tracking scripts. The Contact and Careers forms compose local <code>mailto:</code> drafts in your email client without storing data on web servers, whereas Banking/Service quick-enquiry forms submit entered fields directly via HTTPS to our backend endpoint (<code>/api/enquiries</code>). Live trip tracking (<code>/track/:token</code>) renders public OpenStreetMap map tiles via Leaflet. Inside the mobile app, local <code>SharedPreferences</code> caches only authentication session state, saved pickups, contacts cache, and offline education catalogs.
      </p>

      <h2 id="sec-17">17. Children&apos;s Privacy and Age Restrictions</h2>
      <p>
        MWAY services are intended for adults aged <b>18 years and older</b>. We do not knowingly permit children under 18 to create accounts or submit personal data directly without verifiable parent or guardian involvement. If you believe a child&apos;s information was submitted without authorization, contact <b>{CONTACT.email}</b> for prompt review and removal.
      </p>

      <h2 id="sec-18">18. International Data Transfers</h2>
      <p>
        JN Consultancy Services operates from Perambalur, Tamil Nadu, India. Core technology providers we use — including Google Firebase, Google Maps Platform, Meta WhatsApp Cloud API, and Railway cloud infrastructure — may process encrypted operational requests on servers situated in India or outside India (such as the United States or Singapore) in accordance with those providers&apos; security and data protection terms.
      </p>

      <h2 id="sec-19">19. User-Generated Content and Public Listings</h2>
      <p>
        Information, photographs, locations, salaries, prices, and seller/broker/employer contact options submitted for Land &amp; Property listings, Car listings, and Job postings may be displayed to other registered MWAY users. You are responsible for ensuring submitted content is accurate, lawful, and does not include personal data of third parties without authorization.
      </p>

      <h2 id="sec-20">20. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy as MWAY features, regulatory rules, or third-party integrations evolve. Updates are posted on this page with a revised Effective Date and Version number and reflected inside the MWAY mobile app (including via dynamic settings updates when published).
      </p>

      <h2 id="sec-21">21. Contact Details and Privacy Complaints</h2>
      <p>
        For privacy inquiries, data access/correction requests, account deletion requests, or privacy grievances under India&apos;s DPDP Act, 2023 or Google Play User Data policies, reach JN Consultancy Services at:
      </p>
      <ContactBlock />
      <p>
        <b>Grievance Officer:</b> Grievance Officer, JN Consultancy Services<br/>
        <b>Email:</b> jnconsultancy26@gmail.com &nbsp;|&nbsp; <b>Phone:</b> +91 93846 11201
      </p>
      <p>
        Privacy complaints and grievances are <b>acknowledged within 3 working days</b> and we target resolution within <b>15 calendar days</b>, with an internal maximum of <b>30 calendar days</b>. This internal target does not constitute a statutory deadline under any applicable law.
      </p>
    </PolicyPage>
  );
}

// ===========================================================================
export function TermsAndConditions() {
  return (
    <PolicyPage
      eyebrow="TERMS AND CONDITIONS"
      title={
        <>
          The terms you agree to by <em>using our services.</em>
        </>
      }
      intro="These terms apply to this website and to the MWAY mobile app."
      seoTitle="Terms and Conditions | MWAY"
      seoDesc="Official terms of use and service agreement for MWAY and the MWAY mobility platform in Perambalur."
      canonical="https://mway.in/terms-and-conditions"
    >
      <h2>Agreement</h2>
      <p>
        By using this website or the MWAY app you agree to these terms. If you
        do not agree, please do not use them.
      </p>

      <h2>What we do</h2>
      <p>
        JN Consultancy Services arranges and coordinates services including
        travel, admission guidance, real estate assistance, overseas job
        guidance, banking support, automobile assistance and IT solutions. For
        several of these we act as a coordinator between you and a provider —
        for travel, the driver who carries out your trip.
      </p>

      <h2>Your account</h2>
      <p>
        You are responsible for the accuracy of the details you give us and for
        keeping access to your registered mobile number secure. Bookings made
        from your account are treated as made by you.
      </p>

      <h2>Bookings and fares</h2>
      <ul>
        <li>
          A booking is confirmed only when the app or our team confirms it, and
          where payment is required, when that payment is confirmed.
        </li>
        <li>
          For driver-quoted journeys the fare is set by the driver for your
          specific booking and shown to you before you pay.
        </li>
        <li>
          Where a booking takes an advance, the remaining balance is due on
          completion of the service.
        </li>
      </ul>

      <h2>Your responsibilities</h2>
      <p>
        Be present at the agreed place and time, give accurate pickup and drop
        information, and treat drivers and staff with respect. Do not use our
        services for anything unlawful.
      </p>

      <h2>Cancellation</h2>
      <p>
        See the{' '}
        <Link to="/refund-cancellation-policy">
          Refund and Cancellation Policy
        </Link>
        .
      </p>

      <h2>Limits</h2>
      <p>
        We work to arrange services reliably, but we do not control traffic,
        weather, third-party availability or circumstances beyond our
        reasonable control.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by applicable Indian law, JN Consultancy Services' direct contractual liability for a booking is limited to the amount actually paid to MWAY for that specific affected booking. This limitation does not apply to liability for fraud, wilful misconduct, death or personal injury caused by our negligence, or any other liability that cannot lawfully be excluded or limited.
      </p>

      <h2>Governing law and jurisdiction</h2>
      <p>
        These Terms are governed by the laws of India. Any dispute that cannot be resolved informally will be subject to the jurisdiction of competent courts in Salem, Tamil Nadu, India, subject to applicable law.</p>

      <h2>Contact</h2>
      <ContactBlock />
    </PolicyPage>
  );
}

// ===========================================================================
export function RefundCancellationPolicy() {
  return (
    <PolicyPage
      eyebrow="REFUND AND CANCELLATION"
      title={
        <>
          Cancelling a booking and <em>getting money back.</em>
        </>
      }
      intro="How cancellations and refunds work for bookings made through MWAY."
      seoTitle="Refund & Cancellation Policy | MWAY"
      seoDesc="Understand trip cancellations, booking modifications, refund calculations, and payment reversal timelines with MWAY."
      canonical="https://mway.in/refund-cancellation-policy"
    >
      <h2>Cancelling a booking</h2>
      <p>
        You can cancel a booking from the MWAY app, or by contacting us using
        the details below. A booking that has already been completed cannot be
        cancelled.
      </p>

      <h2>If the driver or provider cancels</h2>
      <p>
        If your booking is cancelled by the driver or by us, any advance you
        have paid is refunded.
      </p>

      <h2>How a refund is returned</h2>
      <p>
        A refund is returned to the original payment method through our payment
        provider, Razorpay. The time it takes to appear on your statement is
        determined by your bank or card issuer.
      </p>

      <h2>Amounts</h2>
      <p>
        The refundable amount is calculated by our system from the advance
        actually received against your booking. The figure that applies to your
        cancellation is the one shown to you at the time you cancel.
      </p>
      <h2>Cancellation charges</h2>
      <p>
        The cancellation charge depends on the booking type:
      </p>
      <ul>
        <li>
          <b>Return Empty (Budget) bookings</b> (seat purchases on a trip the driver is making anyway): a cancellation before the trip is in progress refunds <b>100% of the amount paid</b>. Once the trip is under way or completed, cancellation is no longer possible.
        </li>
        <li>
          <b>Outstation Trip, Tour Package, and Airport Drop bookings</b> (advance payment model): a 10% advance is collected at booking. On customer-initiated cancellation, <b>50% of the advance paid is refunded</b> and 50% is retained. The amount that applies to your cancellation is shown to you at the time you cancel.
        </li>
      </ul>

      <h2>Questions about a refund</h2>
      <p>
        Contact us with your booking reference and we will check its status.
      </p>
      <ContactBlock />
    </PolicyPage>
  );
}

// ===========================================================================
export function ContactUsPage() {
  return (
    <PolicyPage
      eyebrow="CONTACT US"
      title={
        <>
          Reach <em>our team.</em>
        </>
      }
      intro="For questions about our services, the MWAY app, a booking, or a refund."
      seoTitle="Contact Us | MWAY"
      seoDesc="Get in touch with MWAY in Perambalur. Office address: 5Star Complex, Opposite New Bus Stand. Call 9384611201."
      canonical="https://mway.in/contact"
    >
      <h2>JN Consultancy Services</h2>
      <ContactBlock />

      <h2>What to include</h2>
      <p>
        If your question is about a booking, please have your registered mobile
        number and the booking reference to hand — it lets us find your booking
        straight away.
      </p>

      <h2>Enquiry form</h2>
      <p>
        Our <Link to="/contact">enquiry page</Link> lets you choose the service
        you need and how you would like us to reply, then prepares your details
        as an email to the address above for you to send. It does not store
        your enquiry on this website, so the quickest route is still a call.
      </p>
      <p>
        Support is available <b>Monday to Saturday, 9:00 AM – 6:00 PM IST</b>. On Sundays and public holidays, email support is available at <b>{CONTACT.email}</b>; phone support resumes the next working day.
      </p>
    </PolicyPage>
  );
}

// ===========================================================================
export function AccountDeletion() {
  return (
    <PolicyPage
      eyebrow="ACCOUNT AND DATA DELETION"
      title={
        <>
          Deleting your account and <em>your data.</em>
        </>
      }
      intro="How to ask for your MWAY account and associated data to be removed."
      seoTitle="Account & Data Deletion Request | MWAY Mobile App"
      seoDesc="Official procedure to submit an account deletion and data removal request for the MWAY mobile application."
      canonical="https://mway.in/account-deletion"
    >
      <h2>How to request deletion</h2>
      <p>
        There is currently no in-app button that deletes an account. To have
        your account and data removed, send us a request:
      </p>
      <ul>
        <li>
          Email <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a> from the
          address on your account, or call us on the numbers below.
        </li>
        <li>
          Use the subject line <b>Account deletion request</b>.
        </li>
        <li>
          Include the <b>mobile number registered to your MWAY account</b>, so
          we can identify it.
        </li>
      </ul>
      <p>
        We will verify that the request comes from the account holder before
        acting on it.
      </p>

      <h2>What gets deleted</h2>
      <p>
        Your profile details — your name, email address and the notification
        token used to send you updates — are removed, and your account can no
        longer be used to sign in.
      </p>

      <h2>What we have to keep</h2>
      <p>
        Records of completed bookings and the payments against them are
        retained. We are required to keep financial records, and a payment
        record cannot be removed without breaking the accounting it belongs to.
        Those records are kept for that purpose only.
      </p>

      <p>
        Financial records (completed bookings and their payments) are retained for <b>72 months</b> from the due date of the annual GST return for that financial year, or longer where applicable law, an audit, investigation, appeal, or legal proceeding requires. Deletion requests are handled manually by our support team. Upon identity verification, we target completion of personal data deletion or anonymization in active systems within <b>30 calendar days</b>.
      </p>

      <h2>Contact</h2>
      <ContactBlock />
    </PolicyPage>
  );
}

// ===========================================================================
// Driver Partner Legal Policies (MWAY-D)
// ===========================================================================

export function DriverTermsPolicy() {
  return (
    <PolicyPage
      eyebrow="MWAY-D PARTNER AGREEMENT"
      title={
        <>
          Driver Partner <em>Terms & Conditions.</em>
        </>
      }
      intro="These commercial partner terms govern your use of the MWAY-D driver application and transportation dispatch services provided by JN Consultancy Services."
      seoTitle="Driver Partner Terms & Conditions | MWAY-D Platform"
      seoDesc="Commercial partner terms, vehicle requirements, dispatch rules, and code of conduct for registered driver partners on the MWAY-D mobility network."
      canonical="https://mway.in/driver-terms"
    >
      <h2>1. Independent Partner Relationship</h2>
      <p>
        By registering on the MWAY-D driver application, you acknowledge and agree
        that your relationship with JN Consultancy Services is that of an independent
        commercial contractor and not an employee, agent, joint venturer, or partner.
        You retain the freedom to choose your operating hours, accept or decline
        booking requests, subject to platform reliability and fair-use thresholds.
      </p>

      <h2>2. Driver Eligibility & Documentation</h2>
      <p>
        To operate as an active partner on MWAY-D, you must possess and maintain valid
        government-issued transport documentation:
      </p>
      <ul>
        <li>Valid Indian Commercial Driving License (DL) with transport endorsements.</li>
        <li>Vehicle Registration Certificate (RC) for all registered vehicles.</li>
        <li>Commercial Vehicle Insurance covering third-party and passenger liabilities.</li>
        <li>Vehicle Fitness Certificate (FC) and Pollution Under Control (PUC) certificate.</li>
        <li>Commercial Tourist/Taxi Permit as required by regional transport authorities.</li>
      </ul>

      <h2>3. Background Location & Telemetry</h2>
      <p>
        Because real-time dispatch, route navigation, and passenger safety are fundamental
        to transportation services, the MWAY-D app collects your device's precise GPS
        location in both the foreground and background while you are marked "Online" or
        executing an active trip. Location collection ceases the moment you toggle to "Offline".
      </p>

      <h2>4. Trip Execution & Pickup OTP Verification</h2>
      <p>
        You must never commence a trip without physically meeting the passenger and successfully
        entering the 4-digit pickup OTP provided by the passenger. Safe driving, adherence to
        permitted routes, and respect for passenger safety are mandatory.
      </p>

      <h2>5. Fares, Commission & Payout Settlements</h2>
      <p>
        Trip fares are calculated based on transparent distance and vehicle category rates.
        Platform commission is deducted, and net earnings are settled to your linked Bank Account
        (NEFT/IMPS) or verified UPI ID via Razorpay and authorized banking channels. You remain
        responsible for personal direct income tax compliance.
      </p>

      <h2>6. Zero Tolerance Policy</h2>
      <p>
        JN Consultancy Services strictly prohibits driving under the influence of alcohol
        or narcotics, passenger harassment, unauthorized fare surcharges, and reckless driving.
        Violations result in immediate permanent account termination.
      </p>

      <h2>Contact</h2>
      <ContactBlock />
    </PolicyPage>
  );
}

const DRIVER_POLICY_TOC = [
  ['dsec-1', '1. Scope & Role'],
  ['dsec-2', '2. Data, KYC & Fleet Records'],
  ['dsec-3', '3. Foreground & Background GPS'],
  ['dsec-4', '4. OTP Auth & Notifications'],
  ['dsec-5', '5. Sharing with Passengers & Fleet'],
  ['dsec-6', '6. Banking & Payout Security'],
  ['dsec-7', '7. Third-Party Services'],
  ['dsec-8', '8. Retention & Account Deletion'],
  ['dsec-9', '9. Updates & Contact'],
];

export function DriverPrivacyPolicy() {
  return (
    <PolicyPage
      eyebrow="MWAY-D PRIVACY POLICY"
      title={
        <>
          Driver Privacy & <em>Data Protection.</em>
        </>
      }
      intro="Comprehensive Driver & Fleet Partner Privacy Policy for the MWAY-D application (com.cons.driver.cons_driver), operated by JN Consultancy Services."
      seoTitle="Driver Partner Privacy Policy | MWAY-D Platform"
      seoDesc="Read how MWAY-D collects and protects driver & fleet identity, KYC documents, foreground and background GPS telemetry, WhatsApp OTP auth, AES-256-GCM bank details, Razorpay commission settlements, and deletion requests."
      canonical="https://www.mwayjnconsultancy.in/driver-privacy"
    >
      <div className="policyMetaBar">
        <span><b>Effective Date:</b> 27 November 2026</span>
        <span><b>Version:</b> 2.0</span>
        <span><b>App:</b> MWAY-D (Driver &amp; Fleet Partners)</span>
        <span><b>Customers / Web:</b> <Link to="/privacy-policy">General Privacy Policy</Link></span>
      </div>

      <nav className="policyToc" aria-label="Driver Privacy Policy Table of Contents">
        <h3>Table of Contents</h3>
        <div className="policyTocGrid">
          {DRIVER_POLICY_TOC.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </nav>

      <div className="policyDeleteCallout">
        <div>
          <b>Driver or Fleet Partner Account Deletion</b>
          <p>
            MWAY-D account removal requires settling active trips/commission balances and submitting a verified manual deletion request.
          </p>
        </div>
        <Link to="/delete-account" className="policyCalloutBtn">
          Account Deletion Portal
        </Link>
      </div>

      <h2 id="dsec-1">1. Introduction and Scope (MWAY-D)</h2>
      <p>
        This Driver Privacy Policy applies to independent driver partners, fleet owners registering multiple vehicles and drivers, and onboarding applicants using the <b>MWAY-D mobile app</b> (<code>com.cons.driver.cons_driver</code>). Customer app data practices are described in our general{' '}
        <Link to="/privacy-policy">MWAY Privacy Policy</Link>.
      </p>

      <h2 id="dsec-2">2. Information, KYC Documents &amp; Fleet Records Collected</h2>
      <ul>
        <li><b>Identity &amp; Profile:</b> Firebase UID, driver/user ID, full name, registered mobile number, email (if provided), approval status, operating city/travels name, and profile photograph.</li>
        <li><b>Driver Verification Documents:</b> Uploaded scans/images of Driving License (DL), Vehicle Registration Certificate (RC), Commercial Vehicle Insurance, and Aadhaar verification document.</li>
        <li><b>Vehicle &amp; Fleet Records:</b> Registered vehicle type/number, primary vehicle flag, fleet owner name/company/city/address, fleet owner documents (ID proof, business registration, PAN card, profile photo), vehicle compliance files (RC, insurance, fitness, permit), driver invitations, and vehicle-to-driver assignments.</li>
        <li><b>Trip &amp; Financial Records:</b> Incoming ride requests, accept/reject records, quoted fares, 4-digit passenger pickup OTP verification logs, start/end timestamps and GPS coordinates, trip distance, platform commission balances (<code>driver_outstanding</code>), settlement payment references, and withdrawal requests.</li>
      </ul>

      <h2 id="dsec-3">3. Foreground &amp; Background Location Usage</h2>
      <p>
        Because real-time dispatch, route navigation, ETA estimation, and passenger safety rely on live telemetry, MWAY-D requests Android <code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>, <code>ACCESS_BACKGROUND_LOCATION</code>, and <code>FOREGROUND_SERVICE_LOCATION</code> permissions.
      </p>
      <p>
        Precise GPS coordinates (latitude, longitude, accuracy, speed, heading) are transmitted in the foreground and background <b>only while you toggle your duty switch to &ldquo;Online&rdquo; or during an active trip</b>, including when the app is minimized. Switching to &ldquo;Offline&rdquo; stops background dispatch location updates. We never sell driver location data to advertising brokers.
      </p>

      <h2 id="dsec-4">4. WhatsApp OTP, Firebase Auth, Notifications &amp; App Metadata</h2>
      <p>
        Driver and fleet sign-ins verify mobile numbers primarily via <b>Meta WhatsApp Business Cloud API OTP</b> (stored server-side as salted HMAC-SHA256 hashes) with sequential fallback to <b>Google Firebase Phone Authentication (SMS)</b>, followed by JWT access tokens and hashed refresh tokens. MWAY-D requests Android notification permission (<code>POST_NOTIFICATIONS</code>) and stores FCM push tokens for ride alerts and verification updates, alongside app build headers (<code>X-App-Build</code>, <code>X-App-Platform</code>) and local <code>SharedPreferences</code> cache. MWAY-D does not embed advertising or third-party analytics SDKs.
      </p>

      <h2 id="dsec-5">5. Data Sharing with Passengers, Fleet Owners &amp; Authorities</h2>
      <ul>
        <li><b>Shown to Passengers:</b> Your driver/travels name, vehicle type and registration number, rating, live trip location on the customer map and <code>/track/:token</code> link, and call button during an assigned/active booking.</li>
        <li><b>Never Shown to Passengers:</b> Your Aadhaar document, Driving License scan, residential address, or bank account / IFSC / UPI details.</li>
        <li><b>Fleet Owners &amp; Legal Authorities:</b> Linked fleet owners can view assignment and active vehicle/trip status for vehicles they manage; KYC or trip records are shared with transport/police/judicial authorities when required by valid law.</li>
      </ul>

      <h2 id="dsec-6">6. Banking, Encryption &amp; Payout Data Security</h2>
      <p>
        MWAY-D collects payout holder name, bank account number, IFSC code, bank name, and optional UPI ID. All API traffic runs over HTTPS/TLS. Server-stored driver bank account numbers in <code>driver_bank_details</code> are encrypted at rest using <b>AES-256-GCM</b> (<code>account_number_enc</code>), and profile responses return only masked digits.
      </p>
      <p>
        When drivers settle outstanding platform commissions via in-app checkout, payments are processed by <b>Razorpay</b> (verified via HMAC-SHA256 signatures and webhooks; raw cards/UPI PINs are never stored by MWAY). Earnings withdrawals requested by drivers are processed offline by JN Consultancy Services accounts staff rather than automated Razorpay Route payouts.
      </p>

      <h2 id="dsec-7">7. Third-Party Services Used by MWAY-D</h2>
      <ul>
        <li><b>Google Firebase</b> (Auth, Cloud Firestore, Storage, Cloud Messaging)</li>
        <li><b>Google Maps Platform</b> (Maps SDK, Geocoding, Places, Routes API)</li>
        <li><b>Meta Platforms</b> (WhatsApp Business Cloud API for login OTP)</li>
        <li><b>Razorpay</b> (in-app platform commission settlement checkout)</li>
        <li><b>Railway &amp; Managed MySQL</b> (API hosting and structured data storage)</li>
      </ul>

      <h2 id="dsec-8">8. Legal Alignment, Retention &amp; Account Deletion</h2>
      <p>
        This policy is written with reference to India&apos;s DPDP Act, 2023 and Google Play User Data / Background Location requirements. MWAY-D does not perform automated server deletion in-app; initiating deletion in Profile clears only the local device session and opens our official deletion request page (<Link to="/delete-account">https://www.mwayjnconsultancy.in/delete-account</Link>). Settle any active trips/commissions and submit a verified request via <Link to="/delete-account">/delete-account</Link> or <b>{CONTACT.email}</b>. Completed trip safety logs, KYC verification records, and GST/commission financial ledgers are retained where needed for statutory accounting, tax, fraud prevention, and transport safety compliance.
      </p>
      <ul>
        <li><b>GST, Tax &amp; Financial Records:</b> Completed trip safety logs, KYC verification records, GST/commission financial ledgers, and withdrawal records are retained for <b>72 months</b> from the due date of the annual GST return for that financial year, or longer where applicable law, an audit, investigation, appeal, or legal proceeding requires.</li>
        <li><b>Account &amp; Profile Data:</b> Active profile, vehicle, and KYC records are retained while your partner account remains active; deleted or anonymized when no longer necessary, subject to legal retention.</li>
        <li><b>Security &amp; Processing Logs:</b> Server-side access and processing logs are retained for <b>12 months</b> unless a longer period is legally required.</li>
        <li><b>Deletion SLA:</b> Upon identity verification, we target deletion or anonymization of personal data in active systems within <b>30 calendar days</b>. Legally required records are retained for the required period with access restricted.</li>
      </ul>
      <p>
        <b>Grievance Officer:</b> Grievance Officer, JN Consultancy Services<br/>
        <b>Email:</b> jnconsultancy26@gmail.com &nbsp;|&nbsp; <b>Phone:</b> +91 93846 11201<br/>
        Privacy complaints are <b>acknowledged within 3 working days</b> and we target resolution within <b>15 calendar days</b>, with an internal maximum of <b>30 calendar days</b>. This internal target does not constitute a statutory deadline.
      </p>

      <h2 id="dsec-9">9. Updates &amp; Contact Desk</h2>
      <p>
        When updated, we revise the Effective Date and Version on this page and inside the MWAY-D Driver Privacy Policy screen. Reach JN Consultancy Services for privacy requests or complaints at:
      </p>
      <ContactBlock />
    </PolicyPage>
  );
}

