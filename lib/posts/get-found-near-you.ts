import photo from "@/images/post-found.jpg";
import shop from "@/images/retail.jpg";
import type { Post } from ".";

export const getFoundNearYou: Post = {
  slug: "get-found-near-you",
  title: "How to get found by people near you",
  summary: "Four things to fix on your Google listing before you spend anything on ads.",
  topic: "Local search",
  service: "seo-ai-search",
  date: "2026-12-29",
  photo,
  focus: "object-[50%_24%]",
  intro: [
    "Someone a few streets away types “cake shop near me” into their phone. Google answers with a map and a handful of names. If yours is missing, or the timings are wrong, they call the next one on the list and you never hear about it.",
    "That list is free to be on. Ads may appear beside it, but nobody can pay for a better place in the list itself. Google goes by relevance, distance and how well known a business is. You cannot move your shop. The other two you can work on, starting this week.",
  ],
  sections: [
    {
      heading: "Claim your listing",
      body: [
        "Your listing is called a Google Business Profile. Search for your business by name and town. If a profile is already there, look for the option to claim it. If nothing comes up, sign in to Google and create one.",
        "Google will then ask you to prove that the business is yours. That can be a call, a text, an email, a video or a code in the post. Google decides which of these you can use, and the check can take up to five working days.",
        { tip: "Use an account that belongs to the business, not to a cousin or someone who used to work for you. Getting a profile back from another person’s account takes time." },
      ],
    },
    {
      heading: "Get the basics right",
      body: [
        "Fill in everything Google asks for. The more it knows about you, the more searches it can match you with.",
        {
          list: [
            "**Name.** Exactly as it is on your board. Adding “best” or the name of your area is against Google’s rules, and can get the profile suspended.",
            "**Category.** The one that says what you are, as closely as possible. “Cake shop” tells Google more than “Shop”.",
            "**Address and phone.** Written the same way here, on your website and on your bills.",
            "**Hours.** Holidays too. Google has a separate setting for those, called special hours.",
          ],
        },
        "If you fix only one of these today, make it the hours. Someone who crosses town to find the shutter down will remember it.",
      ],
    },
    {
      heading: "Show the real place",
      body: [
        "Before people go somewhere new, they like to know what they are walking into. Start with the front of the building, taken from across the road, so they can recognise it. Then show the inside, the people who work there and the things you sell most.",
        { photo: shop, alt: "A hand going through richly embroidered red and gold fabric in a shop", caption: "Show the things people would come in for." },
        "A phone is good enough. Shoot in daylight, wipe the lens first, and leave out pictures from the internet. Add a few new ones every month, so anyone looking can see that the place is open and busy.",
      ],
    },
    {
      heading: "Ask for reviews and answer them",
      body: [
        "Reviews help twice. People read them before they choose, and Google counts them when it decides who to show.",
        "Ask soon after the sale, while the good feeling is fresh. Your profile can give you a link and a QR code that open the review form. Print the code for the counter, and send the link on WhatsApp. Do not offer a discount or a gift in return. Google counts that as a fake review and forbids it.",
        "Then answer all of them, the unhappy ones too. Everyone who looks you up later will read your reply, and a calm one says more about you than the complaint does.",
        {
          example: "Answering an unhappy review",
          rows: [
            ["They write", "“Waited 40 minutes for a cake that was supposed to be ready.”"],
            ["You reply", "“You are right, and I am sorry. We took on more orders than we could handle on Saturday, so we now stop at twenty a day. Please ask for me when you next come in.”"],
          ],
        },
      ],
    },
  ],
  short: [
    "Claim your Google Business Profile and get it verified.",
    "Use your real name, the closest category and the right hours.",
    "Add honest photos, and a few new ones each month.",
    "Ask every customer for a review, and answer each one.",
  ],
};
