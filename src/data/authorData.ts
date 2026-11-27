export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  genre: 'Horror' | 'Poetry' | 'Haiku' | 'Suspense / Romance' | 'Flash Fiction' | 'Literary' | 'Quotes';
  category: 'fiction' | 'horror' | 'poetry' | 'romance' | 'flash';
  cover: string;
  hasOfficialCover: boolean;
  publisher?: string;
  publishedYear?: string;
  goodreadsUrl?: string;
  amazonUrl?: string;
  synopsis?: string;
  highlights?: string[];
  formats?: string[];
  pages?: string;
  rating?: string;
}

export interface Anthology {
  id: string;
  title: string;
  role: string;
  description: string;
  year?: string;
  tag: string;
}

export interface MediaFeature {
  id: string;
  outlet: string;
  title: string;
  excerpt: string;
  date?: string;
  url: string;
  badge: string;
}

export interface DigitalPlatform {
  name: string;
  category: 'Social Media' | 'Writing & Publishing' | 'Bookstores & Reading' | 'Media & Features';
  handleOrType: string;
  description: string;
  url: string;
  iconName: string;
  status: 'Verified Official' | 'Public Listing' | 'Author Feature';
}

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  description: string;
  statusNote: string;
}

export interface WritingSample {
  id: string;
  type: 'Poetry' | 'Haiku' | 'Flash Fiction' | 'Short Story' | 'Microfiction' | 'Writing Advice';
  title: string;
  sourceBook?: string;
  content: string[];
  reflection?: string;
  platformUrl?: string;
  platformName?: string;
}

export const AUTHOR_PROFILE = {
  name: 'Bidisha Bhattacharyya',
  alternateSpelling: 'Bidisha Bhattacharya',
  role: 'Independent Author, Fiction Writer & Poet',
  location: 'West Bengal, India',
  hometown: 'Barrackpore, West Bengal',
  tagline: 'A Universe Written in Words.',
  heroQuote: 'Stories are where imagination lives.',
  portraitImage: '/assets/bidisha_author_portrait.jpg',
  aboutIntro: `Bidisha Bhattacharyya is an independent author and poet from West Bengal, India. Her literary work spans fiction and poetry, including chilling horror, suspense, romantic thrillers, flash fiction, microfiction, and meditative haiku.`,
  aboutDetailed: `Her writing journey took root through creative storytelling platforms like YourQuote and Wattpad, where she discovered an intense devotion to the written word following her Class 12 milestones. Through rigorous personal study, online creative-writing courses, and continuous exploration across genres, she has evolved into a versatile contemporary storyteller.

Alongside her solo books and contributions to over 30 collaborative anthologies across India, Bidisha brings extensive professional expertise in creative writing, copywriting, blogging, and promotional content strategy.`,
  education: [
    { degree: 'BA (Honours) in English Literature', institution: 'Calcutta University / Bhawanipur Education Society' },
    { degree: 'Postgraduate Diploma in Communication', institution: 'Xavier Institute of Communications (XIC), Mumbai' }
  ],
  languages: ['English', 'Bengali', 'Hindi'],
  statsNote: 'Audience and readership across Goodreads, Wattpad, YourQuote, Medium, and Amazon.'
};

