/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-head-element */

type Props = {
  code: string;
};

export const OtpEmail = ({ code }: Props) => (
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
        Your verification code is: {code}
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
                Verification Code
              </h1>

              <p
                style={{
                  fontSize: 16,
                  color: "rgb(75,85,99)",
                  marginBottom: 16,
                  lineHeight: "24px",
                  marginTop: 16,
                }}
              >
                Please use the following verification code to complete your
                action:
              </p>

              <table
                align="center"
                width="100%"
                border={0}
                cellPadding={0}
                cellSpacing={0}
                role="presentation"
                style={{
                  textAlign: "center",
                  marginTop: 24,
                  marginBottom: 24,
                }}
              >
                <tbody>
                  <tr>
                    <td>
                      <p
                        style={{
                          backgroundColor: "rgb(243,244,246)",
                          display: "inline-block",
                          paddingTop: 16,
                          paddingBottom: 16,
                          paddingLeft: 24,
                          paddingRight: 24,
                          borderRadius: 8,
                          fontWeight: 700,
                          fontSize: 32,
                          letterSpacing: 4,
                          color: "rgb(31,41,55)",
                          borderWidth: 1,
                          borderColor: "rgb(229,231,235)",
                          lineHeight: "24px",
                          marginBottom: 16,
                          marginTop: 16,
                        }}
                      >
                        {code}
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>

              <table
                align="center"
                width="100%"
                border={0}
                cellPadding={0}
                cellSpacing={0}
                role="presentation"
              >
                <tbody>
                  <tr>
                    <td>
                      <p
                        style={{
                          fontSize: 16,
                          color: "rgb(75,85,99)",
                          marginBottom: 24,
                          lineHeight: "24px",
                          marginTop: 16,
                        }}
                      >
                        If you didn&#x27;t request this code, you can safely
                        ignore this email.
                      </p>
                      <p
                        style={{
                          fontSize: 14,
                          color: "rgb(107,114,128)",
                          marginBottom: 12,
                          lineHeight: "24px",
                          marginTop: 16,
                        }}
                      >
                        For security reasons, never share this code with anyone.
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>

              <table
                align="center"
                width="100%"
                border={0}
                cellPadding={0}
                cellSpacing={0}
                role="presentation"
                style={{
                  borderTopWidth: 1,
                  borderColor: "rgb(229,231,235)",
                  paddingTop: 20,
                }}
              >
                <tbody>
                  <tr>
                    <td>
                      <p
                        style={{
                          fontSize: 12,
                          color: "rgb(156,163,175)",
                          margin: 0,
                          lineHeight: "24px",
                        }}
                      >
                        &copy; {new Date().getFullYear()} Cash Cash Hero
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </body>
  </html>
);
