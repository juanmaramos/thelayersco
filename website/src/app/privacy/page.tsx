import type { Metadata } from "next"
import Link from "next/link"

import {
  LegalContactDetails,
  LegalPageShell,
  LegalSection,
} from "@/components/site/legal-page-shell"
import { legalEntity } from "@/lib/legal"
import { siteConfig } from "@/lib/site-config"

const canonicalUrl = new URL("/privacy", siteConfig.metadataBaseUrl).toString()

export const metadata: Metadata = {
  title: `Privacy Notice | ${siteConfig.companyName}`,
  description:
    "How RHAMS LLC collects, uses, shares, and protects information on the Layers website and about people Layers contacts directly.",
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: `Privacy Notice | ${siteConfig.companyName}`,
    description:
      "How RHAMS LLC handles information from the Layers website and about people Layers contacts directly.",
    type: "website",
    url: canonicalUrl,
  },
}

const summary = [
  {
    label: "Operator",
    value: `${legalEntity.legalName}, operating under the Layers brand`,
  },
  {
    label: "Information",
    value: "Inquiry details, estimate inputs, email preferences, and basic request data",
  },
  {
    label: "Direct outreach",
    value: "Work contact details and public business information for people we email about our services; you can object at any time",
  },
  {
    label: "Sale or advertising",
    value: "We do not sell personal information or share it for cross-context behavioral advertising",
  },
  {
    label: "Cookies",
    value: siteConfig.analyticsReady
      ? "Cookie-free analytics; no advertising trackers"
      : "No non-essential analytics or advertising cookies are currently used",
  },
] as const

