import budget from "@/images/post-ads.jpg";
import photo from "@/images/post-ads-new.jpg";
import type { Post } from ".";

export const beforeYouRunAds: Post = {
  slug: "before-you-run-ads",
  title: "What to check before you run your first ad",
  summary: "An ad brings people to your door. These decide whether they come in.",
  topic: "Advertising",
  service: "paid-advertising",
  date: "2026-12-29",
  photo,
  intro: [
    "You can set up an ad in ten minutes. That is part of the trouble. It is easy to press the button on Friday, spend ₹5,000 over the weekend and have nothing to show on Monday but a few hundred clicks.",
    "Most of what decides the result is in place before the ad goes live. These four checks cost nothing, so do them first.",
  ],
  sections: [
    {
      heading: "Decide what counts",
      body: [
        "Pick the one thing you want people to do. It could be a call, a WhatsApp message, an order or a booking. Then make sure you can count it. If it is calls, ask each caller where they saw you and note it down. If it is a form, check that every one sent shows up in your ad account.",
        "Likes are pleasant, but they do not pay the rent. Judge the ad by the one action you picked, and work out what that action is worth to you.",
        {
          example: "What does one customer cost?",
          rows: [
            ["You spend", "₹5,000"],
            ["25 people message", "Each message cost you ₹200"],
            ["5 of them buy", "Each customer cost you ₹1,000"],
            ["So ask yourself", "Do I earn more than ₹1,000 from a new customer?"],
          ],
          note: "Made-up numbers, to show the sum. Put in your own.",
        },
      ],
    },
    {
      heading: "Check the page they land on",
      body: [
        "Open the page on your phone, using mobile data and not the office Wi-Fi. If you are still waiting after three or four seconds, so are your customers, and some of them will have left.",
        "Now read it as a stranger would. The page should carry on from the ad. If the ad promised free delivery on sofas, the first thing people see should be sofas and free delivery, not a welcome message.",
        "Google looks at this as well. When it rates a search ad it considers three things: how likely people are to click, how well the ad fits the search, and how useful the page is once they arrive.",
        "Finish with one clear button, for the action you picked.",
      ],
    },
    {
      heading: "Be ready to reply",
      body: [
        "Someone who answers an ad has often written to two or three businesses at once. The first useful reply has a head start. So settle this before the ad begins:",
        {
          list: [
            "**Who answers,** and who takes over when they are away.",
            "**How fast.** Within the hour is a fair aim during the day.",
            "**What they send.** Keep prices, photos and directions ready to go.",
          ],
        },
        "If nobody can reply on a Sunday, do not run the ad on a Sunday.",
      ],
    },
    {
      heading: "Start small",
      body: [
        "Make two or three versions that differ in one clear way, such as the photo or the opening line. If you change everything at once, you will not know what made the difference.",
        { photo: budget, alt: "A hand writing in a notebook, with a calculator beside it", caption: "Begin with an amount you can afford to lose. The first ad is there to teach you something." },
        "Give them the same modest budget and leave them alone for a week or two. The ad platforms need time to learn who responds, and changing things every evening sends them back to the start.",
        "After that, put the money behind the version that brings enquiries and stop the others. Raise the budget in steps, and check at each step that the cost of a customer has not gone up with it.",
        { tip: "Keep one sheet with the date, the budget and the result of every ad. After four or five, you will be choosing from what you know and not from what you hope." },
      ],
    },
  ],
  short: [
    "Pick one action, count it, and know what a customer is worth.",
    "See that the page is quick, matches the ad and has one clear button.",
    "Decide who replies, and how fast.",
    "Test two or three versions on a small budget, then back the best one.",
  ],
};
