import "./globals.css";

export const metadata = {
  title: "TiaraChat - A Suffian Bakar Project",
  description: "Chat with Tiara",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}