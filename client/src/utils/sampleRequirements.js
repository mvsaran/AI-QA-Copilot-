/**
 * utils/sampleRequirements.js
 * Pre-built demo requirements covering multiple domains.
 * Shown in the SampleRequirementSelector dropdown.
 */

export const SAMPLE_REQUIREMENTS = [
  {
    id: 'mfa-login',
    label: 'Login with Multi-Factor Authentication',
    domain: 'banking',
    techStack: 'React, Node.js, JWT, TOTP, PostgreSQL',
    featureTitle: 'Secure Login with MFA',
    requirement: `
As a registered user, I want to log in to my account using my email and password 
followed by a one-time passcode (OTP) sent to my registered mobile number, 
so that my account is protected with an additional layer of security.

The OTP should expire after 5 minutes. If I enter the wrong OTP 3 times, 
my account should be temporarily locked for 15 minutes. I should also have 
the option to use an authenticator app instead of SMS.
    `.trim(),
  },
  {
    id: 'forgot-password',
    label: 'Forgot Password / Password Reset',
    domain: 'generic',
    techStack: 'React, Express, SendGrid, Redis',
    featureTitle: 'Forgot Password Flow',
    requirement: `
As a user who has forgotten their password, I want to be able to reset it 
by providing my registered email address. The system should send me a 
password reset link that expires in 30 minutes. Once I click the link, 
I should be able to set a new password that meets the security policy 
(minimum 8 characters, at least one uppercase, one number, one special character).
The link should only be usable once.
    `.trim(),
  },
  {
    id: 'ecommerce-checkout',
    label: 'E-Commerce Checkout with Payment',
    domain: 'ecommerce',
    techStack: 'React, Node.js, Stripe, MongoDB',
    featureTitle: 'Checkout & Payment Processing',
    requirement: `
As a shopper, I want to complete a purchase by entering my shipping address 
and payment details (credit/debit card or PayPal) so I can receive the items 
I've added to my cart. The system should validate my payment, show a confirmation 
page with order number, and send me a confirmation email. Out-of-stock items should 
be flagged before checkout begins. Promo codes and discount vouchers should be 
applicable at checkout.
    `.trim(),
  },
  {
    id: 'appointment-booking',
    label: 'Medical Appointment Booking',
    domain: 'healthcare',
    techStack: 'React, Django, PostgreSQL, Twilio SMS',
    featureTitle: 'Patient Appointment Booking',
    requirement: `
As a patient, I want to book an appointment with a doctor through the patient 
portal so I can receive medical consultation. I should be able to view available 
time slots, select a preferred doctor by specialty, choose in-person or telehealth, 
and receive a confirmation via email and SMS. I should also be able to cancel or 
reschedule up to 24 hours before the appointment. Appointments must not double-book 
the same provider. Minors under 18 require guardian consent.
    `.trim(),
  },
  {
    id: 'patient-notes',
    label: 'Patient Portal – Clinical Note Access',
    domain: 'healthcare',
    techStack: 'React, FHIR API, Node.js, OAuth 2.0, PostgreSQL',
    featureTitle: 'Patient Clinical Note Access (HIPAA Compliant)',
    requirement: `
As a patient, I want to securely access my clinical visit notes through the 
patient portal so I can review what my doctor documented during each visit. 
Notes should only be accessible after identity verification. Shared notes must 
comply with HIPAA – no notes should be visible to unauthorised users. Doctors 
should be able to flag certain notes as restricted. Patients should be able to 
download notes as PDF. Access logs must be maintained for audit purposes.
    `.trim(),
  },
];

export const DOMAINS = [
  { value: 'generic',    label: '🌐 Generic SaaS' },
  { value: 'ecommerce',  label: '🛒 E-Commerce' },
  { value: 'banking',    label: '🏦 Banking / Finance' },
  { value: 'healthcare', label: '🏥 Healthcare' },
  { value: 'insurance',  label: '🔒 Insurance' },
  { value: 'logistics',  label: '📦 Logistics / Supply Chain' },
];
