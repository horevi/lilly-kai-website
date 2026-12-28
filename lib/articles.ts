export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[] };

export interface Article {
  slug: string;
  category: string;
  title: string;
  metaTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  // Flickr photos under CC BY 2.0 must keep their credit
  credit?: { name: string; url: string };
  published: string;
  updated: string;
  blocks: ArticleBlock[];
}

export const articles: Article[] = [
  {
    "slug": "where-to-get-a-facial-in-koh-phangan",
    "category": "The Island",
    "title": "Where to Get a Facial in Koh Phangan, and What to Ask First",
    "metaTitle": "Where to Get a Facial in Koh Phangan | Lilly Kai",
    "description": "Looking for a facial in Koh Phangan? How to choose a place, what to ask, and what your skin needs after sun and sea.",
    "image": "/images/journal/koh-phangan-bay.jpg",
    "imageAlt": "Turquoise bay and green hills in Koh Phangan, Thailand",
    "credit": {
      "name": "Christian Haugen",
      "url": "https://www.flickr.com/photos/34073237@N04/3322273874"
    },
    "published": "2026-12-28",
    "updated": "2026-12-28",
    "blocks": [
      {
        "type": "text",
        "text": "The best facial in Koh Phangan is one that begins with a question about you, not with a menu. Look for a place that checks your skin first, asks about sun, allergies and the products you use, and can explain why it recommends one treatment and not another."
      },
      {
        "type": "heading",
        "text": "What makes a facial right for island skin?"
      },
      {
        "type": "text",
        "text": "Skin behaves differently here. There is more sun, more salt, more sweat and more sunscreen than at home. Many visitors arrive with skin that is tight in the morning and shiny by noon, and answer it with stronger cleansing. Usually it needs the opposite: a soft cleanse, a lot of water and calm hands."
      },
      {
        "type": "text",
        "text": "A strong peel in the middle of a beach holiday is rarely a good idea. A treatment that cleans gently, brings moisture back and releases the face is a much better companion to the sea."
      },
      {
        "type": "heading",
        "text": "What should I ask before I book?"
      },
      {
        "type": "list",
        "items": [
          "Will you look at my skin before choosing the treatment?",
          "Which ingredients do you use, and are any of them exfoliating?",
          "What should I avoid afterwards, and for how long?",
          "What do I need to tell you about my health?"
        ]
      },
      {
        "type": "text",
        "text": "A good therapist will be happy you asked."
      },
      {
        "type": "heading",
        "text": "Which kinds of facial treatments are there?"
      },
      {
        "type": "text",
        "text": "**A classic facial** cleans, softens and moisturizes. **A facial with active ingredients** works on texture, tone or fine lines, and needs a little more care with the sun. **A lymphatic face massage** is light and slow, and suits a face that feels heavy. **Acupressure** uses the fingers on points known in Chinese medicine, to release and to calm."
      },
      {
        "type": "heading",
        "text": "When is the best time in my holiday?"
      },
      {
        "type": "text",
        "text": "Not straight after a day of strong sun. If you can, come on a quiet day, stay in the shade afterwards, and leave the sea for tomorrow. Many people love the end of the trip, so they take the softness home."
      },
      {
        "type": "heading",
        "text": "How do we do it at Lilly Kai?"
      },
      {
        "type": "text",
        "text": "Our home is in Chaloklum, in the north of the island. We begin with a conversation, a look at your skin and a look at your tongue, as we learned from Chinese medicine. Then we choose, together, what your face is asking for today."
      }
    ]
  },
  {
    "slug": "after-sun-skin-care-in-the-tropics",
    "category": "Skin",
    "title": "After-Sun Skin Care in the Tropics",
    "metaTitle": "After-Sun Skin Care in the Tropics | Lilly Kai",
    "description": "What to do for your skin after a day in the sun in Koh Phangan: cool, moisturize, rest. And what to leave for later.",
    "image": "/images/journal/koh-phangan-beach.jpg",
    "imageAlt": "Beach with clear water and rocks in Koh Phangan",
    "credit": {
      "name": "Dave_B_",
      "url": "https://www.flickr.com/photos/54829270@N00/4523164621"
    },
    "published": "2026-12-28",
    "updated": "2026-12-28",
    "blocks": [
      {
        "type": "text",
        "text": "After a day in the sun, do three things: cool the skin, give it moisture, and leave it alone. Take a lukewarm shower, pat dry, apply a simple moisturizer while the skin is still damp, and drink water. Keep scrubs, acids and retinoids for another day."
      },
      {
        "type": "heading",
        "text": "What does the skin need first?"
      },
      {
        "type": "text",
        "text": "Shade. The skin keeps reacting for hours after you leave the beach, so the first treatment is to stop the sun. Then wash off the salt and the sunscreen with lukewarm water and a mild cleanser. Hot water feels good for a minute and dries the skin for a day."
      },
      {
        "type": "text",
        "text": "Aloe vera is a kind friend here, as long as it is plain, without perfume or alcohol. If you use the fresh plant, try a little on the arm first."
      },
      {
        "type": "heading",
        "text": "What should I avoid after sun?"
      },
      {
        "type": "list",
        "items": [
          "Scrubs, peels and strong active ingredients",
          "Lemon or lime on the skin, which can cause real burns in the sun",
          "Sauna and very hot baths on the same day",
          "Another long day on the beach"
        ]
      },
      {
        "type": "heading",
        "text": "When should I see a doctor?"
      },
      {
        "type": "text",
        "text": "Blisters over a large area, fever, dizziness, confusion or strong pain are not a skincare matter. Go to a clinic. The same is true for a baby or a small child with sunburn."
      },
      {
        "type": "heading",
        "text": "Can I have a facial after a day at the beach?"
      },
      {
        "type": "text",
        "text": "If the skin is only warm and dry, a gentle and moisturizing treatment can feel wonderful. If it is red, sore or peeling, wait until it is calm again. We will always tell you if today is not the day."
      },
      {
        "type": "heading",
        "text": "How do I protect my skin tomorrow?"
      },
      {
        "type": "text",
        "text": "Broad spectrum sunscreen, SPF 30 or higher, a generous amount, again every two hours and after swimming. A hat. A slow lunch in the shade. In Koh Phangan the most beautiful light comes early and late anyway."
      }
    ]
  },
  {
    "slug": "lymphatic-drainage-and-facial-sculpting-massage",
    "category": "Treatments",
    "title": "Lymphatic Drainage and Facial Sculpting Massage: A Gentle Guide",
    "metaTitle": "Lymphatic Drainage & Sculpting Face Massage | Lilly Kai",
    "description": "What lymphatic drainage and sculpting face massage feel like, what they can do, what they cannot, and who should wait.",
    "image": "/images/Treatment1.png",
    "imageAlt": "Face massage by candlelight",
    "published": "2026-12-28",
    "updated": "2026-12-28",
    "blocks": [
      {
        "type": "text",
        "text": "Lymphatic drainage is a feather-light massage that encourages fluid to move out of the tissues. Facial sculpting is deeper, and works with the muscles of the face. Together they can leave you looking rested and less puffy, for a while, without needles and without recovery time."
      },
      {
        "type": "heading",
        "text": "Why does the face get puffy?"
      },
      {
        "type": "text",
        "text": "Sleep, salt, alcohol, a long flight, crying, heat, hormones. Fluid gathers where the skin is thin, mostly around the eyes, and often it is more visible in the morning. Lymph has no pump of its own, so it depends on movement, on breath and on time."
      },
      {
        "type": "heading",
        "text": "What happens during the massage?"
      },
      {
        "type": "text",
        "text": "We start at the neck and the collarbones, because that is where the fluid drains. Then come slow, light strokes along the jaw, the cheeks and under the eyes. The rhythm is quiet, almost like waves."
      },
      {
        "type": "text",
        "text": "Only then do we go deeper. We follow the cheekbone, release the muscle of the jaw, lift the brow with the thumbs, and rest on acupressure points until they soften. Some people fall asleep. Some discover how long they have been clenching."
      },
      {
        "type": "heading",
        "text": "What can it do, and what can it not do?"
      },
      {
        "type": "text",
        "text": "It can reduce puffiness for some hours, sometimes for a day or two. It can relax tired muscles and bring color to the skin. It does not melt fat, and it does not lift the face permanently. There is not enough research to promise more than that, so we do not. What we can say is that people leave with softer eyes."
      },
      {
        "type": "heading",
        "text": "Who should wait?"
      },
      {
        "type": "text",
        "text": "Please do not have a face massage over infected or broken skin, or with a fever. Speak to your doctor first if you have had cancer of the head or neck, or lymph nodes removed, or if you have a heart or kidney condition. A new swelling on one side of the face should always be checked. After injections or surgery, ask the person who treated you how long to wait."
      },
      {
        "type": "heading",
        "text": "Can I do it at home?"
      },
      {
        "type": "text",
        "text": "Yes. Wash your hands, use a drop of oil, and stroke from the center of the face outwards, then down the neck, as lightly as you would touch a sleeping child. Two minutes in the morning are enough. In our face yoga circles we practice it together."
      }
    ]
  },
  {
    "slug": "natural-skin-rejuvenation",
    "category": "Skin",
    "title": "Skin Rejuvenation Without the Promises",
    "metaTitle": "Natural Skin Rejuvenation, No Promises | Lilly Kai",
    "description": "A natural approach to skin rejuvenation: what really changes, what takes time, and small habits that help skin age well.",
    "image": "/images/journal/koh-phangan-palm.jpg",
    "imageAlt": "Palm tree by the sea at dusk in Koh Phangan",
    "credit": {
      "name": "Phillie Casablanca",
      "url": "https://www.flickr.com/photos/19451080@N00/2049337685"
    },
    "published": "2026-12-28",
    "updated": "2026-12-28",
    "blocks": [
      {
        "type": "text",
        "text": "Natural rejuvenation means helping the skin do its own work better: protecting it from the sun, keeping its barrier strong, moving and massaging it, and living in a way it enjoys. It does not stop aging. It can help the skin look alive at every age."
      },
      {
        "type": "heading",
        "text": "Why does the skin change?"
      },
      {
        "type": "text",
        "text": "From our late twenties the skin slowly makes less collagen and elastin. That is the natural part. The other part comes from outside: years of sun, smoking, short nights, long stress. We cannot change our birthday, but the second part is partly in our hands."
      },
      {
        "type": "heading",
        "text": "What helps the most?"
      },
      {
        "type": "text",
        "text": "If we could give you only one habit, it would be sunscreen, every day. After that, a simple routine you will really keep: a mild cleanser, a good moisturizer, and one active ingredient that suits you, such as a retinoid, bakuchiol, peptides or an antioxidant. Retinoids are not for pregnancy, and all of them like to be introduced slowly."
      },
      {
        "type": "text",
        "text": "Sleep, movement, good food and less stress are not a side note. The skin reads them before anyone else does."
      },
      {
        "type": "heading",
        "text": "Where do treatments come in?"
      },
      {
        "type": "text",
        "text": "A facial supports the routine, it does not replace it. We combine active and natural ingredients with face massage and acupressure, so the skin is cared for and the face can let go. You may feel softness and freshness the same day. Texture and tone change over weeks, and not in the same way for everyone."
      },
      {
        "type": "heading",
        "text": "When should I begin?"
      },
      {
        "type": "text",
        "text": "There is no right age. Some people come at thirty with their first lines, some at sixty with a wish to be touched kindly. Both are good reasons."
      },
      {
        "type": "heading",
        "text": "Do I need to change my face?"
      },
      {
        "type": "text",
        "text": "No. We love expressions. The lines beside the eyes come from laughing, and nobody should lose that. What we look for is a face that looks like you, on a day you slept well."
      }
    ]
  },
  {
    "slug": "chinese-medicine-and-your-skin",
    "category": "Chinese Medicine",
    "title": "What Chinese Medicine Sees in Your Skin",
    "metaTitle": "What Chinese Medicine Sees in Your Skin | Lilly Kai",
    "description": "How Chinese medicine looks at facial skin: the tongue, digestion, sleep and stress, and how acupressure becomes part of a facial.",
    "image": "/images/journal/than-sadet-beach.jpg",
    "imageAlt": "Than Sadet beach in Koh Phangan",
    "credit": {
      "name": "travelourplanet.com",
      "url": "https://www.flickr.com/photos/63503049@N03/6218277732"
    },
    "published": "2026-12-28",
    "updated": "2026-12-28",
    "blocks": [
      {
        "type": "text",
        "text": "Chinese medicine sees the skin as a mirror of the whole body. Before asking what cream you need, it asks how you sleep, how you digest, how you rest, and what changed in your life when the skin changed."
      },
      {
        "type": "heading",
        "text": "Why do two people with the same skin problem get different treatments?"
      },
      {
        "type": "text",
        "text": "Two women can come with the same breakouts. One has them after months of stress and short nights. The other has them with her cycle. In this tradition they have different stories, so the herbs, the points and the advice are different too."
      },
      {
        "type": "heading",
        "text": "What are we looking at?"
      },
      {
        "type": "text",
        "text": "The skin itself, its moisture, color and texture. The tongue, its shape, color and coating. And your answers. Sleep, digestion, your cycle, heat and cold, stress, the way you live. Slowly the details connect, like a path you begin to recognize."
      },
      {
        "type": "heading",
        "text": "What is qi, in simple words?"
      },
      {
        "type": "text",
        "text": "Qi is the Chinese word for the movement of life in us. When it flows, we feel warm, clear and awake. When it is stuck, we feel heavy, tense or tired. You do not have to believe in it to enjoy a treatment. Anyone who has had a stiff neck released knows the feeling."
      },
      {
        "type": "heading",
        "text": "How does acupressure join the facial?"
      },
      {
        "type": "text",
        "text": "We press on chosen points with the fingers, without needles. Some are on the face, some are far from it, on the hand, the foot or the scalp. We stay on each one until the breath changes. Between the points we cleanse, massage and nourish the skin."
      },
      {
        "type": "heading",
        "text": "Does it replace a doctor?"
      },
      {
        "type": "text",
        "text": "No. Strong acne, rosacea, a mole that changes, a rash that does not leave: these need a doctor. Chinese medicine is a wide and patient way of caring, and it stands well beside modern medicine, not in place of it."
      }
    ]
  }
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
