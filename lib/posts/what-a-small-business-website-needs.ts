import photo from "@/images/analytics.jpg";
import type { Post } from ".";

export const whatAWebsiteNeeds: Post = {
  slug: "what-a-small-business-website-needs",
  title: "What a small business website needs",
  summary: "Less than you might think. Start with what people came to find out.",
  topic: "Websites",
  service: "website-app-development",
  date: "2026-12-29",
  photo,
  intro: [
    "Someone hears your name and looks you up. They want to know whether you are real, what you do, roughly what it costs and how to reach you. That is usually all.",
    "A website that answers those four things quickly has done most of its job. Get them right before you spend on anything clever.",
  ],
  sections: [
    {
      heading: "Say what you do first",
      body: [
        "A visitor should know what you do, and where, before they scroll. Many home pages use that space to say welcome.",
        {
          example: "The first line on the page",
          rows: [
            ["Instead of", "“Welcome to our website. We are a leading provider of quality solutions.”"],
            ["Write", "“Modular kitchens, measured, built and fitted in your home.”"],
            ["Button", "“Book a free measurement”"],
          ],
        },
        "Put a real photo of your work beside it. One button is enough, for the thing you most want people to do.",
      ],
    },
    {
      heading: "Answer what people ask",
      body: [
        "Write down the questions you hear on the phone every week, and answer them on the site in plain words.",
        {
          list: [
            "**What do you do?** One page for each main service, with examples of your work.",
            "**What does it cost?** If you cannot give a price, give a range, or say what it depends on.",
            "**Where are you, and when are you open?** The address, a map, your hours and the areas you serve.",
            "**Who are you?** Names and faces. People like to know who will turn up at the door.",
            "**What happens after I call?** Two lines are enough.",
          ],
        },
      ],
    },
    {
      heading: "Make it quick on a phone",
      body: [
        "Open the site on your own phone, away from the Wi-Fi, and count. Google calls a page good when its main part shows within two and a half seconds.",
        "Then put the address into Google’s PageSpeed Insights. It tests the page for phones and computers, and lists what is slowing it down. Large photos are a common cause. One picture straight from a camera can weigh more than the rest of the page together.",
        "While you have the phone in your hand, press the buttons with your thumb and tap the phone number. It should start a call.",
      ],
    },
    {
      heading: "Make it easy to reach you",
      body: [
        "Put your number, WhatsApp and a short form within reach on every page. Ask for a name, a phone number and what they need. Each extra box gives someone a reason to stop.",
        { tip: "Send yourself an enquiry on the first of every month. Forms do break, and nobody rings to tell you." },
      ],
    },
    {
      heading: "Keep the keys",
      body: [
        "Register the domain in your own name. Keep the logins for the domain, the hosting and the website together in one safe place. If you change the people who look after your site, it should stay with you.",
        "Make sure, too, that someone on your side can change a price or put up a holiday notice without waiting for a developer.",
      ],
    },
  ],
  short: [
    "Say what you do, and where, in the first line.",
    "Answer the questions you hear every week.",
    "Test the speed and the buttons on a real phone.",
    "Be easy to reach from every page, and test the form each month.",
    "Own your domain and your logins.",
  ],
};