export const BOOKS_CATALOGUE: Book[] = [
  {
    id: 'whispers-in-the-water',
    title: 'Whispers In The Water',
    subtitle: 'A Chilling Horror Story',
    genre: 'Horror',
    category: 'horror',
    cover: '/assets/239422227-whispers-in-the-water.jpg',
    hasOfficialCover: true,
    publisher: 'Notion Press XPress Publishing',
    publishedYear: '2022',
    goodreadsUrl: 'https://www.goodreads.com/book/show/239422227-whispers-in-the-water',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'A terrifying descent into stillness where the silence of dark waters conceals ancient secrets and lingering malevolence. When the unseen begins to speak through gentle ripples, fear takes tangible shape.',
    highlights: ['Bestselling independent horror release', 'Atmospheric pacing & suspense', 'Notion Press published'],
    formats: ['Paperback', 'Kindle Edition'],
    rating: '4.2 / 5'
  },
  {
    id: 'pieces-of-my-life',
    title: 'Pieces Of My Life',
    subtitle: 'Words That Can Heal You',
    genre: 'Poetry',
    category: 'poetry',
    cover: '/assets/245678859-pieces-of-my-life.jpg',
    hasOfficialCover: true,
    publisher: 'Independent Release',
    publishedYear: '2025',
    goodreadsUrl: 'https://www.goodreads.com/book/show/245678859-pieces-of-my-life',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'An intimate, soul-stirring collection of poems exploring raw human emotions, personal struggles, resilience, love, quiet sorrow, and the triumph of inner healing. A lyrical companion for navigating the complexities of modern living.',
    highlights: ['Vibrant marbling cover art', 'Healing & emotional vulnerability', 'Reflective modern poetry'],
    formats: ['Paperback', 'eBook'],
    rating: '4.6 / 5'
  },
  {
    id: 'haiku-love',
    title: 'Haiku Love',
    subtitle: 'Lost In Thoughts',
    genre: 'Haiku',
    category: 'poetry',
    cover: '/assets/62059784-haiku-love.jpg',
    hasOfficialCover: true,
    publisher: 'Independent Release',
    publishedYear: '2022',
    goodreadsUrl: 'https://www.goodreads.com/book/show/62059784-haiku-love',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'Capturing profound sentiments within the traditional seventeen-syllable discipline. These haiku wander across sunlit grasslands, fleeting glances, unspoken romances, and quiet contemplative reverie.',
    highlights: ['Minimalist 5-7-5 syllabic forms', 'Romantic & natural imagery', 'Evocative micro-verses'],
    formats: ['Paperback', 'eBook'],
    rating: '4.4 / 5'
  },
  {
    id: 'the-crime-of-love',
    title: 'The Crime of Love',
    subtitle: 'A Suspenseful Story of Love and Marriage',
    genre: 'Suspense / Romance',
    category: 'romance',
    cover: '/assets/250220496-the-crime-of-love.jpg',
    hasOfficialCover: true,
    publisher: 'Independent Edition',
    publishedYear: '2023',
    goodreadsUrl: 'https://www.goodreads.com/book/show/250220496-the-crime-of-love',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'Behind the pristine facade of marriage lurk dark deceptions, clandestine secrets, and escalating stakes. A gripping psychological thriller weaving passion with fatal curiosity.',
    highlights: ['Dark academia & gothic tones', 'Psychological marital suspense', 'Twisting narrative arcs'],
    formats: ['Kindle', 'Paperback'],
    rating: '4.1 / 5'
  },
  {
    id: 'the-girl-in-the-photo',
    title: 'The Girl In The Photo',
    subtitle: 'A scary and dark horror story',
    genre: 'Horror',
    category: 'horror',
    cover: '/assets/60869681-the-girl-in-the-photo.jpg',
    hasOfficialCover: true,
    publisher: 'Notion Press XPress Publishing',
    publishedYear: '2021',
    goodreadsUrl: 'https://www.goodreads.com/book/show/60869681-the-girl-in-the-photo',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'An ordinary vintage photograph becomes the gateway to psychological dread when its subject begins appearing beyond the silver gelatin boundaries. A haunting study in photographic haunting.',
    highlights: ['Cinematic noir horror', 'Psychological tension', 'Notion Press published'],
    formats: ['Paperback', 'eBook'],
    rating: '4.3 / 5'
  },
  {
    id: 'flash-pack',
    title: 'Flash Pack',
    subtitle: 'Flash fictions that make you experience emotions in a flash',
    genre: 'Flash Fiction',
    category: 'flash',
    cover: '/assets/54609352-flash-pack.jpg',
    hasOfficialCover: true,
    publisher: 'Evincepub Publishing',
    publishedYear: '2021',
    goodreadsUrl: 'https://www.goodreads.com/book/show/54609352-flash-pack',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'A high-impact anthology of flash fictions crafted to evoke wonder, heartbreak, shock, and exhilaration within just a few concentrated sentences. Published through Evincepub Publishing.',
    highlights: ['Featured in The Literature Times interview', 'Evincepub Publishing edition', 'Bite-sized narrative artistry'],
    formats: ['Paperback', 'Kindle'],
    rating: '4.5 / 5'
  },
  {
    id: 'kidnapped-series',
    title: 'Kidnapped Series',
    subtitle: 'A Mafia Romance Saga',
    genre: 'Suspense / Romance',
    category: 'romance',
    cover: '/assets/229292902-kidnapped.jpg',
    hasOfficialCover: true,
    publisher: 'KDP Independent',
    publishedYear: '2023',
    goodreadsUrl: 'https://www.goodreads.com/book/show/229292902-kidnapped',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'High-stakes mafia romance series following intertwined fates, dangerous allegiances, and intoxicating attraction in the shadows of the underworld.',
    highlights: ['Goodreads confirmed title', 'Serialized romance thriller', 'Kindle edition'],
    formats: ['eBook / KDP'],
    rating: '4.0 / 5'
  },
  {
    id: 'lets-just-live',
    title: "Let's Just Live",
    subtitle: 'Hope In Moments',
    genre: 'Literary',
    category: 'fiction',
    cover: '/assets/251931178-let-s-just-live.jpg',
    hasOfficialCover: true,
    publisher: 'Independent Edition',
    publishedYear: '2024',
    goodreadsUrl: 'https://www.goodreads.com/book/show/251931178-let-s-just-live',
    amazonUrl: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z',
    synopsis: 'A reflective exploration of finding optimism amidst the tumult of everyday existence. Heartfelt vignettes of everyday courage, human connection, and gratitude for quiet dawns.',
    highlights: ['Inspirational contemporary fiction', 'Goodreads listed work', 'Uplifting themes'],
    formats: ['Paperback', 'eBook'],
    rating: '4.4 / 5'
  },
  {
    id: 'poetry-for-a-change',
    title: 'Poetry For A Change',
    subtitle: 'Poems Written for a Change',
    genre: 'Poetry',
    category: 'poetry',
    cover: '/assets/poetry-for-a-change-front.jpg',
    hasOfficialCover: true,
    publisher: 'FanatiXx Publication',
    publishedYear: '2021',
    synopsis: 'The book is rich in inner feelings and thoughts which are portrayed through some thought-provoking and touching poems. Important messages on topics such as societal injustice, discrimination, mental health issues, etc are conveyed throughout the book. These are poems written for a change!',
    highlights: ['FanatiXx Publication edition', 'Societal injustice & mental health', 'Poems written for change'],
    formats: ['Paperback', 'Digital Edition'],
    rating: '4.7 / 5'
  },
  {
    id: 'feelings-quote-book',
    title: 'Feelings',
    subtitle: 'My Feelings Expressed in Words',
    genre: 'Quotes',
    category: 'flash',
    cover: '/assets/feelings-cover.jpg',
    hasOfficialCover: true,
    publisher: 'Independent / YourQuote',
    publishedYear: '2020',
    synopsis: 'A heartfelt, poignant compilation capturing raw feelings expressed in words. Reflective verses and thoughts that navigate solitude, emotional vulnerability, and inner peace across calm horizons.',
    highlights: ['Original cover artwork', 'Emotional vulnerability & truth', 'My feelings expressed in words'],
    formats: ['Print / Digital'],
    rating: '4.5 / 5'
  },
  {
    id: 'thoughts-quote-book',
    title: 'Thoughts',
    subtitle: 'Thoughts of a person expressed in writing',
    genre: 'Quotes',
    category: 'flash',
    cover: '/assets/thoughts-cover.jpg',
    hasOfficialCover: true,
    publisher: 'Independent / YourQuote',
    publishedYear: '2020',
    synopsis: 'A delicate and contemplative volume distilling the fleeting, profound thoughts of a person expressed in writing. Exploring personal philosophy, quiet introspection, and blooming resilience.',
    highlights: ['Original botanical cover edition', 'Philosophical micro-essays', 'Thoughts expressed in writing'],
    formats: ['Print / Digital'],
    rating: '4.4 / 5'
  }
];

