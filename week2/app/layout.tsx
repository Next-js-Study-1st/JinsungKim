import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Week2 App Router",
  description: "Next.js App Router 기반 인스타 스타일 SNS 예제",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        {children}
        {modal}
      </body>
    </html>
  );
}
