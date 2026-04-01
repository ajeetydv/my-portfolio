
"use client "
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AOSProvider from './webcomponents/AOSProvider'
import "./globals.css";
import './style.css';
import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
}); 

export const metadata: Metadata = {
  title: "Ajeet Kumar Yadav Portfolio",
  description: "Ajeet Kumar Yadav Front-End-Developer Delhi/Noida",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=0" />
	<title>{`${metadata.title}`}</title>
  <meta  name="description" content={`${metadata.description}`}/>
	  

    <link href="https://maxcdn.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css?ver=5.3.2" rel="stylesheet" type="text/css" />
  
    <link href="https://kit-pro.fontawesome.com/releases/v5.11.2/css/pro.min.css?ver=5.3.2" rel="stylesheet" type="text/css" />
	

 <link
  href="https://cdn.quilljs.com/1.3.6/quill.snow.css"
  rel="stylesheet"
/>
  
</head>	

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
     suppressHydrationWarning >
      
        <AOSProvider>{children}</AOSProvider>
        
      </body>
    </html>
  ); 
}