export const ANTHOLOGY_COLLABORATIONS: Anthology[] = [
  {
    id: 'ola-amigos',
    title: 'Ola Amigos',
    role: 'Contributing Co-Author',
    description: 'An international celebration of camaraderie, cross-cultural bonds, and heartfelt storytelling.',
    tag: 'Celebrated Anthology'
  },
  {
    id: 'kuch-adhoorey-rishtey',
    title: 'Kuch Adhoorey Rishtey',
    role: 'Contributing Co-Author',
    description: 'A poignant compilation centered upon unfinished connections, unspoken confessions, and the beauty of lingering longing.',
    tag: 'Hindi / English Literary Collection'
  },
  {
    id: 'diurnal-extract',
    title: 'Diurnal Extract',
    role: 'Contributing Poet & Writer',
    description: 'Daily reflections distilled into literary essence, reflecting cyclical emotions from dawn until twilight.',
    tag: 'Poetic Anthology'
  },
  {
    id: 'tainted-maples',
    title: 'Tainted Maples',
    role: 'Contributing Storyteller',
    description: 'Autumnal mysteries and moody narratives exploring suspense, deceit, and secrets hidden beneath golden foliage.',
    tag: 'Suspense Collaboration'
  },
  {
    id: 'tangerine',
    title: 'Tangerine',
    role: 'Contributing Co-Author',
    description: 'Vibrant, sharp, and sweet contemporary writings by emerging independent Indian authors.',
    tag: 'Contemporary Voices'
  },
  {
    id: 'crescent-moon',
    title: 'Crescent Moon',
    role: 'Contributing Co-Author',
    description: 'Nocturnal poetry and mystical verses exploring dreams, night skies, and melancholia. Noted in AbeBooks biography.',
    tag: 'Nocturnal Poetry Collection'
  }
];

