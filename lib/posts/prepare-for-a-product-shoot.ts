import set from "@/images/look-the-part.jpg";
import photo from "@/images/photoshoot-close.jpg";
import type { Post } from ".";

export const prepareForAProductShoot: Post = {
  slug: "prepare-for-a-product-shoot",
  title: "How to prepare for a product shoot",
  summary: "Most of the work in a good shoot is done the day before.",
  topic: "Photo and video",
  service: "video-photo-production",
  date: "2026-12-29",
  photo,
  intro: [
    "A shoot day goes fast. The light moves, the food goes cold, and the second colour turns out to be at the other shop. You pay for the whole day either way.",
    "What saves it is a page of notes made beforehand. Here is what to put on it, whether you are hiring a crew or using your own phone.",
  ],
  sections: [
    {
      heading: "Start with where it will be used",
      body: [
        "A website banner is wide. A reel or a story is tall. An online store may ask for a square on plain white. Decide this first, because you cannot cut a tall picture out of a wide one without losing most of it.",
        "Put it in one line and send it to whoever is shooting: “A website banner, six reels and twenty product photos on white.”",
      ],
    },
    {
      heading: "Write a shot list",
      body: [
        "Give each picture its own line, with the most important at the top. If the day runs short, you lose the extras and not the main photo.",
        {
          example: "A shot list for a bakery",
          rows: [
            ["The main photo", "The celebration cake from the front, wide. For the website."],
            ["A close-up", "A knife going in, tall. For a reel."],
            ["The range", "All six flavours from above, in the same light."],
            ["In use", "The box being handed over the counter."],
            ["The people", "The baker at work, hands and face."],
          ],
        },
      ],
    },
    {
      heading: "Get the products ready",
      body: [
        "The camera sees what you have stopped noticing. The evening before:",
        {
          list: [
            "Pack two of everything. One of them will have a scratch.",
            "Take off price stickers, dust and fingerprints.",
            "Iron the cloth, polish the glass and charge the batteries.",
            "Put scissors, tape, safety pins and a soft cloth in the bag.",
          ],
        },
      ],
    },
    {
      heading: "Choose the light and the place",
      body: [
        "Soft daylight from a window suits most products, and it is free. Visit the place at the same hour as the shoot to see where the sun falls. Turn off the tube lights, or they will colour one side of the picture.",
        { photo: set, alt: "A camera screen showing a person being filmed, with red light behind", caption: "Recording sound? Stand still and listen to the room before you choose it." },
        "Look for the small things as well: a plug point, space to step back, and a fan you can switch off while you record.",
      ],
    },
    {
      heading: "Get more from the same day",
      body: [
        "Once everything is set up, one more picture costs very little. Take each product alone, close up and in someone’s hands. Ask for short clips too. A few seconds of pouring, cutting or unwrapping is enough for a reel.",
        "If people are in the pictures, get their permission in writing, and say where you plan to use them.",
        { tip: "Before anyone packs up, go down the list together and tick off what you have. Ten more minutes now costs less than another day." },
        "Then put it all to use. Here is [how to plan a month of posts in one sitting](/blog/plan-a-month-of-posts).",
      ],
    },
  ],
  short: [
    "Decide where the pictures will go before you choose the shots.",
    "Write a shot list, most important first.",
    "Clean it, iron it, and pack two of everything.",
    "Check the light and the noise at the same hour of the day.",
    "Tick off the list before anyone leaves.",
  ],
};