export default function PrivacyPage() {
  return (
    <LegalPageShell
      effectiveDate={legalEntity.privacyEffectiveDate}
      eyebrow="Privacy"
      summary={summary}
      title="Privacy, stated plainly."
    >
      <LegalSection id="scope" title="1. Who this notice covers">
        <p>
          This notice explains how {legalEntity.legalName} collects and uses
          personal information through the Layers website, including the
          workflow inquiry form and the workflow opportunity estimate. In this
          notice, “Layers,” “we,” “us,” and “our” refer to {legalEntity.legalName}.
        </p>
        <p>
          This notice applies to the public website and to people we contact
          directly about our services (see section 2). A signed client agreement
          may include additional privacy, security, retention, and data-handling
          terms for client work.
        </p>
      </LegalSection>

      <LegalSection id="outreach" title="2. People we contact about our services">
        <p>
          We email a small number of people at organizations where our work may
          be relevant to their role, for example someone responsible for a
          recurring report. If you received an email from us, this section
          explains what we hold about you and why.
        </p>
        <p><strong>What we hold.</strong> This may include:</p>
        <ul>
          <li>your name, job title, and employer;</li>
          <li>your work email address and work location or time zone;</li>
          <li>
            public information about your organization and role that makes the
            email relevant, such as an annual report, an announcement, or your
            public professional profile; and
          </li>
          <li>
            a record of the emails we sent and what happened next, such as a
            bounce, a reply, or an opt-out.
          </li>
        </ul>
        <p>
          We do not seek or use special-category information, such as health,
          ethnicity, or political views.
        </p>
        <p>
          <strong>Where it comes from.</strong> Apollo.io, a business-contact
          database and email platform, and public sources such as your
          organization&rsquo;s website, published reports and announcements,
          and public professional profiles.
        </p>
        <p>
          <strong>Why we use it, and our legal basis.</strong> We use it to send
          you a short email, and up to three follow-ups, about a service that may
          be relevant to your role, and to keep a record so that we do not
          contact anyone who has asked us to stop. Where European or UK
          data-protection law applies, we rely on our legitimate interests in
          offering business services to organizations that may need them. We
          have assessed those interests against yours and documented the
          assessment, and you can ask us for a summary. We only email work
          addresses, about matters related to your role, and every email
          includes a way to opt out.
        </p>
        <p>
          We use software, including AI tools, to find and summarize public
          information about organizations and to draft messages within rules we
          set. We do not use it to make decisions that have legal or similarly
          significant effects on you.
        </p>
        <p>
          <strong>Who receives it.</strong> Apollo.io, which holds the contact
          record and sends the emails, and Google Workspace, which hosts our
          mailbox. Both may process information in the United States; see
          section 9. We do not sell it or use it for advertising.
        </p>
        <p>
          <strong>How long we keep it.</strong> If you do not reply, we delete or
          anonymize your contact record no later than 12 months after our last
          email. If you opt out or object, we keep only your email address and
          the date, so that we do not contact you again.
        </p>
        <p>
          <strong>Your right to object.</strong> You can object to this use at
          any time, and we will stop. Use the opt-out link in any of our emails,
          reply to say so, or contact us using the details in section 13. You
          also have the other rights in section 10, including the right to
          complain to a data-protection authority, such as the Information
          Commissioner&rsquo;s Office in the UK or the Data Protection
          Commission in Ireland.
        </p>
      </LegalSection>

      <LegalSection id="collection" title="3. Information we collect">
        <p>
          This section and the next cover the website. Section 2 covers people
          we contact directly.
        </p>
        <p><strong>Information you provide.</strong> Depending on how you use the site, this may include:</p>
        <ul>
          <li>your name and work email address;</li>
          <li>your organization and role;</li>
          <li>the workflow, business problem, or desired result you describe;</li>
          <li>calculator inputs, the resulting estimate, and your email preference;</li>
          <li>messages and other information you send us; and</li>
          <li>
            the page you sent an inquiry from and any campaign tags (utm
            parameters) in the link you followed, so we can tell which message
            or page led to it.
          </li>
        </ul>
        <p>
          <strong>Information collected automatically.</strong> Our hosting and
          security providers may process basic technical information such as an
          IP address, browser and device type, requested page, referring page,
          request time, and diagnostic or security logs. The animated visual on
          the home page is delivered through a content delivery network, which
          receives the technical request needed to return that asset.
        </p>
        {siteConfig.analyticsReady ? (
          <p>
            We use privacy-focused analytics to understand aggregate page visits
            and coarse interactions such as a calculator start or successful
            form submission. The analytics service may process the page URL,
            referring source, browser and device information, approximate
            location, and the interaction name. We do not send names, email
            addresses, calculator inputs, or form text to analytics.
          </p>
        ) : null}
        <p>
          Please do not submit confidential client material, sensitive personal
          information, credentials, or production data through the public forms.
        </p>
      </LegalSection>

      <LegalSection id="use" title="4. Why we use information">
        <p>We use personal information to:</p>
        <ul>
          <li>send an estimate or respond to an inquiry you make;</li>
          <li>understand whether a workflow may be suitable for a conversation or engagement;</li>
          <li>operate, secure, troubleshoot, and improve the website;</li>
          <li>keep records of requests, permissions, and opt-outs;</li>
          <li>send business updates where you have agreed or where applicable law otherwise permits; and</li>
          <li>comply with law, protect rights, and prevent misuse.</li>
        </ul>
        <p>
          Where European or UK data-protection law applies, we rely on taking
          steps at your request before a potential contract, our legitimate
          interests in operating and protecting the business, consent where we
          ask for it, and compliance with legal obligations. You can withdraw
          consent at any time, without affecting earlier processing.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="5. When information is shared">
        <p>We disclose information only as needed to:</p>
        <ul>
          <li>
            service providers that host the website, deliver email, provide
            content delivery or analytics, or support security and operations,
            including Vercel, Resend, and Umami when analytics is enabled;
          </li>
          <li>
            Apollo.io and Google Workspace, for the direct outreach described in
            section 2;
          </li>
          <li>professional advisers acting under appropriate duties of confidentiality;</li>
          <li>authorities or other parties when required by law or necessary to protect rights and safety; or</li>
          <li>a successor in a merger, financing, reorganization, or sale of the business, subject to applicable law.</li>
        </ul>
        <p>
          We do not sell personal information. We do not share personal
          information for cross-context behavioral advertising, and we do not
          use third-party advertising trackers on this site.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="6. Cookies and browser signals">
        {siteConfig.analyticsReady ? (
          <p>
            The site uses cookie-free analytics for aggregate traffic and the
            coarse interaction events described above. It does not use those
            analytics to identify visitors or track them across unrelated sites.
            We do not use advertising cookies or behavioral advertising trackers.
          </p>
        ) : (
          <p>
            The current site does not deliberately set non-essential analytics or
            advertising cookies. We do not track visitors across unrelated sites,
            and other parties do not collect information through this site for
            behavioral advertising.
          </p>
        )}
        <p>
          Hosting, security, and content-delivery providers still receive the
          technical request data needed to deliver and protect the site. If we
          later add advertising technology, cross-site tracking, or non-essential
          cookies, we will update this notice and provide choices where required.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="7. How long information is kept">
        <p>
          We keep inquiry and estimate-delivery records only for as long as
          needed to respond, assess a possible engagement, maintain business
          records, and protect the service. Our working retention period for an
          inactive inquiry is no more than 24 months after the last substantive
          interaction, unless a longer period is needed for a contract, legal
          obligation, dispute, or security matter.
        </p>
        <p>
          Information about people we contact directly is kept as described in
          section 2. Other marketing contact information is kept until you opt
          out or it is no longer useful. We may retain a minimal suppression record so that we
          continue to honor an opt-out. Technical logs are retained according to
          provider settings and are removed or aggregated when no longer needed.
        </p>
      </LegalSection>

      <LegalSection id="security" title="8. Security">
        <p>
          We use reasonable administrative, technical, and organizational
          safeguards appropriate to the information and the size of the service.
          No internet transmission or storage system is completely secure, so
          we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection id="transfers" title="9. International transfers">
        <p>
          We are based in the United States, and our service providers may
          process information in the United States and other countries. Where
          required, we use contractual or other recognized safeguards for these
          transfers. Privacy protections in those countries may differ from
          those where you live.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="10. Your choices and rights">
        <p>
          You may ask us to access, correct, or delete personal information we
          hold about you, or ask where we obtained it. You may also opt out of
          marketing at any time using the unsubscribe method in an email or by
          contacting us. Where European or UK law applies, your right to object
          to direct marketing is absolute: when you object, we stop. We may need to
          verify your identity before completing a request.
        </p>
        <p>
          Depending on where you live and whether the relevant law applies to
          us, you may also have rights to restrict or object to processing,
          receive a portable copy, withdraw consent, appeal a decision, or make
          a complaint to your local data-protection authority. We will not
          discriminate against you for exercising an applicable privacy right.
        </p>
        <p>
          We do not currently sell personal information or use it for targeted
          advertising, so there is no separate sale or targeted-advertising
          opt-out to provide.
        </p>
      </LegalSection>

      <LegalSection id="children" title="11. Children">
        <p>
          This business-to-business site is not directed to children under 16,
          and we do not knowingly collect personal information from them. If you
          believe a child provided information, contact us so we can review and
          remove it where appropriate.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="12. Changes to this notice">
        <p>
          We may update this notice as the site or our legal obligations change.
          We will post the updated notice here, revise its effective date, and
          provide additional notice when a material change requires it.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="13. Contact and privacy requests">
        <p>
          Use our <Link href="/#discuss">contact form</Link> for privacy, security,
          or other requests. Please identify the type of request in your
          message. You may also write to the mailing address below.
        </p>
        <LegalContactDetails />
      </LegalSection>
    </LegalPageShell>
  )
}