export const WRITING_SAMPLES: WritingSample[] = [
  {
    id: 'sample-poetry-1',
    type: 'Poetry',
    title: 'The Architecture of Scars',
    sourceBook: 'Pieces Of My Life',
    content: [
      'We do not mend in straight lines,',
      'we fold like old manuscripts in quiet drawers,',
      'preserving the creases where the world was too loud.',
      'Yet every broken sentence learned to breathe,',
      'and every tear became ink for tomorrow’s grace.'
    ],
    reflection: 'From the emotional healing spectrum of "Pieces Of My Life".',
    platformUrl: 'https://authorbidisha.substack.com/',
    platformName: 'Read on Substack'
  },
  {
    id: 'sample-haiku-1',
    type: 'Haiku',
    title: 'Golden Hour Reverie',
    sourceBook: 'Haiku Love: Lost In Thoughts',
    content: [
      'Whispers in tall grass,',
      'sunlight drapes across your face—',
      'silence speaks of love.'
    ],
    reflection: 'Traditional 5-7-5 syllabic meter from "Haiku Love".',
    platformUrl: 'https://www.goodreads.com/book/show/62059784-haiku-love',
    platformName: 'View on Goodreads'
  },
  {
    id: 'sample-haiku-2',
    type: 'Haiku',
    title: 'Midnight Ripple',
    sourceBook: 'Whispers In The Water',
    content: [
      'Dark water trembles,',
      'a cold shadow calls your name—',
      'do not turn around.'
    ],
    reflection: 'Gothic horror haiku echoing themes from "Whispers In The Water".',
    platformUrl: 'https://www.goodreads.com/book/show/239422227-whispers-in-the-water',
    platformName: 'View on Goodreads'
  },
  {
    id: 'sample-flash-1',
    type: 'Flash Fiction',
    title: 'The Ancient Compass (Chapter Excerpt)',
    sourceBook: 'Flash Pack / Medium Publication',
    content: [
      'The brass needle did not spin north; it spun towards memory.',
      'When Amelia touched the glass casing, the dust of thirty forgotten winters vanished.',
      'A voice echoed from within the tarnished hinges: "You were never lost, you were simply waiting to be remembered."',
      'She closed her hand around it, knowing the trail back home had already begun.'
    ],
    reflection: 'Exploring fantasy realism and the intersection of memory and adventure.',
    platformUrl: 'https://medium.com/@bidisha253/the-ancient-compass-chapter-2-cd10336034d7',
    platformName: 'Read Chapter on Medium'
  },
  {
    id: 'sample-micro-1',
    type: 'Microfiction',
    title: 'The Photographer’s Negative',
    sourceBook: 'The Girl In The Photo',
    content: [
      'She developed the film in total darkness.',
      'When the chemical bath cleared, there were two silhouettes standing in the garden.',
      'She had been entirely alone all afternoon.'
    ],
    reflection: 'A brief chill from the eerie universe of "The Girl In The Photo".',
    platformUrl: 'https://www.goodreads.com/book/show/60869681-the-girl-in-the-photo',
    platformName: 'Explore on Goodreads'
  },
  {
    id: 'sample-advice-1',
    type: 'Writing Advice',
    title: 'The Courage to Release Overthinking',
    sourceBook: 'Writing Tips & Advice Series',
    content: [
      'The biggest hurdle an aspiring writer faces is not the blank page;',
      'it is the ruthless inner critic who insists on perfection before completion.',
      'Take the risk. Write badly until you write truthfully.',
      'Your story does not need to impress the world first—it just needs to exist.'
    ],
    reflection: 'Drawn from Bidisha’s interview with The Literature Times on writing routines.',
    platformUrl: 'https://www.facebook.com/writingtipsandadvice/',
    platformName: 'Writing Tips & Advice Community'
  }
];

