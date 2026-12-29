import photo from "@/images/post-brief.jpg";
import type { Post } from ".";

export const easyToRemember: Post = {
  slug: "make-your-business-easy-to-remember",
  title: "How to make your business easy to remember",
  summary: "People remember what they see again and again. So show them the same thing.",
  topic: "Branding",
  service: "branding-strategy",
  date: "2026-12-29",
  photo,
  intro: [
    "Cover the name on your last five posts. Would a regular customer still know they were yours? If the answer is no, the logo is probably not to blame.",
    "More often the posts, the bills and the board each look as if they came from a different shop. People remember what they see again and again, so the job is to look and sound the same everywhere. You can do most of it in an afternoon.",
  ],
  sections: [
    {
      heading: "Choose one thing to be known for",
      body: [
        "The fastest repair. The widest choice of silk. The dentist children do not mind. One thing is easier to remember than five.",
        "Write it as something a customer might say to a friend. If the shop next door could say it too, keep going.",
      ],
    },
    {
      heading: "Settle your colours and fonts",
      body: [
        "One main colour, one dark colour for text and plenty of white will take a small business a long way. Note down the exact codes. Without them, the red on your board and the red on your packets will never match.",
        "Do the same with fonts. Pick one for headings and one for everything else, and resist a new one for every festival.",
      ],
    },
    {
      heading: "Test the logo where it is small",
      body: [
        "Print your logo the size of a thumbnail, in black only, and stick it on the far wall. Can you still tell what it is? If not, it will not work on a stamp, a pen or a phone screen either.",
        "Then check that you have the right files:",
        {
          list: [
            "**A vector file** (SVG, AI or PDF) for printers and sign makers. It stays sharp at any size.",
            "**A PNG with a clear background** for screens.",
            "**A one-colour version** for stamps, stitching and engraving.",
          ],
        },
      ],
    },
    {
      heading: "Sound like the same person",
      body: [
        "Words are part of it. If your team greets people warmly and your website says “Kindly be informed”, it sounds like two different companies.",
        "Pick three words for how you talk, such as warm, direct and a little funny. Read everything against them before it goes out.",
      ],
    },
    {
      heading: "Put it all on one page",
      body: [
        "Write the rules on a single page. Give it to everyone who makes something for you: the printer, the sign painter, the person who runs your Instagram.",
        {
          example: "One page is enough",
          rows: [
            ["Known for", "Repairs returned the same day."],
            ["Colours", "Red, black and white, with the exact codes."],
            ["Fonts", "One for headings, one for everything else."],
            ["Logo", "Where it goes, how small it may be and what never to do to it."],
            ["Voice", "Warm, direct, no jargon."],
          ],
        },
        { tip: "Changing your look? Do it all within a few weeks and tell your regulars why. A new board with old bills makes people wonder if the shop has been sold." },
      ],
    },
  ],
  short: [
    "Pick one thing to be known for.",
    "Keep to one main colour and two fonts.",
    "Make sure the logo works small and in black.",
    "Write it all on one page, and share it.",
  ],
};
