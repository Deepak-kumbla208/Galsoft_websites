/**
 * Where demo requests go. Used by the home page and the products page.
 * While `email` is empty the demo form is switched off; while `whatsapp` is empty the WhatsApp button is hidden.
 */
export const CONTACT = {
  /** e.g. "hello@example.com" */
  email: "demo@myshopza.com",
  /** Country code and number, digits only, e.g. "6580000000" */
  whatsapp: "",
};

/** A mailto link with the demo request written out, ready for the visitor to send from their own email app. */
export function demoMailto(to: string, value: (field: "name" | "email" | "phone" | "address" | "message") => string) {
  const body = [
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    `Phone: ${value("phone")}`,
    `Shop address: ${value("address") || "Not given"}`,
    "",
    value("message"),
  ].join("\r\n");
  return `mailto:${to}?subject=${encodeURIComponent("MyShopza demo")}&body=${encodeURIComponent(body)}`;
}
