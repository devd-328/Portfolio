import type { DOG_PHOTOS } from "./dogs";

type Photo = (typeof DOG_PHOTOS)[number];

/** Dev's own photos, shrunk and without location data. Originals stay in pictures/. */
export const ANIMAL_PHOTOS: Photo[] = [
    { src: "/animals/animal-4.jpg", alt: "Dev smiling with a ginger cat held up beside his face", width: 675, height: 1200 },
    { src: "/animals/animal-6.jpg", alt: "Dev taking a selfie with a white goat with long floppy ears", width: 900, height: 1200 },
    { src: "/animals/animal-2.jpg", alt: "A young black buffalo with big ears standing in a courtyard", width: 901, height: 1200 },
    { src: "/animals/animal-3.jpg", alt: "Dev holding a tiny tortoiseshell kitten", width: 901, height: 1200 },
    { src: "/animals/animal-1.jpg", alt: "A ginger cat asleep in the sun on top of a wall", width: 901, height: 1200 },
    { src: "/animals/animal-7.jpg", alt: "Dev smiling as a black and white goat kid nuzzles his face", width: 900, height: 1200 },
    { src: "/animals/animal-5.jpg", alt: "Two brown lambs grazing in a ploughed field, with a flock behind them", width: 901, height: 1200 },
    { src: "/animals/animal-8.jpg", alt: "Dev's hand stroking a grey tabby cat on a tiled floor", width: 900, height: 1200 },
    { src: "/animals/animal-9.jpg", alt: "A black calf with a white patch on its head lying on sand", width: 901, height: 1200 },
];

export const KFC_PHOTOS: Photo[] = [
    { src: "/kfc/kfc-5.jpg", alt: "Dev smiling at a KFC table with a drink and a wrapped burger", width: 900, height: 1200 },
    { src: "/kfc/kfc-1.jpg", alt: "A KFC restaurant lit up at night between tall buildings", width: 900, height: 1200 },
    { src: "/kfc/kfc-4.jpg", alt: "Dev grinning behind a tray piled with KFC burgers and drinks", width: 513, height: 1200 },
    { src: "/kfc/kfc-2.jpg", alt: "A KFC table number 27 on a wooden table", width: 901, height: 1200 },
    { src: "/kfc/kfc-3.jpg", alt: "A dark KFC interior with a glowing red Colonel sign and an order kiosk", width: 901, height: 1200 },
];

export const HOBBIES = [
    { name: "Photography", text: "Mostly on my phone. Street corners, animals, and anything with good light." },
    { name: "Cooking", text: "I like trying recipes and making food for the people around me." },
    { name: "Music", text: "Always something playing, whether I'm coding, travelling or cooking." },
];

/** Dev's top anime, in his order. Titles only: no character art, which belongs to the studios. */
export const ANIME = [
    "Demon Slayer",
    "Attack on Titan",
    "Jujutsu Kaisen",
    "Hunter x Hunter",
    "Death Note",
    "Vinland Saga",
    "Solo Leveling",
    "Mushoku Tensei: Jobless Reincarnation",
];
