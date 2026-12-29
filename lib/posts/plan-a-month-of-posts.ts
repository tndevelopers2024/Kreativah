import kitchen from "@/images/food.jpg";
import photo from "@/images/post-plan.jpg";
import type { Post } from ".";

export const planAMonthOfPosts: Post = {
  slug: "plan-a-month-of-posts",
  title: "Plan a month of posts in one sitting",
  summary: "Stop deciding what to post every morning.",
  topic: "Social media",
  service: "social-media-marketing",
  date: "2026-12-29",
  photo,
  intro: [
    "It is ten in the morning. The shop is open, the phone is ringing, and someone still has to think of a post. So a “Good morning” picture goes up, or nothing does. By the third week the page has gone quiet.",
    "Two hours, once a month, puts an end to that. Take a notebook, a calendar and the person who talks to your customers most.",
  ],
  sections: [
    {
      heading: "List what people ask",
      body: [
        "Start with the questions you answer every week. Do you deliver? How long does it take? Which size should I buy? Each answer is a post, and you already know what to say.",
        "Then add what the month brings: a festival, new stock, the week schools reopen. Twelve good ideas will carry you through a month.",
      ],
    },
    {
      heading: "Choose a few themes",
      body: [
        "Three or four are enough. They keep the page varied, and you never start from a blank sheet.",
        {
          list: [
            "**What you sell.** One thing at a time, shown in use.",
            "**How you work.** The kitchen, the workshop, the packing table.",
            "**Answers.** One question from your list.",
            "**People.** Your team, and customers who have said yes to being shown.",
          ],
        },
        { photo: kitchen, alt: "Gloved hands serving food from a row of bowls", caption: "How you work is worth showing. People like to see things being made." },
      ],
    },
    {
      heading: "Put them on a calendar",
      body: [
        "Give each theme its own day. Three posts a week that you can keep up will do more for you than seven that stop by the 10th.",
        {
          example: "One month, three posts a week",
          rows: [
            ["Week 1", "The bestseller in use. How it is made. Do you deliver?"],
            ["Week 2", "What has just come in. The person who packs your order. Which size should I buy?"],
            ["Week 3", "The festival offer. A morning in the workshop. How long does it take?"],
            ["Week 4", "Two products side by side. A customer’s photo. What to do if something goes wrong."],
          ],
        },
        "Meta Business Suite lets you schedule posts for Facebook and Instagram in advance, so the whole month can go in on the same day.",
      ],
    },
    {
      heading: "Shoot in one go",
      body: [
        "With the list in hand, you know exactly which pictures you need. Set aside half a day, clear a table beside a window and take them all. Hold the phone upright, since stories and reels fill the whole screen.",
        "Take everything three ways: on its own, close up and in someone’s hands. The spare ones will save you in a busy week. If you are bringing in a photographer, read [how to prepare for a product shoot](/blog/prepare-for-a-product-shoot) first.",
      ],
    },
    {
      heading: "Leave space",
      body: [
        "Keep two or three days empty. Something will happen that deserves a post, and it will not be in the plan.",
        "Keep ten minutes a day for comments and messages too. A question with no answer sits under your post for everyone to see.",
        { tip: "At the end of the month, find the three posts that brought the most messages, not the most likes. Plan more of those." },
      ],
    },
  ],
  short: [
    "Write down what customers ask. That is your list.",
    "Pick three or four themes and give each its own day.",
    "Shoot everything in half a day, then schedule it.",
    "Leave a few gaps, and reply every day.",
  ],
};
