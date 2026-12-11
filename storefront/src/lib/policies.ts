import { store } from "../store.config";

interface InformationPage {
  title: string;
  intro?: string;
  legal?: boolean;
  sections: { title: string; text: string; id?: string; href?: string; linkLabel?: string }[];
}

export const policies: Record<string, InformationPage> = {
  about: {
    title: `About ${store.name}`,
    intro: "Packaging for shops, studios and the things they send.",
    sections: [
      { title: "The range", text: "Choose a compact mailer for small goods, a regular shipping carton for larger orders, or a corrugated pad to line a box or separate layers. Product pages list the available sizes and prices." },
      { title: "Getting your order", text: "We offer standard home delivery. Choose cash on delivery or bank transfer during checkout.", href: "/delivery", linkLabel: "Delivery and payment" },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Ask about packaging, delivery, or an order you’ve placed.",
    sections: [
      { title: "Order enquiries", text: "Include your order number and the email address used at checkout. For a damaged parcel, tell us which items were affected and keep the packaging while we help." },
      { title: "Product enquiries", text: "Tell us what you plan to pack and the dimensions you need.", href: "/products", linkLabel: "See available sizes" },
    ],
  },
  delivery: {
    title: "Delivery and payment",
    intro: "Check delivery availability and the full cost before you place your order.",
    sections: [
      { title: "Home delivery", text: `We ship to ${store.deliveryArea}. Enter your address to see available delivery options and prices. Standard delivery is estimated to take ${store.shippingWindow} after dispatch. Bank transfer orders are dispatched after payment is received.` },
      { title: "Payment methods", id: "payment", text: "Choose cash on delivery to pay when your parcel arrives. For bank transfer, use the account details and order reference on the confirmation page." },
      { title: "Delivery questions", text: "Contact us with your order number if you need to check the status of an order or report a delivery issue.", href: "/contact", linkLabel: "Contact the shop" },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    sections: [
      { title: "How do I choose a size?", text: "Use the dimensions on the product page and leave room for any protective material you need inside the parcel." },
      { title: "Can I place an order without an account?", text: "Yes. Guest checkout requires an email and delivery address." },
      { title: "How can I pay?", text: "Choose cash on delivery or bank transfer when you review your order.", href: "/delivery#payment", linkLabel: "Payment details" },
      { title: "How do I return a product?", text: "Contact us with the order number and the items you want to return.", href: "/returns", linkLabel: "Returns and withdrawal" },
    ],
  },
  terms: {
    title: "Terms of sale",
    legal: true,
    sections: [
      { title: "Seller", text: "The seller’s details and contact information are listed in the legal notice.", href: "/legal-notice", linkLabel: "Legal notice" },
      { title: "Ordering", text: "Review your goods, delivery address, payment method and total before you submit an order. Keep the order number for enquiries." },
      { title: "Payment and delivery", text: "The checkout shows available payment and delivery methods and the amount payable. If paying by bank transfer, include the order reference with the payment.", href: "/delivery", linkLabel: "Delivery and payment" },
      { title: "Consumer rights", text: "Contact the seller for help with defective goods, returns, or withdrawal. Exercise of statutory rights is subject to the applicable consumer law.", href: "/returns", linkLabel: "Returns and withdrawal" },
    ],
  },
  privacy: {
    title: "Privacy policy",
    legal: true,
    sections: [
      { title: "Who handles your data", text: "See the legal notice for the shop operator’s details. Use the contact page for privacy questions and requests.", href: "/legal-notice", linkLabel: "Legal notice" },
      { title: "Checkout and fulfilment", text: "We use your email, name, delivery and billing address, optional phone number, and order details to take, fulfil and support your order. Delivery providers receive the details they need to deliver your parcel." },
      { title: "Cart, hosting and records", text: "The shop uses a cart identifier to keep your selections between visits. Hosting and delivery services process information to run the shop and fulfil purchases. Order records are retained for service and applicable record-keeping obligations.", href: "/cookies", linkLabel: "Cookie details" },
      { title: "Your choices and rights", text: "Contact us about access, correction, erasure or other data rights under the law that applies to your order. You can also contact your competent data protection authority.", href: "/contact", linkLabel: "Contact the shop" },
    ],
  },
  cookies: {
    title: "Cookie policy",
    legal: true,
    sections: [
      { title: "Cart", text: "carton_cart stores an identifier that connects this browser to your cart. It expires after 30 days or is cleared when checkout completes." },
      { title: "Order confirmation", text: "carton_receipt stores a signed summary for the confirmation page for one hour. It contains the order number, amount, currency and payment method." },
      { title: "Browser settings", text: "You can clear these cookies through your browser. Clearing them will remove access to your current cart and recent confirmation." },
    ],
  },
  returns: {
    title: "Returns and withdrawal",
    legal: true,
    sections: [
      { title: "Request a return", text: "Tell us which items you want to return and provide your order number. We’ll confirm the return address and explain the next steps." },
      { title: "Exercise your right of withdrawal", text: "If you have a statutory right of withdrawal, you can exercise it by sending a clear statement of your decision to the seller. Include the order date, receipt date, goods, your name and your address.", href: "/legal-notice", linkLabel: "Seller details" },
      { title: "Model withdrawal form", text: "Send a statement to the seller starting with ‘I give notice that I withdraw from my contract for the following goods’. List the goods, order and receipt dates, your name and address, and the date of the notice." },
      { title: "Damaged or incorrect items", text: "Contact us with your order number and a description of the issue. We’ll help you work out the next step." },
    ],
  },
  "legal-notice": {
    title: "Legal notice",
    legal: true,
    sections: [
      { title: "Shop operator", text: "The operator is responsible for this storefront, its catalogue, and order enquiries. Use the contact page to get in touch.", href: "/contact", linkLabel: "Contact the shop" },
    ],
  },
  accessibility: {
    title: "Accessibility",
    legal: true,
    sections: [
      { title: "Shopping with assistive technology", text: "You can navigate the shop and complete guest checkout using a keyboard. Checkout fields use visible labels, and order feedback appears on the page." },
      { title: "Request assistance", text: "If you encounter a barrier, let us know which page or checkout step you were using. We can help you with the product or order information you need." },
    ],
  },
};
