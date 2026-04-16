import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Nuvori Care',
  description: 'How Nuvori Technologies Pty Ltd handles personal and sensitive information.',
};

const COLORS = {
  bg: '#0A0E17',
  bgCard: '#151D2E',
  border: '#1E293B',
  textPrimary: '#F0F2F5',
  textSecondary: '#B4BBC9',
  textTertiary: '#6C7689',
  blue: '#3B82F6',
  purple: '#7C3AED',
};

export default function PrivacyPage() {
  return (
    <div style={{ background: COLORS.bg, color: COLORS.textPrimary, minHeight: '100vh', fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif" }}>
      {/* Nav */}
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: COLORS.textPrimary }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 900, color: '#fff' }}>NC</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Nuvori Care</div>
        </Link>
        <Link href="/" style={{ color: COLORS.textSecondary, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>← Back to home</Link>
      </nav>

      <article style={{ maxWidth: 760, margin: '0 auto', padding: '40px 32px 80px' }}>
        <h1 style={{ fontSize: 40, fontWeight: 800, marginBottom: 12, letterSpacing: -0.5 }}>Privacy Policy</h1>
        <div style={{ fontSize: 14, color: COLORS.textTertiary, marginBottom: 40 }}>Last updated: 16 April 2026</div>

        <div style={{ color: COLORS.textSecondary, lineHeight: 1.8, fontSize: 15 }}>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>1. Who we are</h2>
          <p>
            Nuvori Technologies Pty Ltd (ACN 664 706 576, ABN 19 664 706 576) operates Nuvori Care, software for NDIS Supported Independent Living providers. We are based in Sydney, Australia. In this policy "we", "us", and "our" refer to Nuvori Technologies Pty Ltd.
          </p>
          <p style={{ marginTop: 12 }}>
            We comply with the Australian Privacy Principles (APPs) under the Privacy Act 1988 (Cth), and the requirements set out in the NDIS Practice Standards and NDIS Code of Conduct for how registered NDIS providers handle participant information.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>2. What we collect</h2>
          <p>We collect two categories of information:</p>

          <h3 style={{ color: COLORS.textPrimary, fontSize: 17, fontWeight: 600, marginTop: 20, marginBottom: 10 }}>2.1 Information about our customers (NDIS providers)</h3>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>Business information: organisation name, ABN, NDIS registration number, physical address.</li>
            <li style={{ marginBottom: 8 }}>Contact information of authorised representatives: name, email, phone, job title.</li>
            <li style={{ marginBottom: 8 }}>Billing information: subscription plan, invoices, payment details (processed by third-party payment processors).</li>
            <li style={{ marginBottom: 8 }}>Technical information: IP address, browser type, device type, usage logs and activity logs within the platform.</li>
          </ul>

          <h3 style={{ color: COLORS.textPrimary, fontSize: 17, fontWeight: 600, marginTop: 20, marginBottom: 10 }}>2.2 Information our customers enter into the platform</h3>
          <p>
            Our customers (NDIS providers) use Nuvori Care to store information about their staff, participants, and operations. This includes:
          </p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>Staff records (name, role, employment type, qualifications, screening checks, rosters, payroll classification).</li>
            <li style={{ marginBottom: 8 }}>Participant records including sensitive information such as NDIS plan details, health information, support needs, incident reports, progress notes, and documents.</li>
            <li style={{ marginBottom: 8 }}>Shift, timesheet, and billing data.</li>
          </ul>
          <p style={{ marginTop: 12 }}>
            For this category of information, the NDIS provider is the <strong>data controller</strong> under the APPs and we are the <strong>data processor</strong>. We process this data only on the provider's instructions and do not use it for our own purposes.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>3. How we use information</h2>
          <p>We use information to:</p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>Provide, operate, and maintain the Nuvori Care platform.</li>
            <li style={{ marginBottom: 8 }}>Respond to customer support requests.</li>
            <li style={{ marginBottom: 8 }}>Bill customers and process payments.</li>
            <li style={{ marginBottom: 8 }}>Detect, prevent, and address technical issues and security incidents.</li>
            <li style={{ marginBottom: 8 }}>Comply with legal obligations.</li>
            <li style={{ marginBottom: 8 }}>Improve our product — always in aggregate, anonymised form, never using participant data.</li>
          </ul>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>4. Where information is stored</h2>
          <p>
            All customer data is stored in Australia, in Supabase's Sydney (ap-southeast-2) region on infrastructure provided by Amazon Web Services (AWS). Data does not leave Australia during normal operations.
          </p>
          <p style={{ marginTop: 12 }}>
            Transactional emails (e.g. account verification, password resets) may be sent via overseas email service providers, but these emails do not contain participant information.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>5. Security</h2>
          <p>We take information security seriously. Measures include:</p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>TLS/HTTPS encryption for all data in transit.</li>
            <li style={{ marginBottom: 8 }}>Encryption at rest for the database.</li>
            <li style={{ marginBottom: 8 }}>Row-Level Security (RLS) at the database layer, isolating data between organisations.</li>
            <li style={{ marginBottom: 8 }}>Role-based access controls within the platform.</li>
            <li style={{ marginBottom: 8 }}>Shift-based access control for worker accounts — support workers can only view participant data during their active shift.</li>
            <li style={{ marginBottom: 8 }}>Immutable audit logs for all sensitive actions.</li>
            <li style={{ marginBottom: 8 }}>Regular security reviews and dependency updates.</li>
          </ul>
          <p style={{ marginTop: 12 }}>
            No system can be made 100% secure. If a data breach affects you, we will notify you and the Office of the Australian Information Commissioner (OAIC) in accordance with the Notifiable Data Breaches scheme.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>6. Who we share information with</h2>
          <p>We do not sell personal information. We may share information with:</p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}><strong>Service providers</strong> under confidentiality obligations (hosting, payment processing, email delivery, error monitoring).</li>
            <li style={{ marginBottom: 8 }}><strong>Authorised users within your organisation</strong> who have been granted permission by your provider administrator.</li>
            <li style={{ marginBottom: 8 }}><strong>Law enforcement or regulators</strong> where legally compelled (e.g. subpoena, NDIS Quality and Safeguards Commission investigation).</li>
            <li style={{ marginBottom: 8 }}><strong>Acquirers</strong> in the event of a merger, acquisition, or asset sale, subject to continued adherence to this policy.</li>
          </ul>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>7. Retention</h2>
          <p>
            Customer account data is retained for the duration of the subscription plus the period required to comply with legal obligations. NDIS Practice Standards require certain records (e.g. incident reports, participant records) to be retained for a minimum of 7 years. When a subscription ends, provider organisations can export their data; after a defined grace period, data is securely deleted or anonymised.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>8. Your rights</h2>
          <p>Under the APPs, you have the right to:</p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>Access the personal information we hold about you.</li>
            <li style={{ marginBottom: 8 }}>Correct personal information that is inaccurate or out of date.</li>
            <li style={{ marginBottom: 8 }}>Complain to us about how we've handled your information, and escalate to the OAIC if you're not satisfied with our response.</li>
          </ul>
          <p style={{ marginTop: 12 }}>
            If you are an NDIS participant whose information is held in Nuvori Care by your service provider, please contact your provider directly in the first instance — they are the controller of your information.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>9. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Material changes will be notified via email to the primary contact on file and posted on this page. The "Last updated" date at the top indicates when the policy was last revised.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>10. Contact</h2>
          <p>For privacy questions, complaints, or access/correction requests:</p>
          <div style={{ marginTop: 16, padding: '20px 24px', borderRadius: 12, background: COLORS.bgCard, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontWeight: 600, color: COLORS.textPrimary, marginBottom: 8 }}>Nuvori Technologies Pty Ltd</div>
            <div style={{ fontSize: 14 }}>Email: <a href="mailto:privacy@nuvori.com.au" style={{ color: COLORS.blue }}>privacy@nuvori.com.au</a></div>
            <div style={{ fontSize: 14 }}>General: <a href="mailto:hello@nuvori.com.au" style={{ color: COLORS.blue }}>hello@nuvori.com.au</a></div>
            <div style={{ fontSize: 14 }}>Sydney, Australia</div>
            <div style={{ fontSize: 14 }}>ACN 664 706 576 · ABN 19 664 706 576</div>
          </div>
          <p style={{ marginTop: 16, fontSize: 14, color: COLORS.textTertiary }}>
            If you are not satisfied with our response to a privacy complaint, you may lodge a complaint with the Office of the Australian Information Commissioner at <a href="https://www.oaic.gov.au" style={{ color: COLORS.blue }}>oaic.gov.au</a>.
          </p>
        </div>
      </article>

      <footer style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, padding: '32px 0', textAlign: 'center', fontSize: 12, color: COLORS.textTertiary }}>
        © 2026 Nuvori Technologies Pty Ltd. ACN 664 706 576 · ABN 19 664 706 576.
      </footer>
    </div>
  );
}