export const AWARDS_LIST: AwardItem[] = [
  {
    id: 'awardsarc-2021',
    title: 'Best Writer Award',
    organization: 'AwardsArc',
    year: '2021',
    category: 'Literature & Creative Writing',
    description: 'Recognized for prolific storytelling and independent literary contributions across multiple fiction and poetry genres.',
    statusNote: 'Reported recognition in research dossier & Spectrum India feature; subject to formal author archiving.'
  },
  {
    id: 'india-prime-2021',
    title: 'Best Writer of 2021',
    organization: 'India Prime Awards',
    year: '2021',
    category: 'Fiction & Poetry',
    description: 'Conferred for outstanding dedication to independent book publishing and collaborative writing initiatives.',
    statusNote: 'Reported honor documented in author biography.'
  },
  {
    id: 'rising-star-2021',
    title: 'Best Writer Award',
    organization: 'Rising Star Awards',
    year: '2021',
    category: 'Emerging Independent Author',
    description: 'Honoring breakthrough creative writers making impactful strides across online and print literary spaces.',
    statusNote: 'Reported honor documented in public author records.'
  },
  {
    id: 'bharatiya-youth-2021',
    title: 'Bharatiya Youth Face of India',
    organization: 'Youth Literary Forum',
    year: '2021',
    category: 'Youth Cultural Icon',
    description: 'Celebrating energetic young Indian writers actively crafting new narratives in horror, romance, and poetry.',
    statusNote: 'Reported recognition.'
  },
  {
    id: 'spectrum-budding-writer',
    title: 'Budding Writer Award',
    organization: 'Spectrum Awards India',
    year: '2022',
    category: 'Creative Excellence',
    description: 'Conferred in recognition of early storytelling velocity, flash-fiction innovations, and prolific anthology publications.',
    statusNote: 'Documented in Spectrum India press release.'
  },
  {
    id: 'spectrum-influential-women',
    title: 'Influential Women Award',
    organization: 'Spectrum Awards India',
    year: '2022',
    category: 'Women in Arts & Literature',
    description: 'Recognizing female literary creators spearheading independent author platforms and fostering creative reading circles.',
    statusNote: 'Documented in Spectrum India press release.'
  }
];

