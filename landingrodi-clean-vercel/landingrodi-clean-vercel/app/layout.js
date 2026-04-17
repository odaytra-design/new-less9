export const metadata = {
  title: "LandingRodi",
  description: "AI SaaS for landing copy generation"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
