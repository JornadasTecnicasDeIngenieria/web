import React from "react";
import Head from "next/head";
import Header from "@components/Header";
import Footer from "@components/Footer";
import { EVENT_YEAR } from "data/config";

export const siteTitle = `JTI ${EVENT_YEAR} - Web del evento`;

export default function Layout({ children, home, page }) {
  return (
    <>
      <header>
        <Header />
      </header>

      <Head>
        <link rel="icon" href="/images/favicon.ico" />
      </Head>

      <main>{children}</main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}
