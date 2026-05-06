import { Inter } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/redux/redux_useclient_export";
import 'antd/dist/antd.css'

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Superagent — Bedrock chat",
  description:
    "Portfolio project: Next.js chat with Amazon Bedrock, knowledge base upload, and agent streaming.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
