import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';
import img4 from '../assets/img4.jpg';
import img5 from '../assets/img5.jpg';
import img6 from '../assets/img6.jpg';

export const TIMELINE_MILESTONES = [
  {
    id: 1,
    date: "29 November 2024",
    title: "The First Hello",
    description: "We met in college, and what seemed like an ordinary conversation quietly became the beginning of a wonderful friendship. Looking back now, that simple hello became the first page of many unforgettable memories.",
    short: "We met in college, and an ordinary conversation became the first page of something special.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    sticker: "memory-spark"
  },
  {
    id: 2,
    date: "21 December 2024",
    title: "The Night We Forgot to Sleep",
    description: "Assignments, reports, and deadlines kept us awake until almost 4 AM, yet somehow we kept talking after saying goodbye countless times. That night wasn’t just about college work. It was the night our friendship grew stronger.",
    short: "An all-night of assignments that turned into a memory we still laugh about.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    sticker: "laugh-spark"
  },
  {
    id: 3,
    date: "8 March 2025",
    title: "An Evening at Kankaria",
    description: "Our first outing after submissions finally ended. UNO, endless gossip, teasing each other, and a peaceful evening that turned into one of my favorite memories.",
    short: "UNO, endless gossip, and a peaceful evening at Kankaria.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=600&auto=format&fit=crop",
    sticker: "friendship-hug"
  },
  {
    id: 4,
    date: "22 September 2025",
    title: "Garba, Laughter & Endless Energy",
    description: "A day full of dancing, photos, laughter, and unforgettable moments. Among everything happening around us, one thing I still remember most is how genuinely happy you looked.",
    short: "Dancing, photos, and one of my favorite days together.",
    image: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?q=80&w=600&auto=format&fit=crop",
    sticker: "adventure-star"
  },
  {
    id: 5,
    date: "17 January 2026",
    title: "A Journey Worth Remembering",
    description: "Our visit to Siddhivinayak Temple became much more than a trip. It was a day filled with meaningful conversations, peaceful moments, and a bus ride home that somehow felt too short.",
    short: "A simple trip that turned into one of our most meaningful days together.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop",
    sticker: "birthday-cheers"
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    url: img1,
    title: "Late Night Code & Café",
    caption: "Debugging React keys while drinking quad-shot cappuccinos. You fell asleep at your keyboard after claiming 'I'm not tired'.",
    category: "Silly Moments"
  },
  {
    id: 2,
    url: img2,
    title: "Golden Hour Glow",
    caption: "The evening we sat on the rooftop and resolved all our career existential dread in 45 minutes.",
    category: "Heartfelt"
  },
  {
    id: 3,
    url: img3,
    title: "Karaoke Breakdown",
    caption: "Your legendary off-key rendition of classic hits. Neighbors called the cops; we called it art.",
    category: "Wild Trips"
  },
  {
    id: 4,
    url: img4,
    title: "Sunset Chasers",
    caption: "Missing the last train because we wanted to capture the exact second the sun dipped under the mountain.",
    category: "Adventures"
  },
  {
    id: 5,
    url: img5,
    title: "Quiet Beach Talks",
    caption: "Writing messages in the sand and watching the waves wipe them away. The ocean had nothing on our deep conversations.",
    category: "Heartfelt"
  },
  {
    id: 6,
    url: img6,
    title: "Best Friend Engineer Team",
    caption: "Collaboratively building memes instead of studying for our finals. Worth every single point we lost.",
    category: "Silly Moments"
  }
];

