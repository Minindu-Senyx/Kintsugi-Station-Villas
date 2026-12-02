// Guest reviews transcribed from the Airbnb screenshots in Reviews/.
export type Testimonial = {
  name: string;
  date: string;
  /** Stay duration displayed on the original review. */
  stay: string;
  translatedFrom?: string;
  /** The full review, one string per paragraph. */
  quote: string[];
  /** The short pull line shown in the home page carousel. */
  excerpt: string;
  /** Shown in the home page carousel, in list order. */
  featured: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Valerie",
    date: "August 2026",
    stay: "Stayed a few nights",
    quote: [
      "While our time in Sri Lanka was relatively brief (5 days), our time in Kandy stood out like a shining star. It was our first stop after flying into Columbo. But beforehand, I reached out for some help and Prasanna expertly set us up with a driver who greeted us at the airport and took care of us during our time in SL.",
      "Avalon Villa was a gem.... a beautiful vintage home that has been well cared for, an oasis in the city. Prasanna greeted us, gave us the tour, and we took in the beautiful antique furniture pieces. The home was perfect for the four of us, with lots of space and privacy. The home was sparkling clean thanks to Manjula and Rasu, the on-site caretakers. They served us a delicious breakfast, and kept a watchful eye.",
      "We loved the walkability of the villa to downtown! Prasanna went above and beyond to stay in communication and make sure all our needs were met. I only wish we could have stayed longer!",
    ],
    excerpt:
      "Avalon Villa was a gem.... a beautiful vintage home that has been well cared for, an oasis in the city.",
    featured: true,
  },
  {
    name: "Sigrun",
    date: "March 2026",
    stay: "Stayed over a week",
    translatedFrom: "German",
    quote: [
      "We rented the house for two weeks and had planned to use it as a base for a few trips into the surrounding area. However, we felt so comfortable that we simply stayed put and enjoyed the beautiful rooms, the peaceful shade, the singing birds, the cheeky monkeys, the nearby forest walk, the cheerful Trinity College students below us, the bats in the evening, the extremely kind and attentive housekeeping couple, the freshly prepared breakfast in the morning, the banana pancakes... and exploring the town of Kandy, which we found very interesting, and getting to know its inhabitants (even without the temples and entertainment options!). Fantastic! We highly recommend doing the same!",
    ],
    excerpt:
      "However, we felt so comfortable that we simply stayed put and enjoyed the beautiful rooms, the peaceful shade, the singing birds, the cheeky monkeys, the nearby forest walk…",
    featured: true,
  },
  {
    name: "Rachelle",
    date: "January 2026",
    stay: "Stayed a few nights",
    quote: [
      "Words can’t describe how amazing Kian and Janah’s place is!! The place is an oasis, private, peaceful, comfortable, stylish and stunningly beautiful. The house and gardens were immaculately maintained and it really felt like we were being welcomed home. Prasanna the house manager was a fantastic co-host and the wonderful caretakers looked after us as well as prepared delicious meals for our family. I can’t rate this stay highly enough. Would love to visit again and stay for longer. Thanks to everyone who made our stay so enjoyable!! 🫶",
    ],
    excerpt:
      "The place is an oasis, private, peaceful, comfortable, stylish and stunningly beautiful. The house and gardens were immaculately maintained and it really felt like we were being welcomed home.",
    featured: true,
  },
  {
    name: "Katherine",
    date: "January 2026",
    stay: "Stayed a few nights",
    quote: [
      "Avalon is an excellent Villa in a fantastic location on a hill above Kandy and in easy walking distance to the centre. Lovely views from the veranda. Very comfortable with all modern conveniences. We were extremely well looked after by Prasanna , the manager who was always very helpful with any arrangements we wanted to make. Manju and Rasu , the charming housekeepers looked after us extremely well. We thoroughly enjoyed our stay and would definitely like to return one day. We can’t recommend it more highly.",
    ],
    excerpt:
      "Avalon is an excellent Villa in a fantastic location on a hill above Kandy and in easy walking distance to the centre. Lovely views from the veranda.",
    featured: true,
  },
  {
    name: "O. Vanek",
    date: "August 2025",
    stay: "Stayed a few nights",
    quote: [
      "A beautifully designed villa in the center of town but still completely private with an amazing atmosphere and nature feeling. Prasanna, who gave us a warm welcome and was our local contact, went out of his way to help us with any question or local need. Always available.",
      "The Perahera festival is accessible literally around the corner and all attractions/lake are just a few minutes walk down the road.",
    ],
    excerpt:
      "A beautifully designed villa in the center of town but still completely private with an amazing atmosphere and nature feeling.",
    featured: true,
  },
  {
    name: "Ala",
    date: "January 2025",
    stay: "Stayed a few nights",
    quote: [
      "This beautiful villa is a unique place for all the advantages it offers that doesn’t really show in the listing, host Prasanna takes the extra mile in facilitating every need you may come up with while touring and planning your visit to the city. This unique service can make a huge difference in making your stay unforgettable;",
      "- Well made delicious breakfast done with exquisite detailing",
      "- Assisting in luggage (Thanx to Rasu and his lovely wife)",
      "- Helping in shopping, restaurants, attractions; recommendation and tips",
      "- Readiness to serve around the clock with a graceful welcoming attitude",
      "As a superhost myself; I think that this is a special place in every sense of the word. Take it and enjoy all the perks and incredible hospitality",
    ],
    excerpt:
      "As a superhost myself; I think that this is a special place in every sense of the word. Take it and enjoy all the perks and incredible hospitality",
    featured: true,
  },
];

export const featuredTestimonials = testimonials.filter((t) => t.featured);