export const MEDIA_FEATURES: MediaFeature[] = [
  {
    id: 'the-literature-times',
    outlet: 'The Literature Times',
    title: 'An Interview with Author Bidisha Bhattacharyya: Taking Risks Over Overthinking',
    excerpt: 'An in-depth exploration into Bidisha’s writing routine, her inspiration behind Flash Pack and horror stories, and how family encouragement shaped her career.',
    date: 'January 5, 2022',
    url: 'https://www.theliteraturetimes.com/an-interview-with-author-bidisha-bhattacharyya/',
    badge: 'Exclusive In-Depth Interview'
  },
  {
    id: 'spectrum-abnewswire',
    outlet: 'AB Newswire / Spectrum India',
    title: 'Bidisha Bhattacharyya — Creative, Kind, Empathetic Daydreamer',
    excerpt: 'A comprehensive author feature profiling Bidisha’s literary path, co-authorship of 30+ anthologies, and her philosophical outlook on life and creativity.',
    date: 'April 21, 2022',
    url: 'https://www.abnewswire.com/pressreleases/bidisha-bhattacharyya-creative-kind-empathetic-daydreamer-spectrum-india-2022_5965965.html',
    badge: 'National Press Feature'
  },
  {
    id: 'tumblr-literaire-milestone',
    outlet: 'Literaire Milestone on Tumblr',
    title: 'Beyond the Page: How Bidisha Bhattacharyya Is Reimagining Indian Indie Fiction',
    excerpt: 'Spotlight on an independent author carving her own trajectory across horror novellas, haiku, and multimedia storytelling.',
    date: '2024 Spotlight',
    url: 'https://www.tumblr.com/literairemilestone/819264464824205312/beyond-the-page-how-bidisha-bhattacharyya-is',
    badge: 'Literary Milestone Spotlight'
  },
  {
    id: 'quora-author-feature',
    outlet: 'Literaire Milestone on Quora',
    title: 'From West Bengal to the World: Meet Bidisha Bhattacharyya, Writing Horror That Stays With You',
    excerpt: 'A dedicated reading community feature discussing the eerie world of Whispers In The Water and the emergence of fresh Indian suspense writing.',
    date: 'Author Feature',
    url: 'https://www.quora.com/profile/Literaire-Milestone-Book-House/From-West-Bengal-to-the-World-Meet-Bidisha-Bhattacharyya-the-Young-Indian-Author-Writing-Horror-That-Stays-With-You-B',
    badge: 'Community Feature'
  },
  {
    id: 'bloglovin-author-spotlight',
    outlet: 'Bloglovin / LMBH House',
    title: 'Bidisha Bhattacharyya: A Young Author Making Waves in Indie Publishing',
    excerpt: 'Curated editorial spotlight on her digital footprint, writing craft, and expanding catalogue of works.',
    date: 'Editorial Feature',
    url: 'https://www.bloglovin.com/@lmbh/bidisha-bhattacharyya-a-young-author-making-14294907',
    badge: 'Editorial Spotlight'
  }
];

