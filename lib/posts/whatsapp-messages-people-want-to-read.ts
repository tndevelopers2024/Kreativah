import photo from "@/images/get-found.jpg";
import type { Post } from ".";

export const messagesPeopleWantToRead: Post = {
  slug: "whatsapp-messages-people-want-to-read",
  title: "Write WhatsApp messages people want to read",
  summary: "Ask first, keep it short and know when to stop.",
  topic: "WhatsApp and email",
  service: "content-email-whatsapp",
  date: "2026-12-29",
  photo,
  intro: [
    "Your message lands between one from a sister and one from the school group. That is why it gets read. It is also why a bad one gets you blocked so quickly.",
    "These habits keep you on the right side of that line. They work just as well for email.",
  ],
  sections: [
    {
      heading: "Ask first",
      body: [
        "Buying a list of numbers, or adding everyone who has ever called you, is the quickest way to get blocked. It is also against the rules. WhatsApp says a business may only message people who have given it their number and agreed to hear from it.",
        "Asking is easy. Put a line on the bill, a tick box on the form or a QR code at the counter. Say what you will send and how often: “New arrivals and offers, twice a month.” Keep a note of who said yes.",
      ],
    },
    {
      heading: "Have a reason to write",
      body: [
        "Before you type, finish this sentence: “They will be glad I sent this because…” If you cannot, wait until you can. Good reasons look like this:",
        {
          list: [
            "Their order is ready.",
            "Something they asked about is back in stock.",
            "An offer ends soon, on a real date.",
            "Their next service is due.",
            "You will be closed on a day they usually come.",
          ],
        },
      ],
    },
    {
      heading: "Write it like a person",
      body: [
        "Use their name, say the main thing in the first line, and stop. Nobody needs capital letters or a row of exclamation marks.",
        {
          example: "The same offer, written twice",
          rows: [
            ["Instead of", "“DEAR CUSTOMER!!! GRAND FESTIVAL SALE!!! FLAT 20% OFF!!! HURRY!!!”"],
            ["Write", "“Hi Priya, the cotton sarees you asked about are back, with 20% off until Sunday. Shall I keep two aside for you?”"],
          ],
        },
        "End with a question, so that it is easy to reply. Then be there when they do.",
      ],
    },
    {
      heading: "Let some messages send themselves",
      body: [
        "A few messages are the same every time. Set these up once:",
        {
          list: [
            "**Welcome.** Straight after they sign up, saying what to expect.",
            "**Reminder.** The day before an appointment or a delivery.",
            "**Thank you.** A day or two after they buy, with care tips or a link for [a Google review](/blog/get-found-near-you).",
          ],
        },
        "If you send through the WhatsApp Business Platform, you can reply freely for 24 hours after a customer’s last message. After that, you can only send templates that WhatsApp has approved, so get yours approved before the busy season.",
      ],
    },
    {
      heading: "Make it easy to stop",
      body: [
        "Say how to stop, inside the message: “Reply STOP and we will not write again.” Then do it the same day. WhatsApp expects you to respect every such request.",
        { tip: "If fewer people answer each time, send less, not more." },
      ],
    },
  ],
  short: [
    "Write only to people who have said yes.",
    "Send one useful thing, and say it in the first line.",
    "Write to one person, by name.",
    "Stop as soon as someone asks.",
  ],
};
