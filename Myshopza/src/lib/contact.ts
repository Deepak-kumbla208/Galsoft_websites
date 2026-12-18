/**
 * Where demo requests go. Used by the home page. The form sends through public/contact.php, which has its own copy of the
 * address (SEND_TO): change both together.
 * While `email` is empty the demo form is switched off; while `whatsapp` is empty the WhatsApp button is hidden.
 */
export const CONTACT = {
  /** e.g. "hello@example.com" */
  email: "support@myshopza.com",
  /** Country code and number, digits only, e.g. "6580000000" */
  whatsapp: "",
};

export type DemoField = "name" | "email" | "phone" | "address" | "message";

/** A mailto link with the demo request written out: the form offers it when a message could not be sent. */
export function demoMailto(to: string, value: (field: DemoField) => string) {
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