export const DIGITAL_DIRECTORY: DigitalPlatform[] = [
  // Social Media
  {
    name: 'Instagram',
    category: 'Social Media',
    handleOrType: '@bidisha.bhattacharya.5283',
    description: 'Visual updates, literary aesthetics, author musings, and personal book announcements.',
    url: 'https://www.instagram.com/bidisha.bhattacharya.5283/',
    iconName: 'Instagram',
    status: 'Public Listing'
  },
  {
    name: 'Facebook Page',
    category: 'Social Media',
    handleOrType: 'Writing Tips & Advice',
    description: 'Dedicated author page sharing practical writing tips, motivational prompts, and creative encouragement.',
    url: 'https://www.facebook.com/writingtipsandadvice/',
    iconName: 'Facebook',
    status: 'Verified Official'
  },
  {
    name: 'Facebook Share Feed',
    category: 'Social Media',
    handleOrType: 'Official Posts & Updates',
    description: 'Direct author updates, community shares, and interactive literary conversations.',
    url: 'https://www.facebook.com/share/1C7Rdyzpra/',
    iconName: 'Share2',
    status: 'Public Listing'
  },
  {
    name: 'X (Twitter)',
    category: 'Social Media',
    handleOrType: '@AmazingAuthorB',
    description: 'Micro-thoughts, writing sprint updates, quotes, and bookish banter.',
    url: 'https://x.com/AmazingAuthorB',
    iconName: 'Twitter',
    status: 'Public Listing'
  },
  {
    name: 'LinkedIn Professional',
    category: 'Social Media',
    handleOrType: 'Bidisha Bhattacharyya',
    description: 'Professional author profile, copywriting engagements, and publishing credentials.',
    url: 'https://www.linkedin.com/in/bidisha-bhattacharyya-7454b21a6',
    iconName: 'Linkedin',
    status: 'Verified Official'
  },

  // Writing & Publishing
  {
    name: 'Substack Newsletter',
    category: 'Writing & Publishing',
    handleOrType: '@authorbidisha',
    description: 'Direct-to-reader letters, exclusive essays, behind-the-scenes writing journals, and reflections.',
    url: 'https://authorbidisha.substack.com/',
    iconName: 'Mail',
    status: 'Verified Official'
  },
  {
    name: 'Medium Publications',
    category: 'Writing & Publishing',
    handleOrType: '@bidisha253',
    description: 'Serialized fiction chapters including "The Ancient Compass", essays on storytelling, and creative articles.',
    url: 'https://medium.com/@bidisha253',
    iconName: 'Feather',
    status: 'Verified Official'
  },
  {
    name: 'Wattpad Author Hub',
    category: 'Writing & Publishing',
    handleOrType: '@EsTellaToCruElla',
    description: 'Original serialized stories, romantic suspense, and community-driven reader feedback.',
    url: 'https://www.wattpad.com/user/EsTellaToCruElla',
    iconName: 'BookOpen',
    status: 'Verified Official'
  },
  {
    name: 'Wattpad Story Showcase',
    category: 'Writing & Publishing',
    handleOrType: 'Story #271381628',
    description: 'Featured serialized narrative on Wattpad with thousands of engaged chapter reads.',
    url: 'https://www.wattpad.com/story/271381628',
    iconName: 'BookHeart',
    status: 'Verified Official'
  },
  {
    name: 'Blogger / Love In Lifestyle',
    category: 'Writing & Publishing',
    handleOrType: 'loveinlifestyle.blogspot.com',
    description: 'Personal lifestyle blog, creative essays, relationships, and emotional wellbeing.',
    url: 'https://loveinlifestyle.blogspot.com/?m=1',
    iconName: 'Globe',
    status: 'Verified Official'
  },
  {
    name: 'Pinterest Inspiration',
    category: 'Writing & Publishing',
    handleOrType: '@writingisbliss',
    description: 'Aesthetic moodboards for upcoming novels, gothic imagery, character visual concepts, and poetry art.',
    url: 'https://www.pinterest.com/writingisbliss/',
    iconName: 'Pin',
    status: 'Public Listing'
  },
  {
    name: 'Gumroad Author Storefront',
    category: 'Writing & Publishing',
    handleOrType: 'bidishawrites.gumroad.com',
    description: 'Direct author merchandise, digital book editions, writing guides, and special PDF releases.',
    url: 'https://bidishawrites.gumroad.com/',
    iconName: 'ShoppingBag',
    status: 'Verified Official'
  },

  // Bookstores & Reading Communities
  {
    name: 'Goodreads Author Profile',
    category: 'Bookstores & Reading',
    handleOrType: 'Bidisha_Bhattacharyya (20521078)',
    description: 'Official verified Goodreads author page featuring 10+ recorded titles, ratings, and reader reviews.',
    url: 'https://www.goodreads.com/author/show/20521078.Bidisha_Bhattacharyya',
    iconName: 'Bookmark',
    status: 'Verified Official'
  },
  {
    name: 'Goodreads Full Works Catalogue',
    category: 'Bookstores & Reading',
    handleOrType: 'Complete Book List',
    description: 'Browse the complete index of solo works, editions, and collaborative entries on Goodreads.',
    url: 'https://www.goodreads.com/author/list/20521078.Bidisha_Bhattacharyya',
    iconName: 'Library',
    status: 'Verified Official'
  },
  {
    name: 'Amazon India Storefront',
    category: 'Bookstores & Reading',
    handleOrType: 'Author Page B09RJ2937Z',
    description: 'Order paperbacks and Kindle editions across India with fast prime distribution.',
    url: 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z?ref=ap_rdr&shoppingPortalEnabled=true',
    iconName: 'ShoppingCart',
    status: 'Verified Official'
  },
  {
    name: 'Amazon US Author Page',
    category: 'Bookstores & Reading',
    handleOrType: 'Author lovewriting123',
    description: 'International Kindle and paperback purchasing for North American readers.',
    url: 'https://www.amazon.com/author/lovewriting123',
    iconName: 'ExternalLink',
    status: 'Verified Official'
  },
  {
    name: 'Amazon Global Storefront',
    category: 'Bookstores & Reading',
    handleOrType: 'Global Catalog Hub',
    description: 'Worldwide distribution hub across Amazon UK, Europe, Australia, and Asia-Pacific.',
    url: 'https://www.amazon.com/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z?ref=ap_rdr&shoppingPortalEnabled=true',
    iconName: 'Globe',
    status: 'Verified Official'
  },
  {
    name: 'AbeBooks UK Author Archive',
    category: 'Bookstores & Reading',
    handleOrType: 'AbeBooks Author Record',
    description: 'Archived international bookseller bibliography detailing solo titles, anthologies, and literary background.',
    url: 'https://www.abebooks.co.uk/author/b09rj2937z/bidisha-bhattacharyya',
    iconName: 'Book',
    status: 'Public Listing'
  }
];

