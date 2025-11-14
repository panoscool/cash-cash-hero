/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-head-element */

type Props = {
  resetUrl: string;
};

export const ResetPasswordEmail = ({ resetUrl }: Props) => (
  <html dir="ltr" lang="en">
    <head>
      <link rel="preload" as="image" href="https://www.cchero.net/logo.png" />
      <meta content="text/html; charset=UTF-8" httpEquiv="Content-Type" />
      <meta name="x-apple-disable-message-reformatting" />
    </head>
    <body
      style={{
        backgroundColor: "rgb(246,249,252)",
        fontFamily:
          'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
        paddingTop: 40,
        paddingBottom: 40,
        width: "100%",
      }}
    >
      <div
        style={{
          display: "none",
          overflow: "hidden",
          lineHeight: "1px",
          opacity: 0,
          maxHeight: 0,
          maxWidth: 0,
        }}
      >
        Reset your password
        <div>{" ‌​‍‎‏﻿".repeat(100)}</div>
      </div>

      <table
        align="center"
        width="100%"
        border={0}
        cellPadding={0}
        cellSpacing={0}
        role="presentation"
        style={{
          backgroundColor: "rgb(255,255,255)",
          borderRadius: 8,
          padding: 32,
          margin: "0 auto",
          maxWidth: 465,
        }}
      >
        <tbody>
          <tr style={{ width: "100%" }}>
            <td>
              <table
                align="center"
                width="100%"
                border={0}
                cellPadding={0}
                cellSpacing={0}
                role="presentation"
                style={{ textAlign: "center", marginBottom: 32 }}
              >
                <tbody>
                  <tr>
                    <td>
                      <img
                        src="https://www.cchero.net/logo.png"
                        alt="Cash Cash Hero Logo"
                        width={54}
                        height={64}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>

              <h1
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "rgb(51,51,51)",
                  textAlign: "center",
                  marginBottom: 24,
                }}
              >
                Reset your password
              </h1>

              <p
                style={{
                  fontSize: 16,
                  lineHeight: "24px",
                  color: "rgb(85,85,85)",
                  marginBottom: 24,
                  marginTop: 16,
                }}
              >
                We received a request to reset your password. Click the button
                below to continue.
              </p>

              <table
                align="center"
                width="100%"
                border={0}
                cellPadding={0}
                cellSpacing={0}
                role="presentation"
                style={{ textAlign: "center", marginBottom: 16 }}
              >
                <tbody>
                  <tr>
                    <td>
                      <a
                        href={resetUrl}
                        style={{
                          backgroundColor: "rgb(0,112,243)",
                          color: "rgb(255,255,255)",
                          borderRadius: 8,
                          paddingTop: 12,
                          paddingBottom: 12,
                          paddingLeft: 24,
                          paddingRight: 24,
                          fontSize: 16,
                          fontWeight: 500,
                          textDecorationLine: "none",
                          textAlign: "center",
                          boxSizing: "border-box",
                          lineHeight: "100%",
                          display: "inline-block",
                          maxWidth: "100%",
                          paddingInline: 24,
                        }}
                        target="_blank"
                      >
                        <span>{/*[if mso]...*/}</span>
                        <span
                          style={{
                            display: "inline-block",
                            lineHeight: "120%",
                          }}
                        >
                          Reset password
                        </span>
                        <span>{/*[if mso]...*/}</span>
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>

              <p
                style={{
                  fontSize: 14,
                  lineHeight: "20px",
                  color: "rgb(102,102,102)",
                  marginBottom: 24,
                  textAlign: "center",
                  marginTop: 16,
                }}
              >
                If the button doesn&#x27;t work, copy and paste this link:
                <br />
                <a
                  href={resetUrl}
                  style={{
                    color: "rgb(0,112,243)",
                    wordBreak: "break-all",
                  }}
                >
                  {resetUrl}
                </a>
              </p>

              <p
                style={{
                  fontSize: 16,
                  lineHeight: "24px",
                  color: "rgb(85,85,85)",
                  marginBottom: 24,
                  marginTop: 16,
                }}
              >
                If you didn&#x27;t request the password reset, you can safely
                ignore this email.
              </p>

              <p
                style={{
                  fontSize: 14,
                  color: "rgb(136,152,170)",
                  marginTop: 32,
                  marginBottom: 16,
                  lineHeight: "24px",
                }}
              >
                &copy; {new Date().getFullYear()} Cash Cash Hero
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </body>
  </html>
);
