import "./globals.css";

export const metadata = {
  title: "Gerador Cashback",
  description: "Descubra o cashback da sua compra",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
