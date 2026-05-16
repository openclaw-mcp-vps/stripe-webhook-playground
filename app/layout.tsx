import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Webhook Playground — Test Webhooks Without Deploying",
  description: "Local webhook testing environment for Stripe events. Simulate payloads, validate responses, and replay events without ngrok."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="685517bb-4257-4ebf-9d53-4825abfc8a34"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-mono">
        {children}
      </body>
    </html>
  );
}
