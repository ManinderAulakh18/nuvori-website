import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — Nuvori Care',
  description: 'Terms of Service for Nuvori Care software.',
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

export default function TermsPage() {
  return (
    <div style={{ background: COLORS.bg, color: COLORS.textPrimary, minHeight: '100vh', fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif" }}>
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: COLORS.textPrimary }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 900, color: '#fff' }}>NC</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Nuvori Care</div>
        </Link>
        <Link href="/" style={{ color: COLORS.textSecondary, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>← Back to home</Link>
      </nav>

      <article style={{ maxWidth: 760, margin: '0 auto', padding: '40px 32px 80px' }}>
        <h1 style={{ fontSize: 40, fontWeight: 800, marginBottom: 12, letterSpacing: -0.5 }}>Terms of Service</h1>
        <div style={{ fontSize: 14, color: COLORS.textTertiary, marginBottom: 40 }}>Last updated: 16 April 2026</div>

        <div style={{ color: COLORS.textSecondary, lineHeight: 1.8, fontSize: 15 }}>

          <div style={{ padding: '20px 24px', borderRadius: 12, background: `${COLORS.blue}10`, border: `1px solid ${COLORS.blue}30`, marginBottom: 32 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.blue, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Plain English Summary</div>
            <p style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.6 }}>
              Nuvori Care is software we provide to NDIS providers on a subscription basis. You own your data. We don't sell it. You can cancel any time. Use it sensibly, pay your invoices, and we'll keep the platform running. The detailed terms below govern the relationship.
            </p>
          </div>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>1. Agreement</h2>
          <p>
            These Terms of Service ("Terms") govern your use of Nuvori Care (the "Service"), provided by Nuvori Technologies Pty Ltd (ACN 664 706 576, ABN 19 664 706 576) ("we", "us", "Nuvori"). By creating an account or using the Service, you agree to these Terms. If you are entering into these Terms on behalf of an organisation, you represent that you have authority to bind that organisation.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>2. The Service</h2>
          <p>
            Nuvori Care is a software-as-a-service platform for NDIS providers. Features, pricing, and inclusions are described on our website and may change from time to time. We will provide reasonable notice of material changes to existing subscriptions.
          </p>
          <p style={{ marginTop: 12 }}>
            The Service is provided "as is" during any pre-launch, beta, or early-access period. We are transparent about pre-release status; certain features may be incomplete, subject to change, or withdrawn.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>3. Your account</h2>
          <p>You are responsible for:</p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>Maintaining the confidentiality of your login credentials.</li>
            <li style={{ marginBottom: 8 }}>All activity that occurs under your account.</li>
            <li style={{ marginBottom: 8 }}>Ensuring users you invite (staff, workers) comply with these Terms.</li>
            <li style={{ marginBottom: 8 }}>The accuracy of the data you or your users enter.</li>
            <li style={{ marginBottom: 8 }}>Your legal obligations as an NDIS provider, including mandatory reporting, participant consent, record retention, and any obligations arising from your provider registration.</li>
          </ul>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>4. Your data</h2>
          <p>
            You retain ownership of all data you and your users enter into the Service ("Customer Data"). We are the data processor; you are the data controller.
          </p>
          <p style={{ marginTop: 12 }}>
            You grant us a limited, non-exclusive licence to host, process, transmit, back up, and display Customer Data solely to provide the Service to you. We will not use Customer Data for any other purpose without your consent, except to meet legal obligations.
          </p>
          <p style={{ marginTop: 12 }}>
            You are responsible for obtaining any consents required to enter participant information into the Service (for example, consent from participants or their guardians).
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>5. Acceptable use</h2>
          <p>You must not:</p>
          <ul style={{ paddingLeft: 24, marginTop: 8 }}>
            <li style={{ marginBottom: 8 }}>Use the Service to break any law, infringe rights, or act against NDIS Practice Standards or Code of Conduct.</li>
            <li style={{ marginBottom: 8 }}>Reverse engineer, decompile, or attempt to extract the source code of the Service.</li>
            <li style={{ marginBottom: 8 }}>Interfere with the security or performance of the Service, attempt unauthorised access, or scrape data.</li>
            <li style={{ marginBottom: 8 }}>Resell, sublicense, or white-label the Service without our written consent.</li>
            <li style={{ marginBottom: 8 }}>Upload content that is illegal, defamatory, or infringes others' rights.</li>
          </ul>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>6. Fees and payment</h2>
          <p>
            Subscription fees are billed in advance on a monthly or annual basis as agreed at sign-up. Fees are in Australian Dollars (AUD) and exclude GST unless stated otherwise. GST will be added where applicable.
          </p>
          <p style={{ marginTop: 12 }}>
            Invoices are due within 14 days. We may suspend access to the Service for accounts more than 30 days overdue, after giving reasonable notice.
          </p>
          <p style={{ marginTop: 12 }}>
            We may change pricing with 30 days' notice. Price increases do not apply retrospectively to amounts already invoiced.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>7. Cancellation and termination</h2>
          <p>
            You may cancel your subscription at any time. Cancellation takes effect at the end of the current billing period. Fees already paid are non-refundable except where required by Australian Consumer Law.
          </p>
          <p style={{ marginTop: 12 }}>
            We may terminate or suspend your account if you materially breach these Terms, fail to pay, or use the Service in a way that creates legal, security, or reputational risk, after giving reasonable notice where practical.
          </p>
          <p style={{ marginTop: 12 }}>
            On termination, you may export your Customer Data for a reasonable period (typically 30 days). After that period, we will delete Customer Data in accordance with our Privacy Policy and applicable retention obligations.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>8. Intellectual property</h2>
          <p>
            The Service, including all software, designs, logos, content, and documentation (excluding Customer Data), is owned by Nuvori Technologies Pty Ltd and protected by Australian and international intellectual property laws. We grant you a non-exclusive, non-transferable right to use the Service during your subscription in accordance with these Terms.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>9. Availability</h2>
          <p>
            We aim to keep the Service available with high uptime but do not guarantee uninterrupted service. We may perform scheduled maintenance (typically outside business hours where practical) and may experience unscheduled downtime. We will make reasonable efforts to notify customers of significant planned outages.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>10. Warranties and liability</h2>
          <p>
            To the maximum extent permitted by law, the Service is provided "as is" without warranty of any kind. We do not warrant that the Service will be error-free or meet your specific requirements.
          </p>
          <p style={{ marginTop: 12 }}>
            Nothing in these Terms excludes, restricts, or modifies any guarantee, right, or remedy under Australian Consumer Law that cannot lawfully be excluded.
          </p>
          <p style={{ marginTop: 12 }}>
            To the maximum extent permitted by law, our total aggregate liability to you in any 12-month period is limited to the fees you have paid to us in that period. We are not liable for indirect, incidental, special, or consequential damages, or for loss of profits, data, or goodwill.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>11. Indemnity</h2>
          <p>
            You agree to indemnify us against claims, losses, and expenses arising from: (a) your use of the Service in breach of these Terms, (b) your breach of any law or third-party right, or (c) Customer Data you upload to the Service.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>12. Confidentiality</h2>
          <p>
            Each party will treat information shared in confidence (including pricing, technical information, and Customer Data) as confidential, and will not disclose it except as required to perform these Terms or comply with law.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>13. Changes to these Terms</h2>
          <p>
            We may update these Terms from time to time. If the changes are material, we will notify the primary contact on your account by email at least 30 days before the changes take effect. Continued use after the effective date constitutes acceptance of the updated Terms.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>14. Governing law</h2>
          <p>
            These Terms are governed by the laws of New South Wales, Australia. Any dispute will be resolved in the courts of New South Wales, unless otherwise required by law.
          </p>

          <h2 style={{ color: COLORS.textPrimary, fontSize: 22, fontWeight: 700, marginTop: 40, marginBottom: 16 }}>15. Contact</h2>
          <div style={{ marginTop: 16, padding: '20px 24px', borderRadius: 12, background: COLORS.bgCard, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontWeight: 600, color: COLORS.textPrimary, marginBottom: 8 }}>Nuvori Technologies Pty Ltd</div>
            <div style={{ fontSize: 14 }}>Email: <a href="mailto:hello@nuvori.com.au" style={{ color: COLORS.blue }}>hello@nuvori.com.au</a></div>
            <div style={{ fontSize: 14 }}>Legal: <a href="mailto:legal@nuvori.com.au" style={{ color: COLORS.blue }}>legal@nuvori.com.au</a></div>
            <div style={{ fontSize: 14 }}>Sydney, Australia</div>
            <div style={{ fontSize: 14 }}>ACN 664 706 576 · ABN 19 664 706 576</div>
          </div>
        </div>
      </article>

      <footer style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, padding: '32px 0', textAlign: 'center', fontSize: 12, color: COLORS.textTertiary }}>
        © 2026 Nuvori Technologies Pty Ltd. ACN 664 706 576 · ABN 19 664 706 576.
      </footer>
    </div>
  );
}
