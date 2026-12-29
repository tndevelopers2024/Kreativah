import together from "@/images/planning.jpg";
import photo from "@/images/post-brief-new.jpg";
import type { Post } from ".";

export const briefADesigner: Post = {
  slug: "brief-a-designer",
  title: "How to brief a designer in five lines",
  summary: "A short brief saves more time than a long meeting.",
  topic: "Design",
  service: "graphic-design",
  date: "2026-12-29",
  photo,
  intro: [
    "“Make it modern.” “Something that catches the eye.” “You know what I mean.” Plenty of design work begins with a brief like that, and then the first draft misses.",
    "It misses because the designer had to guess. Five lines on paper take the guessing away. They also give you something better to judge the design by than whether you like the colour.",
  ],
  sections: [
    {
      heading: "Who it is for",
      body: [
        "Describe one person, the way you would describe a customer you know. “Women aged 25 to 45” is a row in a spreadsheet. “A mother buying return gifts for twenty children, short of time and watching the price” is somebody a designer can picture.",
      ],
    },
    {
      heading: "What to say",
      body: [
        "Choose one message. A poster has about as long as it takes to walk past it. If the offer, the new branch, the anniversary and the phone number are all shouting, none of them gets heard.",
        "Write it the way you would say it across the counter. The designer can tidy the words. They cannot work out what you meant.",
      ],
    },
    {
      heading: "Where it will be seen",
      body: [
        "One design does not suit every place. Say where this one is going, with the exact size if you have it.",
        {
          list: [
            "**On a phone.** Tall, with few words, and readable without zooming in.",
            "**On a counter.** People stand close, so there is room for prices and details.",
            "**On a hoarding.** Seen from a moving bus. One picture and a handful of words.",
            "**In print.** Before design begins, ask the printer for the size, the trim margin and the kind of file they need.",
          ],
        },
      ],
    },
    {
      heading: "What to do next",
      body: [
        "Ask people for one thing: call, visit, order or message. Then send the designer whatever that needs, such as the phone number, the map link or the QR code.",
        "Check every digit yourself. It is a dull job until ten thousand leaflets arrive with the wrong number.",
      ],
    },
    {
      heading: "When you need it",
      body: [
        "Give the real date and the reason for it. “By the 10th, because the printer needs a week before Diwali” is more use than “urgent”.",
        "Leave time for one round of changes, and collect everyone’s comments before you send them. Five messages from four people over three days is how a small job turns into a long one.",
      ],
    },
    {
      heading: "All five together",
      body: [
        "Here is how it might look for a sweet shop getting ready for Diwali. It takes ten minutes to write, and it answers most of what a designer would ring you to ask.",
        {
          example: "A finished brief",
          rows: [
            ["Who", "Families nearby who send sweets to relatives at Diwali."],
            ["Message", "Order your gift boxes early and we will deliver them for you."],
            ["Where", "WhatsApp, and an A4 sheet on the counter."],
            ["Next step", "Message us on WhatsApp. Number and QR code attached."],
            ["When", "By the 5th. We start taking orders on the 10th."],
          ],
        },
        { photo: together, alt: "Two people going over their notes at a table with a laptop", caption: "Go through the five lines together once, before any design begins." },
        { tip: "Send two or three designs you like, and say what you like about each. “The big photo” helps. “Something like this” does not." },
      ],
    },
  ],
  short: [
    "One person, one message and one thing to do.",
    "Every place it will be seen, with sizes.",
    "The real date, and the reason for it.",
    "All the comments together, in one go.",
  ],
};