export const TIMELINE_MILESTONES = [
  {
    period: '2019 – 2020',
    title: 'Origins on YourQuote & Wattpad',
    description: 'Following her Class 12 milestones in West Bengal, Bidisha began sharing daily quotes, microfiction, and romantic suspense chapters on YourQuote and Wattpad, establishing her dedicated initial readership.',
    badge: 'Foundational Journey'
  },
  {
    period: '2020 – 2021',
    title: 'First Solo Collections & Anthology Incursions',
    description: 'Published her debut flash-fiction compilation "Flash Pack" with Evincepub Publishing, followed by early quote collections "Feelings" and "Thoughts". Simultaneously contributed short works to over 30 collaborative anthologies across India.',
    badge: 'Publishing Debut'
  },
  {
    period: '2021 – 2022',
    title: 'Horror & Poetic Milestones',
    description: 'Released acclaimed horror novellas "Whispers In The Water" and "The Girl In The Photo" via Notion Press XPress, alongside syllabic collection "Haiku Love". Featured in national press interviews with The Literature Times.',
    badge: 'National Recognition'
  },
  {
    period: '2022 – 2023',
    title: 'Literary Recognitions & Genre Exploration',
    description: 'Reported honors from AwardsArc, India Prime Awards, Rising Star Awards, and Spectrum Awards India. Ventured into romantic thrillers with "The Crime of Love" and serialized Mafia romance.',
    badge: 'Awards & Honors'
  },
  {
    period: '2024 – Present',
    title: 'Digital Expansion & "Pieces Of My Life"',
    description: 'Publication of her healing poetry opus "Pieces Of My Life" and "Let’s Just Live: Hope In Moments". Expansion into author newsletters on Substack, Medium series, and cross-platform creative mentorship.',
    badge: 'The Expanding Universe'
  }
];
