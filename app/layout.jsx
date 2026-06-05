import "./globals.css";

export const metadata = {
  title: "Enhance Next SSR Smoke",
  description: "Disposable Next.js fixture for Enhance provider onboarding smoke tests.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
