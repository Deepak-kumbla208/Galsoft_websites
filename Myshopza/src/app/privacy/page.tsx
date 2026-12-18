import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import * as content from "@/content/legal/privacy";

/** The Privacy Policy page, exactly as in the approved site export (myshopza-website.zip, 17 December 2026). */

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | MyShopza" },
  description: "How MyShopza collects, uses, shares and deletes personal data in its apps, shop portal and website.",
};

export default function PrivacyPage() {
  return <LegalPage content={content} />;
}
