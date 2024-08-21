export const metadata = {
  title: "Catfish Check",
  description: "Someone new keeps dodging video calls. Before you get attached, see where their photos show up.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
