import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import * as content from "@/content/legal/terms";

/** The Terms & Conditions page, exactly as in the approved site export (myshopza-website.zip, 17 December 2026). */

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | MyShopza" },
  description: "The terms for using the MyShopza apps, shop portal and website, for customers and for shops.",
};

export default function TermsPage() {
  return <LegalPage content={content} />;
}
