import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import * as content from "@/content/legal/support";

/** The Support page, exactly as in the approved site export (myshopza-website.zip, 17 December 2026). */

export const metadata: Metadata = {
  title: { absolute: "Support | MyShopza" },
  description: "Get help with a MyShopza order, your account, the app or your shop, and delete your account.",
};

export default function SupportPage() {
  return <LegalPage content={content} />;
}
