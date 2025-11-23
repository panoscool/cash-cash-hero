"use client";

import { Box, Container, Typography } from "@mui/material";
import { MAX_WIDTH } from "@/components/home/common";
import { PageFooter } from "@/components/layout-public/footer";
import { AppHeader } from "@/components/layout-public/header";
import { PageWrapper } from "@/components/layout-public/page-layout";
import { generateListIndex } from "@/lib/utils/list-index";

const userData = [
  "Email address (required)",
  "Name (required)",
  "Profile image (optional)",
];

const autoData = [
  "Browser and device type",
  "Operating system",
  "Pages visited and time spent on the site",
];

const infoUsage = [
  "Provide and maintain core features (expense/income tracking, analytics)",
  "Authenticate users securely",
  "Monitor platform performance and usage trends",
  "Debug and improve service reliability",
  "Respond to user inquiries",
];

const processingData = [
  {
    title: "Consent",
    description: "When you voluntarily submit personal information",
  },
  {
    title: "Contract",
    description: "To deliver requested services to registered users",
  },
  {
    title: "Legitimate Interests",
    description: "To improve our platform and monitor service usage",
  },
];

const rights = [
  "Access the personal data we hold about you",
  "Correct inaccurate or outdated information",
  "Request deletion of your account and data",
  "Object to or restrict certain types of data processing",
];