export const MEMORY_CAPSULES = [
  {
    id: "sad",
    label: "When You're Feeling Sad",
    subtitle: "For the days that weigh a little more than usual.",
    message:
      "Sad days are allowed. You don't have to hold yourself together all the time, and you don't owe anyone a brave face today. Slow down if you need to — resting isn't a step backward, it's how you catch your breath. Come back to the small things that feel like you: a warm cup of tea, a song you love, an hour with a good show. And if none of that helps, just text me. No explanation needed, no fixing required. I'll be there, and we'll sit with it together until the day feels lighter. This feeling won't last. It never does. And I'm glad I get to be someone who reminds you of that.",
    signOff: "Always here, Ajay",
    icon: "🌧️",
    illustration: "A soft rain cloud with a small folded umbrella.",
    doodle: "🌂",
    animation: "gentle-rain"
  },
  {
    id: "stressed",
    label: "When You're Feeling Stressed",
    subtitle: "When everything feels like too much at once.",
    message:
      "Breathe in, and out — slowly, on purpose. Whatever you're carrying right now is real, but you don't have to carry all of it at once. Set the big list aside for a minute and pick just one small thing. One tiny task, one step, one deep breath. That's enough for now. The deadlines and worries will still be there tomorrow, and you'll still be able to handle them — you always do. You're not behind, you're not broken, you're just human. Make some tea, step away from the screen, and let your shoulders drop. I'm here to help you sort through the rest, whenever you're ready.",
    signOff: "In your corner, Ajay",
    icon: "🍵",
    illustration: "A steaming cup of tea inside a slow breathing ring.",
    doodle: "🍃",
    animation: "breathe"
  },
  {
    id: "miss",
    label: "When You Miss Our Conversations",
    subtitle: "For the quiet evenings when you miss our talks.",
    message:
      "Distance is just a number — the friendship doesn't shrink. We've built too many jokes, too many all-night talks, and too many comfortable silences for a few kilometers to change any of it. So if you're here because you miss our conversations, know they're never more than a message away. Send me the thing you saw today, the half-formed thought you can't explain, or a voice note that just says hello. I'll reply — I always reply. Same planet, same jokes, same friendship, only a slightly longer ping. Nothing about us changed because of a little distance.",
    signOff: "Always a message away, Ajay",
    icon: "✈️",
    illustration: "Two dots joined by a dotted line, a paper plane mid-flight.",
    doodle: "💌",
    animation: "drift"
  },
  {
    id: "motivation",
    label: "When You Need Motivation",
    subtitle: "For when you need to remember how capable you are.",
    message:
      "You don't need a pep talk — you need a reminder. Every hard thing you've already gotten through is proof you can handle this one too. The late nights, the impossible deadlines, the moments you wanted to give up — you came out the other side every time. That wasn't luck. That was you. So don't shrink before you even begin. Take the step you've been avoiding, ask for the thing you think you don't deserve, and trust that you're more ready than you feel. I'll be cheering in your corner no matter what. Now go do the thing — and text me when it's done.",
    signOff: "Your biggest fan, Ajay",
    icon: "🌟",
    illustration: "A tiny figure climbing a soft mountain beneath a rising star.",
    doodle: "⭐",
    animation: "rise"
  },
  {
    id: "smile",
    label: "When You Need a Smile",
    subtitle: "For when you need a small dose of silly.",
    message:
      "Okay, deep breath. A man walks into a library and asks for books about paranoia. The librarian whispers, 'They're right behind you.' That's it. That's the whole joke. I've been saving it for you. Honestly, you're one of the easiest people in the world to make smile, and it's my favorite thing about you — you laugh at my terrible jokes like they're the funniest you've ever heard, even when they're not. And if today feels grey, remember this: somewhere, I'm probably sending you a meme right now, and it's probably not even that good. But it's for you. Smile first, judge later.",
    signOff: "Dedicated meme sender, Ajay",
    icon: "🌞",
    illustration: "A laughing sun with soft, uneven rays.",
    doodle: "😄",
    animation: "bounce"
  },
  {
    id: "believe",
    label: "When You Need to Believe in Yourself",
    subtitle: "A little reminder of the person everyone else already sees.",
    message:
      "There may be days when you question yourself or wonder if you're good enough. On those days, I hope you remember how capable, kind, and hardworking you truly are. You've achieved everything you've achieved because of your dedication, not by chance. Trust yourself, keep learning, and keep moving forward. Even if progress feels slow, every small step is taking you somewhere meaningful. Believe in yourself a little more because you deserve to.",
    signOff: "Always believing in you, Ajay",
    icon: "🧭",
    illustration: "A glowing star above a small compass, and a mountain path leading toward a sunrise.",
    doodle: "✨",
    animation: "twinkle"
  }
];

export const VAULT_QUESTIONS = [
  {
    id: 1,
    question: "What is the official currency of our friendship?",
    options: ["Real Money", "Compliments", "Sarcastic Memes", "Starbucks Coffee"],
    answer: "Sarcastic Memes",
    hint: "We have thousands stored in our local databases."
  },
  {
    id: 2,
    question: "At what time do we send our late-night existential dread texts?",
    options: ["9 PM", "11 PM", "2 AM", "5 AM"],
    answer: "2 AM",
    hint: "It's the witching hour for programmers and overthinkers."
  },
  {
    id: 3,
    question: "Which version is launching for Aesha's 22nd birthday?",
    options: ["Aesha v20.0", "Aesha v21.0", "Aesha v22.0", "Aesha v24.0"],
    answer: "Aesha v22.0",
    hint: "The version matches the birthday."
  }
];

export const MOCK_GUESTBOOK = [
  {
    id: 1,
    name: "Memory Bot",
    message: "Happy Birthday Aesha! Your virtual cake is compiled, deployed, and waiting with extra sprinkles.",
    date: "June 13, 2026",
    avatar: "🐻"
  },
  {
    id: 2,
    name: "Birthday Console",
    message: "Aesha v22.0 launched successfully. Status: loved, celebrated, and fully upgraded.",
    date: "June 13, 2026",
    avatar: "👦"
  },
  {
    id: 3,
    name: "Your Dev Best Friend",
    message: "Compiled and built with 100% love. You are the perfect engineer of happiness. Cheers to another year of resolving life bugs together! 🎂🥂",
    date: "June 13, 2026",
    avatar: "💻"
  }
];