const security = [
  "HTTPS encryption",
  "Authentication safeguards",
  "Secure data storage and access controls",
];

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <Container component="section" maxWidth={MAX_WIDTH}>
        <AppHeader />

        <Box sx={{ paddingBlock: 4 }}>
          <Typography gutterBottom variant="h2">
            Privacy and Cookies Policy
          </Typography>

          <Typography sx={{ marginBottom: 2 }}>
            <strong>Effective Date:</strong> May 5, 2025
          </Typography>

          <Typography gutterBottom>
            At cchero.net, we respect your privacy and are committed to being
            transparent about how we handle your data. This Privacy and Cookies
            Policy explains what information we collect, why we collect it, and
            how we use it to deliver and improve our services.
          </Typography>

          <Typography gutterBottom>
            Our platform allows users to manually track income, expenses, and
            group-based balances without connecting to any banks or external
            financial institutions. We aim to make managing finances simpler and
            more private for individuals and groups alike.
          </Typography>

          <Typography sx={{ marginBottom: 4 }}>
            By using our website, you agree to the practices described in this
            policy. If you have any questions or concerns, you can always reach
            out to us directly.
          </Typography>

          <Typography variant="h3" sx={{ marginBottom: 2 }}>
            1. Information We Collect
          </Typography>

          <Typography fontWeight="bold" sx={{ marginBottom: 2 }}>
            a. Personal Information
          </Typography>
          <Typography>
            We collect the following data directly from users:
          </Typography>
          <ul>
            {userData.map((item) => (
              <li key={generateListIndex(item)}>
                <Typography>{item}</Typography>
              </li>
            ))}
          </ul>

          <Typography fontWeight="bold" sx={{ marginBottom: 2 }}>
            b. Automatically Collected Information
          </Typography>
          <Typography>
            When you use our services, we automatically collect limited
            information, such as:
          </Typography>
          <ul>
            {autoData.map((item) => (
              <li key={generateListIndex(item)}>
                <Typography>{item}</Typography>
              </li>
            ))}
          </ul>

          <Typography sx={{ marginBottom: 4 }}>
            This data may be collected through trusted third-party tools for
            analytics and performance monitoring purposes.
          </Typography>

          <Typography gutterBottom variant="h3">
            2. How We Use Information
          </Typography>
          <Typography>We use collected information to:</Typography>
          <ul>
            {infoUsage.map((item) => (
              <li key={generateListIndex(item)}>
                <Typography>{item}</Typography>
              </li>
            ))}
          </ul>

          <Typography sx={{ marginBottom: 4 }}>
            We do <strong>not</strong> access, link to, or store any financial
            institution data. All income and expense records are manually
            entered by users.
          </Typography>

          <Typography gutterBottom variant="h3">
            3. Legal Bases for Processing
          </Typography>
          <Typography>We process your data based on:</Typography>
          <ul>
            {processingData.map(({ title, description }) => (
              <li key={generateListIndex(title)}>
                <Typography>
                  <strong>{title}:</strong> {description}
                </Typography>
              </li>
            ))}
          </ul>

          <Typography gutterBottom variant="h3" sx={{ marginTop: 4 }}>
            4. Cookies and Tracking Technologies
          </Typography>
          <Typography>We use cookies strictly for:</Typography>
          <ul>
            <li>
              <Typography>
                <strong>Authentication:</strong> Maintaining user login sessions
                securely
              </Typography>
            </li>
            <li>
              <Typography>
                <strong>Analytics:</strong> Gathering usage data to improve
                performance
              </Typography>
            </li>
          </ul>

          <Typography fontWeight="bold">Managing Cookies</Typography>
          <Typography>
            You may control or disable cookies through your browser settings.
            Doing so may affect some site functionality.
          </Typography>
          <Typography sx={{ marginBottom: 4 }}>
            We do <strong>not</strong> use cookies for advertising or
            third-party tracking unrelated to analytics.
          </Typography>

          <Typography gutterBottom variant="h3">
            5. Sharing and Disclosure of Data
          </Typography>
          <Typography>
            We do <strong>not</strong> sell or rent your personal data. We may
            share limited information only with:
          </Typography>
          <ul>
            <li>
              <Typography>
                <strong>Service providers:</strong> Hosting and analytics
                providers
              </Typography>
            </li>
            <li>
              <Typography>
                <strong>Legal authorities:</strong> If required to comply with
                law, regulation, or court order
              </Typography>
            </li>
          </ul>
          <Typography sx={{ marginBottom: 4 }}>
            These third-party services are expected to handle data securely and
            in alignment with this policy.
          </Typography>

          <Typography gutterBottom variant="h3">
            6. Data Retention
          </Typography>
          <Typography sx={{ marginBottom: 4 }}>
            We retain personal information for as long as your account is active
            or as needed to provide our services. Upon your request or account
            deletion, we will delete your data unless legally required to retain
            it.
          </Typography>

          <Typography gutterBottom variant="h3">
            7. Your Rights
          </Typography>
          <Typography>
            Depending on your location, you may have the right to:
          </Typography>
          <ul>
            {rights.map((item) => (
              <li key={generateListIndex(item)}>
                <Typography>{item}</Typography>
              </li>
            ))}
          </ul>

          <Typography gutterBottom variant="h3" sx={{ marginTop: 4 }}>
            8. International Visitors
          </Typography>
          <Typography sx={{ marginBottom: 4 }}>
            If you are visiting from the European Union, United Kingdom, or
            other regions with privacy laws, please note that your information
            may be transferred to and stored in servers located outside your
            jurisdiction. We take steps to ensure appropriate safeguards are in
            place.
          </Typography>

          <Typography gutterBottom variant="h3">
            9. Security Measures
          </Typography>
          <Typography>
            We take your data seriously and apply technical and organizational
            security measures, including:
          </Typography>
          <ul>
            {security.map((item) => (
              <li key={generateListIndex(item)}>
                <Typography>{item}</Typography>
              </li>
            ))}
          </ul>

          <Typography gutterBottom variant="h3" sx={{ marginTop: 4 }}>
            10. Changes to This Policy
          </Typography>
          <Typography sx={{ marginBottom: 4 }}>
            We may update this Privacy and Cookies Policy from time to time.
            When we do, we’ll revise the &quot;Effective Date&quot; and notify
            users of significant changes through our website or email.
          </Typography>

          <Typography gutterBottom variant="h3">
            11. Contact
          </Typography>
          <Typography>
            If you have questions or concerns about this Privacy and Cookies
            Policy or your personal data, contact us at info@cchero.net
          </Typography>
        </Box>
      </Container>

      <PageFooter />
    </PageWrapper>
  );
}
