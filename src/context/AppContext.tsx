import React, { createContext, useContext, useState, useEffect } from 'react';

// ==========================================
// 1. DATA MODELS & TYPES
// ==========================================

export interface Skill {
  name: string;
  proficiency: number; // 0 to 100
}

export interface TimelineItem {
  year: number;
  title: string;
  description: string;
}

export interface Availability {
  days: string[];
  time: string;
  travelDistance: string;
}

export interface Artist {
  id: string;
  name: string;
  stageName: string;
  email: string;
  phone: string;
  type: 'Singer' | 'DJ' | 'Band' | 'Musician' | 'Comedian' | 'Dancer';
  genres: string[];
  languages: string[];
  experience: string; // e.g. "5+ Years"
  skills: Skill[];
  avatar: string;
  cover: string;
  instagram: string;
  youtube: string;
  spotify: string;
  portfolioVideos: string[];
  portfolioGallery: string[];
  city: string; // Pune, Mumbai, Bangalore, Hyderabad
  availability: Availability;
  completionRate: number; // %
  acceptanceRate: number; // %
  responseRate: number; // %
  cancellationRate: number; // %
  averageRating: number;
  completedGigs: number;
  repeatVenues: number;
  yearsActive: number;
  badges: ('New Artist' | 'Verified Artist' | 'Top Performer' | 'Elite Artist' | 'Featured Artist')[];
  timeline: TimelineItem[];
  views: number;
  trustScore: number; // 0 to 100
  bio: string;
  followersCount: number;
}

export interface Venue {
  id: string;
  name: string;
  businessType: 'Cafe' | 'Restaurant' | 'Hotel' | 'Pub' | 'Club' | 'Event Space';
  address: string;
  city: string; // Pune, Mumbai, Bangalore, Hyderabad
  capacity: number;
  description: string;
  images: string[];
  trustScore: number;
  responseTime: string; // e.g. "< 30 mins"
  completionRate: number;
  repeatArtistRate: number;
  rating: number;
  badges: ('Verified Venue' | 'Premium Venue' | 'Live Music Partner')[];
  eventsHosted: number;
  contactEmail: string;
  contactPhone: string;
}

export interface ActivityFeedItem {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorType: 'artist' | 'venue';
  city: string;
  action: string; // "uploaded a new reel", "completed a performance", etc.
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: { id: string; authorName: string; content: string; time: string }[];
  views: number;
  shares: number;
  likedByMe?: boolean;
}

export interface CollaborationRequest {
  id: string;
  authorId: string;
  authorName: string;
  authorStageName: string;
  authorAvatar: string;
  authorType: string;
  city: string;
  lookingFor: 'Guitarist' | 'Drummer' | 'Keyboard Player' | 'Singer' | 'DJ' | 'Bassist';
  description: string;
  skillsRequired: string[];
  datePosted: string;
  status: 'Open' | 'Closed';
  applicants: { id: string; name: string; instrument: string; matchPercentage: number; message: string }[];
}

export interface PipelineCard {
  id: string;
  artistId: string;
  artistName: string;
  artistType: string;
  artistAvatar: string;
  gigTitle: string;
  matchScore: number;
  stage: 'Interested' | 'Invited' | 'Applied' | 'Shortlisted' | 'Booked';
  budget: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  reference?: {
    type: 'gig' | 'collab';
    title: string;
    status?: string;
  };
}

export interface ChatThread {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerAvatar: string;
  partnerType: 'artist' | 'venue';
  lastMessage: string;
  lastMessageTime: string;
  messages: Message[];
  unreadCount: number;
  online: boolean;
  typing: boolean;
  pinned: boolean;
}

export interface OpenMicEvent {
  id: string;
  title: string;
  venueName: string;
  city: string;
  date: string;
  time: string;
  capacity: number;
  registered: string[]; // List of artist names
  waitlist: string[]; // Waitlisted artist names
  description: string;
  genreFocus: string;
}

export interface VenueGig {
  id: string;
  venueId: string;
  venueName: string;
  title: string;
  description: string;
  genre: string;
  budget: string;
  date: string;
  city: string;
}

// ==========================================
// FUTURE MONETIZATION SCHEMAS (Database Placeholders)
// ==========================================
export interface Subscription {
  id: string;
  userId: string;
  planType: 'free' | 'premium_artist' | 'premium_venue' | 'enterprise';
  status: 'active' | 'cancelled' | 'expired';
  billingPeriod: 'monthly' | 'yearly';
  price: number;
  currency: 'INR';
  startDate: string;
  endDate: string;
}

export interface FeaturedProfile {
  id: string;
  artistId: string;
  city: string;
  startDate: string;
  endDate: string;
  amountPaid: number;
}

export interface FeaturedVenue {
  id: string;
  venueId: string;
  city: string;
  startDate: string;
  endDate: string;
  amountPaid: number;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  status: 'pending' | 'success' | 'failed' | 'refunded';
  transactionId: string;
  platformFee: number;
  tax: number;
  netPayout: number;
  createdAt: string;
}

export interface Referral {
  id: string;
  referrerId: string;
  refereeId: string;
  status: 'pending' | 'joined' | 'rewarded';
  rewardCode: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  maxUses: number;
  usedCount: number;
  expiryDate: string;
}

// ==========================================
// 2. CONTEXT INTERFACE
// ==========================================

interface AppContextProps {
  // Authentication & Simulator
  activeRole: 'artist' | 'venue' | 'admin' | 'guest';
  setActiveRole: (role: 'artist' | 'venue' | 'admin' | 'guest') => void;
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  currentUserId: string;

  // Databases
  artists: Artist[];
  setArtists: React.Dispatch<React.SetStateAction<Artist[]>>;
  venues: Venue[];
  setVenues: React.Dispatch<React.SetStateAction<Venue[]>>;
  gigs: VenueGig[];
  setGigs: React.Dispatch<React.SetStateAction<VenueGig[]>>;
  activityFeed: ActivityFeedItem[];
  setActivityFeed: React.Dispatch<React.SetStateAction<ActivityFeedItem[]>>;
  collabRequests: CollaborationRequest[];
  setCollabRequests: React.Dispatch<React.SetStateAction<CollaborationRequest[]>>;
  pipelineCards: PipelineCard[];
  setPipelineCards: React.Dispatch<React.SetStateAction<PipelineCard[]>>;
  chatThreads: ChatThread[];
  setChatThreads: React.Dispatch<React.SetStateAction<ChatThread[]>>;
  openMicEvents: OpenMicEvent[];
  setOpenMicEvents: React.Dispatch<React.SetStateAction<OpenMicEvent[]>>;

  // Follow & Save Systems
  followedArtists: string[]; // list of ids
  toggleFollowArtist: (artistId: string) => void;
  savedVenues: string[]; // list of ids
  toggleSaveVenue: (venueId: string) => void;
  talentCollections: { [name: string]: string[] };
  addToCollection: (collectionName: string, artistId: string) => void;
  removeFromCollection: (collectionName: string, artistId: string) => void;

  // Actions
  addNewArtist: (artist: Partial<Artist>) => void;
  addNewVenue: (venue: Partial<Venue>) => void;
  postActivity: (content: string, image?: string) => void;
  likePost: (postId: string) => void;
  commentPost: (postId: string, content: string) => void;
  sendCollabRequest: (request: Partial<CollaborationRequest>) => void;
  applyForCollab: (requestId: string, message: string) => void;
  movePipelineCard: (cardId: string, toStage: PipelineCard['stage']) => void;
  sendMessage: (threadId: string, text: string, reference?: Message['reference']) => void;
  inviteArtistToApply: (artistId: string, gigTitle: string, budget: string) => void;
  handleInviteAction: (threadId: string, msgId: string, action: 'Apply' | 'Decline' | 'Save For Later') => void;
  registerOpenMic: (eventId: string, artistName: string) => void;

  // Verification Portal Actions
  approveVerification: (id: string, type: 'artist' | 'venue') => void;
  denyVerification: (id: string, type: 'artist' | 'venue') => void;

  // Dynamic Scores Formulas
  calculatePortfolioStrength: (artist: Artist) => number;
  calculateVenueQualityScore: (venue: Venue) => number;

  // Future monetization state (Placeholders)
  subscriptions: Subscription[];
  featuredProfiles: FeaturedProfile[];
  featuredVenues: FeaturedVenue[];
  payments: Payment[];
  referrals: Referral[];
  promoCodes: PromoCode[];
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

// ==========================================
// 3. SEED DATA
// ==========================================

const seedArtists: Artist[] = [
  {
    id: 'art-1',
    name: 'Aditi Sharma',
    stageName: 'Aditi Live',
    email: 'aditi@artistlink.in',
    phone: '+91 98234 56789',
    type: 'Singer',
    genres: ['Acoustic Pop', 'Sufi', 'Bollywood Indie'],
    languages: ['Hindi', 'English', 'Marathi'],
    experience: '4+ Years',
    bio: 'Soulful acoustic vocalist based in Pune. Performing weekly at Pune and Mumbai elite rooftops. Known for turning casual crowds into singing ensembles.',
    skills: [
      { name: 'Live Vocals', proficiency: 95 },
      { name: 'Acoustic Guitar', proficiency: 80 },
      { name: 'Crowd Engagement', proficiency: 90 },
      { name: 'MC Hosting', proficiency: 70 }
    ],
    avatar: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=300&auto=format&fit=crop',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
    instagram: 'https://instagram.com/aditi_live_acoustic',
    youtube: 'https://youtube.com/c/AditiSharmaMusic',
    spotify: 'https://open.spotify.com/artist/aditi-live',
    portfolioVideos: ['https://www.w3schools.com/html/mov_bbb.mp4'],
    portfolioGallery: [
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=400&auto=format&fit=crop'
    ],
    city: 'Pune',
    availability: {
      days: ['Friday', 'Saturday', 'Sunday'],
      time: 'Evening (6 PM - 11 PM)',
      travelDistance: 'Within 100 km'
    },
    completionRate: 98,
    acceptanceRate: 90,
    responseRate: 95,
    cancellationRate: 2,
    averageRating: 4.9,
    completedGigs: 112,
    repeatVenues: 14,
    yearsActive: 4,
    badges: ['Verified Artist', 'Top Performer', 'Elite Artist'],
    timeline: [
      { year: 2023, title: 'Began Performing', description: 'Started open-mics in Pune cafes.' },
      { year: 2024, title: 'First Paid Residency', description: 'Signed weekly residency with High Spirits.' },
      { year: 2025, title: '100+ Live Gigs', description: 'Crossed the milestone of 100 professional performances.' },
      { year: 2026, title: 'Elite Badge Verification', description: 'Awarded Top Performer status on ArtistLink.' }
    ],
    views: 1450,
    trustScore: 97,
    followersCount: 382
  },
  {
    id: 'art-2',
    name: 'Arjun Mehta',
    stageName: 'DJ Edge',
    email: 'edge@djedge.in',
    phone: '+91 91234 56780',
    type: 'DJ',
    genres: ['Tech House', 'EDM', 'Bollywood Remix'],
    languages: ['English', 'Hindi'],
    experience: '6 Years',
    bio: 'Pumping energy into Mumbai & Bangalore club scenes. Electronic producer first, deck controller second.',
    skills: [
      { name: 'Music Production', proficiency: 90 },
      { name: 'Sound Engineering', proficiency: 85 },
      { name: 'Crowd Engagement', proficiency: 92 }
    ],
    avatar: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=300&auto=format&fit=crop',
    cover: 'https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=1000&auto=format&fit=crop',
    instagram: 'https://instagram.com/djedge_india',
    youtube: 'https://youtube.com/c/DJEdgeMumbai',
    spotify: 'https://open.spotify.com/artist/djedge',
    portfolioVideos: ['https://www.w3schools.com/html/movie.mp4'],
    portfolioGallery: [
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=400&auto=format&fit=crop'
    ],
    city: 'Mumbai',
    availability: {
      days: ['Thursday', 'Friday', 'Saturday'],
      time: 'Late Night (9 PM - 2 AM)',
      travelDistance: 'All India Tour'
    },
    completionRate: 100,
    acceptanceRate: 85,
    responseRate: 98,
    cancellationRate: 0,
    averageRating: 4.8,
    completedGigs: 85,
    repeatVenues: 8,
    yearsActive: 6,
    badges: ['Verified Artist', 'Top Performer'],
    timeline: [
      { year: 2021, title: 'Bedroom DJing to Clubs', description: 'Debuted at Kitty Su Mumbai.' },
      { year: 2023, title: 'Festival Debut', description: 'Performed at Sunburn Campus tour.' },
      { year: 2025, title: 'Verified DJ Artist', description: 'Profile verified and response rate secured.' }
    ],
    views: 2120,
    trustScore: 95,
    followersCount: 521
  },
  {
    id: 'art-3',
    name: 'The Deccan Rhythms',
    stageName: 'Deccan Rhythms',
    email: 'deccan@rhythms.com',
    phone: '+91 88888 77777',
    type: 'Band',
    genres: ['Carnatic Rock', 'Progressive Fusion', 'Indie Folk'],
    languages: ['Telugu', 'Kannada', 'English', 'Hindi'],
    experience: '3 Years',
    bio: 'Bangalore based fusion band bringing classical Carnatic patterns to heavy progressive guitar riffs.',
    skills: [
      { name: 'Live Vocals', proficiency: 90 },
      { name: 'Music Production', proficiency: 75 },
      { name: 'Sound Engineering', proficiency: 80 }
    ],
    avatar: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=300&auto=format&fit=crop',
    cover: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=1000&auto=format&fit=crop',
    instagram: 'https://instagram.com/deccan_rhythms',
    youtube: 'https://youtube.com/c/DeccanRhythms',
    spotify: 'https://open.spotify.com/artist/deccan-rhythms',
    portfolioVideos: [],
    portfolioGallery: [],
    city: 'Bangalore',
    availability: {
      days: ['Saturday', 'Sunday'],
      time: 'Evening (7 PM - 11 PM)',
      travelDistance: 'All India Tour'
    },
    completionRate: 95,
    acceptanceRate: 80,
    responseRate: 90,
    cancellationRate: 5,
    averageRating: 4.7,
    completedGigs: 45,
    repeatVenues: 5,
    yearsActive: 3,
    badges: ['Verified Artist'],
    timeline: [
      { year: 2024, title: 'Band Setup', description: '5 musicians united in Bangalore.' },
      { year: 2025, title: 'Album Launch', description: 'Released first EP on Spotify.' }
    ],
    views: 890,
    trustScore: 89,
    followersCount: 215
  },
  {
    id: 'art-4',
    name: 'Kabir Khan',
    stageName: 'Kabir Comedy',
    email: 'kabir@comedy.in',
    phone: '+91 77777 66666',
    type: 'Comedian',
    genres: ['Observational Standup', 'Improv', 'Political Satire'],
    languages: ['Hindi', 'English'],
    experience: '5 Years',
    bio: 'Humor from everyday Hyderabadi lifestyle. Sold out 10 corporate events this year. Quick on feet, interactive crowd work champion.',
    skills: [
      { name: 'Crowd Engagement', proficiency: 98 },
      { name: 'MC Hosting', proficiency: 95 }
    ],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=1000&auto=format&fit=crop',
    instagram: 'https://instagram.com/kabir_standup',
    youtube: 'https://youtube.com/c/KabirKhanStandup',
    spotify: '',
    portfolioVideos: [],
    portfolioGallery: [],
    city: 'Hyderabad',
    availability: {
      days: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      time: 'Evening (6 PM - 10 PM)',
      travelDistance: 'Within 500 km'
    },
    completionRate: 97,
    acceptanceRate: 92,
    responseRate: 94,
    cancellationRate: 3,
    averageRating: 4.8,
    completedGigs: 95,
    repeatVenues: 9,
    yearsActive: 5,
    badges: ['Verified Artist', 'Top Performer'],
    timeline: [
      { year: 2022, title: 'Open mic regular', description: 'Hyderabad comedy clubs.' },
      { year: 2024, title: 'First Tour', description: 'Went on 4-city India Tour.' }
    ],
    views: 1200,
    trustScore: 94,
    followersCount: 310
  },
  {
    id: 'art-5',
    name: 'Neha Roy',
    stageName: 'Neha Acoustic',
    email: 'neha@roy.com',
    phone: '+91 99999 12345',
    type: 'Singer',
    genres: ['Bollywood Retro', 'Classical Indie', 'Pop acoustic'],
    languages: ['Hindi', 'Bengali', 'English'],
    experience: '1 Year',
    bio: 'Fresh acoustic singer-songwriter in Pune. Capturing vintage 90s vibes with high-end modern voice control.',
    skills: [
      { name: 'Live Vocals', proficiency: 85 },
      { name: 'Acoustic Guitar', proficiency: 70 }
    ],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    cover: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=1000&auto=format&fit=crop',
    instagram: 'https://instagram.com/neha_retro_acoustic',
    youtube: '',
    spotify: '',
    portfolioVideos: [],
    portfolioGallery: [],
    city: 'Pune',
    availability: {
      days: ['Saturday', 'Sunday'],
      time: 'Afternoon & Evening',
      travelDistance: 'Within 20 km'
    },
    completionRate: 100,
    acceptanceRate: 100,
    responseRate: 100,
    cancellationRate: 0,
    averageRating: 4.5,
    completedGigs: 4,
    repeatVenues: 0,
    yearsActive: 1,
    badges: ['New Artist'],
    timeline: [
      { year: 2025, title: 'Music Grad', description: 'Graduated from FLAME University music dept.' },
      { year: 2026, title: 'ArtistLink launch', description: 'Onboarded as fresh verified performer.' }
    ],
    views: 140,
    trustScore: 82,
    followersCount: 15
  }
];

const seedVenues: Venue[] = [
  {
    id: 'ven-1',
    name: 'The High Spirits Cafe',
    businessType: 'Cafe',
    address: 'Koregaon Park, Lane 6',
    city: 'Pune',
    capacity: 250,
    description: 'Punes iconic backyard music venue. Hosting live acoustic acts, alternative rock bands, and stand-up comedians for over 15 years.',
    images: [
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop'
    ],
    trustScore: 98,
    responseTime: '< 15 mins',
    completionRate: 100,
    repeatArtistRate: 75,
    rating: 4.9,
    badges: ['Verified Venue', 'Live Music Partner'],
    eventsHosted: 420,
    contactEmail: 'gigs@highspiritscafe.com',
    contactPhone: '020-26123456'
  },
  {
    id: 'ven-2',
    name: 'AntiSocial Lower Parel',
    businessType: 'Club',
    address: 'Mathuradas Mill Compound, Lower Parel',
    city: 'Mumbai',
    capacity: 400,
    description: 'An underground warehouse for independent sub-cultures, cutting edge electronic music, experimental metal, and indie festivals.',
    images: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop'
    ],
    trustScore: 96,
    responseTime: '< 30 mins',
    completionRate: 98,
    repeatArtistRate: 60,
    rating: 4.8,
    badges: ['Verified Venue', 'Premium Venue'],
    eventsHosted: 280,
    contactEmail: 'programming@socialoffline.in',
    contactPhone: '022-49123456'
  },
  {
    id: 'ven-3',
    name: 'Windmills of Your Mind',
    businessType: 'Restaurant',
    address: 'Whitefield',
    city: 'Bangalore',
    capacity: 180,
    description: 'A beautiful microbrewery and jazz theatre. Sophisticated, silent-audience acoustic and jazz curation with premium sound architecture.',
    images: [
      'https://images.unsplash.com/photo-1485686531765-ba63b07845a7?q=80&w=600&auto=format&fit=crop'
    ],
    trustScore: 99,
    responseTime: '< 2 hours',
    completionRate: 100,
    repeatArtistRate: 80,
    rating: 4.9,
    badges: ['Verified Venue', 'Premium Venue', 'Live Music Partner'],
    eventsHosted: 190,
    contactEmail: 'curator@windmills.in',
    contactPhone: '080-49652100'
  },
  {
    id: 'ven-4',
    name: 'The Hylife Rooftop',
    businessType: 'Pub',
    address: 'Jubilee Hills, Road 36',
    city: 'Hyderabad',
    capacity: 500,
    description: 'Sprawling high energy rooftop lounge. Featuring weekend touring EDM/Bollywood DJs and live commercial regional bands.',
    images: [
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=600&auto=format&fit=crop'
    ],
    trustScore: 92,
    responseTime: '< 4 hours',
    completionRate: 95,
    repeatArtistRate: 50,
    rating: 4.6,
    badges: ['Verified Venue'],
    eventsHosted: 150,
    contactEmail: 'bookings@hylife.in',
    contactPhone: '040-23456789'
  }
];

const seedGigs: VenueGig[] = [
  {
    id: 'gig-1',
    venueId: 'ven-1',
    venueName: 'The High Spirits Cafe',
    title: 'Acoustic Sufi Night Residency',
    description: 'Looking for a solo singer or duo capable of running a 2-hour Sufi & Bollywood Acoustic set for high energy Friday crowds.',
    genre: 'Sufi / Acoustic Pop',
    budget: '₹12,000 per gig',
    date: 'June 12, 2026',
    city: 'Pune'
  },
  {
    id: 'gig-2',
    venueId: 'ven-2',
    venueName: 'AntiSocial Lower Parel',
    title: 'Electronic Tech House Showcase',
    description: 'Opening slot (1.5 hours) for a local rising Techno/Tech-house controller DJ. Direct track mixing required, no pre-mixes.',
    genre: 'Tech House / Minimal Techno',
    budget: '₹18,000 per gig',
    date: 'June 19, 2026',
    city: 'Mumbai'
  },
  {
    id: 'gig-3',
    venueId: 'ven-3',
    venueName: 'Windmills of Your Mind',
    title: 'Weekend Jazz & Blues Duo',
    description: 'Premium curated jazz dinner. Looking for a pianist/vocalist duo or saxophonist combo. Strict listening crowd, pristine room acoustics.',
    genre: 'Jazz / Soul / Blues',
    budget: '₹25,000 per night',
    date: 'June 20, 2026',
    city: 'Bangalore'
  }
];

const seedActivities: ActivityFeedItem[] = [
  {
    id: 'feed-1',
    authorId: 'art-1',
    authorName: 'Aditi Sharma (Aditi Live)',
    authorAvatar: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=300&auto=format&fit=crop',
    authorType: 'artist',
    city: 'Pune',
    action: 'uploaded a new performance reel',
    time: '2 hours ago',
    content: 'Chords, Sufi, and sunset. Here is a short clip of our performance of "O Re Piya" last night at High Spirits Pune! Thank you for the massive chorus Pune fam! ❤️🎹',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=600&auto=format&fit=crop',
    likes: 42,
    comments: [
      { id: 'c1', authorName: 'Arjun Mehta', content: 'Incredible vocals! That transition to Sufi was so smooth.', time: '1 hour ago' },
      { id: 'c2', authorName: 'The High Spirits Cafe', content: 'You absolute star! The crowd did not want you to leave.', time: '45 mins ago' }
    ],
    views: 310,
    shares: 12,
    likedByMe: false
  },
  {
    id: 'feed-2',
    authorId: 'ven-1',
    authorName: 'The High Spirits Cafe',
    authorAvatar: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop',
    authorType: 'venue',
    city: 'Pune',
    action: 'opened live artist applications',
    time: '1 day ago',
    content: 'We are officially booking for our mid-monsoon Independent Acoustic Nights! If you are a singer-songwriter with original tracks and custom acoustic covers, hit apply. Pune/Mumbai artists preferred.',
    likes: 18,
    comments: [
      { id: 'c3', authorName: 'Neha Roy', content: 'Just sent my application! Hope to perform on that historic stage.', time: '18 hours ago' }
    ],
    views: 480,
    shares: 24,
    likedByMe: true
  },
  {
    id: 'feed-3',
    authorId: 'art-2',
    authorName: 'Arjun Mehta (DJ Edge)',
    authorAvatar: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=300&auto=format&fit=crop',
    authorType: 'artist',
    city: 'Mumbai',
    action: 'reached a milestone',
    time: '2 days ago',
    content: '100% Booking Completion and Verified Status unlocked on ArtistLink! 🔥 Huge shoutout to AntiSocial Mumbai and Toit Bangalore for hosting me repeatedly. Hard work pays off!',
    likes: 89,
    comments: [],
    views: 750,
    shares: 8,
    likedByMe: false
  }
];

const seedCollabs: CollaborationRequest[] = [
  {
    id: 'col-1',
    authorId: 'art-1',
    authorName: 'Aditi Sharma',
    authorStageName: 'Aditi Live',
    authorAvatar: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=300&auto=format&fit=crop',
    authorType: 'Singer',
    city: 'Pune',
    lookingFor: 'Keyboard Player',
    description: 'Looking for a keyboard/synth player in Pune for acoustic-pop sets. Need someone who can play live ambient pads and match dynamic Sufi structures. Gigs already lined up!',
    skillsRequired: ['Keyboard Playing', 'Arranging', 'Improv'],
    datePosted: 'June 3, 2026',
    status: 'Open',
    applicants: [
      { id: 'art-3', name: 'The Deccan Rhythms Keyboardist', instrument: 'Keyboard Player', matchPercentage: 88, message: 'Hey Aditi, I am Bangalore based but in Pune for 2 months. Id love to jam and collaborate for these sets!' }
    ]
  },
  {
    id: 'col-2',
    authorId: 'art-3',
    authorName: 'The Deccan Rhythms',
    authorStageName: 'Deccan Rhythms',
    authorAvatar: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=300&auto=format&fit=crop',
    authorType: 'Band',
    city: 'Bangalore',
    lookingFor: 'Singer',
    description: 'Our progressive Carnatic rock outfit is looking for an additional vocalist who can swing between heavy English rock choruses and classical Telugu/Sanskrit swarams.',
    skillsRequired: ['Carnatic vocals', 'Heavy rock vocals'],
    datePosted: 'May 30, 2026',
    status: 'Open',
    applicants: []
  }
];

const seedPipeline: PipelineCard[] = [
  {
    id: 'pipe-1',
    artistId: 'art-1',
    artistName: 'Aditi Sharma',
    artistType: 'Singer',
    artistAvatar: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=300&auto=format&fit=crop',
    gigTitle: 'Acoustic Sufi Night Residency',
    matchScore: 98,
    stage: 'Shortlisted',
    budget: '₹12,000'
  },
  {
    id: 'pipe-2',
    artistId: 'art-5',
    artistName: 'Neha Roy',
    artistType: 'Singer',
    artistAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    gigTitle: 'Acoustic Sufi Night Residency',
    matchScore: 85,
    stage: 'Applied',
    budget: '₹10,000'
  },
  {
    id: 'pipe-3',
    artistId: 'art-2',
    artistName: 'Arjun Mehta',
    artistType: 'DJ',
    artistAvatar: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=300&auto=format&fit=crop',
    gigTitle: 'Electronic Tech House Showcase',
    matchScore: 95,
    stage: 'Booked',
    budget: '₹18,000'
  },
  {
    id: 'pipe-4',
    artistId: 'art-4',
    artistName: 'Kabir Khan',
    artistType: 'Comedian',
    artistAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    gigTitle: 'Comedy Standup Hour',
    matchScore: 92,
    stage: 'Invited',
    budget: '₹20,000'
  }
];

const seedChats: ChatThread[] = [
  {
    id: 'chat-1',
    partnerId: 'ven-1',
    partnerName: 'The High Spirits Cafe',
    partnerAvatar: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop',
    partnerType: 'venue',
    lastMessage: 'Let us coordinate soundcheck for next Friday.',
    lastMessageTime: '6:30 PM',
    unreadCount: 1,
    online: true,
    typing: false,
    pinned: true,
    messages: [
      { id: 'm1', senderId: 'ven-1', senderName: 'The High Spirits Cafe', content: 'Hey Aditi, loved your reel. Would you be available for our Sufi Acoustica slot next Friday?', timestamp: '4:00 PM' },
      { id: 'm2', senderId: 'art-1', senderName: 'Aditi Sharma', content: 'Hi High Spirits team! Yes, I would love to perform. Fridays work perfectly for my band layout.', timestamp: '4:15 PM' },
      { id: 'm3', senderId: 'ven-1', senderName: 'The High Spirits Cafe', content: 'Let us coordinate soundcheck for next Friday.', timestamp: '6:30 PM' }
    ]
  },
  {
    id: 'chat-2',
    partnerId: 'art-2',
    partnerName: 'Arjun Mehta (DJ Edge)',
    partnerAvatar: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=300&auto=format&fit=crop',
    partnerType: 'artist',
    lastMessage: 'Invitation received for Electronic Showcase.',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    online: false,
    typing: false,
    pinned: false,
    messages: [
      {
        id: 'invite-1',
        senderId: 'ven-2',
        senderName: 'AntiSocial Lower Parel',
        content: 'You have been invited to apply for our "Electronic Tech House Showcase" on June 19, 2026. Budget: ₹18,000.',
        timestamp: 'Yesterday',
        reference: {
          type: 'gig',
          title: 'Electronic Tech House Showcase',
          status: 'Invited' // Can change to 'Apply', 'Decline', 'Save For Later'
        }
      }
    ]
  }
];

const seedOpenMics: OpenMicEvent[] = [
  {
    id: 'om-1',
    title: 'Pune Unplugged Open Mic',
    venueName: 'The High Spirits Cafe',
    city: 'Pune',
    date: 'June 10, 2026',
    time: '6:00 PM - 9:00 PM',
    capacity: 20,
    registered: ['Neha Roy', 'Rahul Sen', 'Vikram Rao'],
    waitlist: [],
    description: 'Punes monthly launchpad for singer-songwriters, comedians, and poets. Each slot gets exactly 7 minutes. Bring your own acoustic instrument/backing track.',
    genreFocus: 'Acoustic / Stand-up'
  },
  {
    id: 'om-2',
    title: 'Mumbai Electro-Jam Open Deck',
    venueName: 'AntiSocial Lower Parel',
    city: 'Mumbai',
    date: 'June 15, 2026',
    time: '8:00 PM - 11:30 PM',
    capacity: 12,
    registered: ['DJ Spark', 'SyntheX', 'DJ edge', 'BeatsByDeep', 'Aman V', 'Priyanka D', 'RetroShift', 'BassDrop', 'Gaurav K', 'ZenTechno', 'NoiseFlow', 'StaticPulse'],
    waitlist: ['Rahul & The Band', 'DJ Kush'],
    description: 'Open decks for electronic acts, beat producers, and bedroom DJs. Bring a USB with Rekordbox formatted tracks. 15 minute slots.',
    genreFocus: 'Electronic / Techno / EDM'
  }
];

// ==========================================
// 4. PROVIDER IMPLEMENTATION
// ==========================================

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRole, setActiveRole] = useState<'artist' | 'venue' | 'admin' | 'guest'>('guest');
  const [activeScreen, setActiveScreen] = useState('landing');
  
  // Custom mock databases
  const [artists, setArtists] = useState<Artist[]>(seedArtists);
  const [venues, setVenues] = useState<Venue[]>(seedVenues);
  const [gigs, setGigs] = useState<VenueGig[]>(seedGigs);
  const [activityFeed, setActivityFeed] = useState<ActivityFeedItem[]>(seedActivities);
  const [collabRequests, setCollabRequests] = useState<CollaborationRequest[]>(seedCollabs);
  const [pipelineCards, setPipelineCards] = useState<PipelineCard[]>(seedPipeline);
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(seedChats);
  const [openMicEvents, setOpenMicEvents] = useState<OpenMicEvent[]>(seedOpenMics);

  // Saved / follow system
  const [followedArtists, setFollowedArtists] = useState<string[]>(['art-2']); // Seeded with DJ Edge
  const [savedVenues, setSavedVenues] = useState<string[]>(['ven-1']); // Seeded with High Spirits
  const [talentCollections, setTalentCollections] = useState<{ [name: string]: string[] }>({
    'Acoustic Artists': ['art-1', 'art-5'],
    'Weekend DJs': ['art-2'],
    'Premium Talent': ['art-1', 'art-2', 'art-4']
  });

  // Monetization Placeholders (Tables mapped to states to futureproof)
  const [subscriptions] = useState<Subscription[]>([
    { id: 'sub-1', userId: 'art-1', planType: 'premium_artist', status: 'active', billingPeriod: 'monthly', price: 999, currency: 'INR', startDate: '2026-05-01', endDate: '2026-06-01' }
  ]);
  const [featuredProfiles] = useState<FeaturedProfile[]>([
    { id: 'feat-art-1', artistId: 'art-1', city: 'Pune', startDate: '2026-06-01', endDate: '2026-06-08', amountPaid: 2500 }
  ]);
  const [featuredVenues] = useState<FeaturedVenue[]>([
    { id: 'feat-ven-1', venueId: 'ven-1', city: 'Pune', startDate: '2026-06-01', endDate: '2026-06-08', amountPaid: 5000 }
  ]);
  const [payments] = useState<Payment[]>([
    { id: 'pay-1', bookingId: 'pipe-3', amount: 18000, status: 'success', transactionId: 'TXN_987654321', platformFee: 900, tax: 324, netPayout: 16776, createdAt: '2026-06-02T12:00:00Z' }
  ]);
  const [referrals] = useState<Referral[]>([
    { id: 'ref-1', referrerId: 'art-1', refereeId: 'art-5', status: 'joined', rewardCode: 'PROMO10' }
  ]);
  const [promoCodes] = useState<PromoCode[]>([
    { id: 'promo-1', code: 'LAUNCH20', discountType: 'percentage', discountValue: 20, maxUses: 100, usedCount: 35, expiryDate: '2026-12-31' }
  ]);

  // Current logged in simulator profile id depending on selection
  const currentUserId = activeRole === 'artist' ? 'art-1' : (activeRole === 'venue' ? 'ven-1' : 'guest');

  // Dynamic Portfolio Strength Calculator (Artist)
  const calculatePortfolioStrength = (artist: Artist): number => {
    let score = 0;
    if (artist.avatar) score += 15;
    if (artist.cover) score += 10;
    if (artist.bio && artist.bio.length > 20) score += 15;
    if (artist.portfolioVideos && artist.portfolioVideos.length > 0) score += 20;
    if (artist.completedGigs > 0) score += 15;
    if (artist.availability && artist.availability.days.length > 0) score += 15;
    if (artist.instagram || artist.youtube || artist.spotify) score += 10;
    return score;
  };

  // Dynamic Venue Quality Score Calculator
  const calculateVenueQualityScore = (venue: Venue): number => {
    let score = 0;
    
    // Response time: up to 20 points
    if (venue.responseTime === '< 15 mins' || venue.responseTime === '< 30 mins') score += 20;
    else if (venue.responseTime === '< 2 hours') score += 15;
    else if (venue.responseTime === '< 4 hours') score += 10;
    else score += 5;

    // Rating: up to 30 points (rating out of 5, mapped to scale of 30)
    score += Math.round(venue.rating * 6);

    // Repeat artist rate: up to 20 points (e.g. 75% rate -> 15 points)
    score += Math.round((venue.repeatArtistRate / 100) * 20);

    // Events hosted: up to 20 points
    if (venue.eventsHosted > 100) score += 20;
    else if (venue.eventsHosted > 20) score += 15;
    else if (venue.eventsHosted > 0) score += 10;

    // Profile details complete (address, capacity, contact): up to 10 points
    if (venue.address && venue.capacity && venue.contactEmail) score += 10;

    return Math.min(score, 100);
  };

  const toggleFollowArtist = (artistId: string) => {
    setFollowedArtists(prev => {
      const isFollowing = prev.includes(artistId);
      const newFollows = isFollowing ? prev.filter(id => id !== artistId) : [...prev, artistId];
      
      // Update followers count of target artist
      setArtists(artList => artList.map(art => {
        if (art.id === artistId) {
          return {
            ...art,
            followersCount: art.followersCount + (isFollowing ? -1 : 1)
          };
        }
        return art;
      }));

      return newFollows;
    });
  };

  const toggleSaveVenue = (venueId: string) => {
    setSavedVenues(prev => prev.includes(venueId) ? prev.filter(id => id !== venueId) : [...prev, venueId]);
  };

  const addToCollection = (collectionName: string, artistId: string) => {
    setTalentCollections(prev => {
      const collection = prev[collectionName] || [];
      if (collection.includes(artistId)) return prev;
      return {
        ...prev,
        [collectionName]: [...collection, artistId]
      };
    });
  };

  const removeFromCollection = (collectionName: string, artistId: string) => {
    setTalentCollections(prev => {
      const collection = prev[collectionName] || [];
      return {
        ...prev,
        [collectionName]: collection.filter(id => id !== artistId)
      };
    });
  };

  const addNewArtist = (newArt: Partial<Artist>) => {
    const fresh: Artist = {
      id: `art-${Date.now()}`,
      name: newArt.name || 'Anonymous Performer',
      stageName: newArt.stageName || newArt.name || 'Anonymous',
      email: newArt.email || '',
      phone: newArt.phone || '',
      type: newArt.type || 'Singer',
      genres: newArt.genres || [],
      languages: newArt.languages || ['English'],
      experience: newArt.experience || '1 Year',
      bio: newArt.bio || '',
      skills: newArt.skills || [],
      avatar: newArt.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
      cover: newArt.cover || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
      instagram: newArt.instagram || '',
      youtube: newArt.youtube || '',
      spotify: newArt.spotify || '',
      portfolioVideos: newArt.portfolioVideos || [],
      portfolioGallery: newArt.portfolioGallery || [],
      city: newArt.city || 'Pune',
      availability: newArt.availability || { days: ['Friday', 'Saturday'], time: 'Evening', travelDistance: 'Within 50 km' },
      completionRate: 100,
      acceptanceRate: 100,
      responseRate: 100,
      cancellationRate: 0,
      averageRating: 5.0,
      completedGigs: 0,
      repeatVenues: 0,
      yearsActive: 1,
      badges: ['New Artist', 'Verified Artist'],
      timeline: [
        { year: 2026, title: 'Joined ArtistLink', description: 'Established professional credentials.' }
      ],
      views: 10,
      trustScore: 80,
      followersCount: 0
    };

    setArtists(prev => [fresh, ...prev]);

    // Create automatically an activity post
    const act: ActivityFeedItem = {
      id: `act-${Date.now()}`,
      authorId: fresh.id,
      authorName: `${fresh.name} (${fresh.stageName})`,
      authorAvatar: fresh.avatar,
      authorType: 'artist',
      city: fresh.city,
      action: 'became verified',
      time: 'Just now',
      content: `Hello live performance family! 🎹 I am excited to announce that I have joined ArtistLink as a verified ${fresh.type}! Check out my profile and feel free to connect or invite me for upcoming slots!`,
      likes: 0,
      comments: [],
      views: 1,
      shares: 0
    };
    setActivityFeed(prev => [act, ...prev]);
  };

  const addNewVenue = (newVen: Partial<Venue>) => {
    const fresh: Venue = {
      id: `ven-${Date.now()}`,
      name: newVen.name || 'Untitled Venue',
      businessType: newVen.businessType || 'Cafe',
      address: newVen.address || 'Address Area',
      city: newVen.city || 'Pune',
      capacity: newVen.capacity || 100,
      description: newVen.description || '',
      images: newVen.images || ['https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop'],
      trustScore: 85,
      responseTime: '< 1 hour',
      completionRate: 100,
      repeatArtistRate: 0,
      rating: 5.0,
      badges: ['Verified Venue'],
      eventsHosted: 0,
      contactEmail: newVen.contactEmail || '',
      contactPhone: newVen.contactPhone || ''
    };

    setVenues(prev => [fresh, ...prev]);

    const act: ActivityFeedItem = {
      id: `act-${Date.now()}`,
      authorId: fresh.id,
      authorName: fresh.name,
      authorAvatar: fresh.images[0],
      authorType: 'venue',
      city: fresh.city,
      action: 'posted new event space',
      time: 'Just now',
      content: `We are live! ${fresh.name} is now on ArtistLink! We have a booking capacity of ${fresh.capacity} guests and are searching for acoustic performers and top talent. Follow us to get notified of upcoming gigs.`,
      likes: 0,
      comments: [],
      views: 1,
      shares: 0
    };
    setActivityFeed(prev => [act, ...prev]);
  };

  const postActivity = (content: string, image?: string) => {
    let authorName = 'Guest Performer';
    let authorAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop';
    let authorType: 'artist' | 'venue' = 'artist';
    let city = 'Pune';

    if (activeRole === 'artist') {
      const art = artists.find(a => a.id === currentUserId);
      if (art) {
        authorName = `${art.name} (${art.stageName})`;
        authorAvatar = art.avatar;
        authorType = 'artist';
        city = art.city;
      }
    } else if (activeRole === 'venue') {
      const ven = venues.find(v => v.id === currentUserId);
      if (ven) {
        authorName = ven.name;
        authorAvatar = ven.images[0];
        authorType = 'venue';
        city = ven.city;
      }
    }

    const post: ActivityFeedItem = {
      id: `feed-${Date.now()}`,
      authorId: currentUserId,
      authorName,
      authorAvatar,
      authorType,
      city,
      action: 'shared an update',
      time: 'Just now',
      content,
      image,
      likes: 0,
      comments: [],
      views: 1,
      shares: 0
    };

    setActivityFeed(prev => [post, ...prev]);
  };

  const likePost = (postId: string) => {
    setActivityFeed(prev => prev.map(post => {
      if (post.id === postId) {
        const liked = !post.likedByMe;
        return {
          ...post,
          likes: post.likes + (liked ? 1 : -1),
          likedByMe: liked
        };
      }
      return post;
    }));
  };

  const commentPost = (postId: string, content: string) => {
    let commentator = 'Anonymous Performer';
    if (activeRole === 'artist') {
      commentator = artists.find(a => a.id === currentUserId)?.stageName || commentator;
    } else if (activeRole === 'venue') {
      commentator = venues.find(v => v.id === currentUserId)?.name || commentator;
    } else if (activeRole === 'admin') {
      commentator = 'Platform Administrator';
    }

    setActivityFeed(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: `c-${Date.now()}`,
              authorName: commentator,
              content,
              time: 'Just now'
            }
          ]
        };
      }
      return post;
    }));
  };

  const sendCollabRequest = (req: Partial<CollaborationRequest>) => {
    const art = artists.find(a => a.id === currentUserId);
    if (!art) return;

    const fresh: CollaborationRequest = {
      id: `col-${Date.now()}`,
      authorId: art.id,
      authorName: art.name,
      authorStageName: art.stageName,
      authorAvatar: art.avatar,
      authorType: art.type,
      city: art.city,
      lookingFor: req.lookingFor || 'Guitarist',
      description: req.description || '',
      skillsRequired: req.skillsRequired || [],
      datePosted: 'Today',
      status: 'Open',
      applicants: []
    };

    setCollabRequests(prev => [fresh, ...prev]);

    // Create feed activity post for network effects
    const act: ActivityFeedItem = {
      id: `act-${Date.now()}`,
      authorId: art.id,
      authorName: `${art.name} (${art.stageName})`,
      authorAvatar: art.avatar,
      authorType: 'artist',
      city: art.city,
      action: 'published a collaboration request',
      time: 'Just now',
      content: `I am looking for a talented ${fresh.lookingFor} in ${fresh.city}! \n\n"${fresh.description}" \n\nIf you have these skills and want to play together, head to the Collaboration Hub to apply!`,
      likes: 0,
      comments: [],
      views: 1,
      shares: 0
    };
    setActivityFeed(prev => [act, ...prev]);
  };

  const applyForCollab = (requestId: string, message: string) => {
    const applicant = artists.find(a => a.id === currentUserId);
    if (!applicant) return;

    setCollabRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        // Calculate dynamic match percentage based on skills
        const matchPct = 85; // Mock match score
        const newApp = {
          id: applicant.id,
          name: applicant.stageName,
          instrument: applicant.type,
          matchPercentage: matchPct,
          message
        };

        // Create message conversation thread automatically
        setTimeout(() => {
          triggerAutoChat(
            req.authorId,
            req.authorName,
            req.authorAvatar,
            `Hey! I saw your Collaboration Post seeking a ${req.lookingFor}. Here is my application: "${message}"`
          );
        }, 100);

        return {
          ...req,
          applicants: [...req.applicants, newApp]
        };
      }
      return req;
    }));
  };

  const triggerAutoChat = (partnerId: string, partnerName: string, partnerAvatar: string, initialMsg: string) => {
    setChatThreads(prev => {
      const existIndex = prev.findIndex(t => t.partnerId === partnerId);
      const newMsg: Message = {
        id: `msg-${Date.now()}`,
        senderId: currentUserId,
        senderName: activeRole === 'artist' ? 'Aditi Sharma' : 'Venue Partner',
        content: initialMsg,
        timestamp: 'Just now'
      };

      if (existIndex > -1) {
        const updated = [...prev];
        updated[existIndex] = {
          ...updated[existIndex],
          lastMessage: initialMsg,
          lastMessageTime: 'Just now',
          messages: [...updated[existIndex].messages, newMsg]
        };
        return updated;
      } else {
        const newThread: ChatThread = {
          id: `chat-${Date.now()}`,
          partnerId,
          partnerName,
          partnerAvatar,
          partnerType: activeRole === 'artist' ? 'venue' : 'artist',
          lastMessage: initialMsg,
          lastMessageTime: 'Just now',
          messages: [newMsg],
          unreadCount: 0,
          online: true,
          typing: false,
          pinned: false
        };
        return [newThread, ...prev];
      }
    });
  };

  const movePipelineCard = (cardId: string, toStage: PipelineCard['stage']) => {
    setPipelineCards(prev => prev.map(card => {
      if (card.id === cardId) {
        // Log status change or send automatic notification to artist
        if (toStage === 'Booked' || toStage === 'Shortlisted' || toStage === 'Invited') {
          setTimeout(() => {
            triggerSystemChatNotification(card.artistId, card.artistName, card.artistAvatar, toStage, card.gigTitle);
          }, 200);
        }
        return {
          ...card,
          stage: toStage
        };
      }
      return card;
    }));
  };

  const triggerSystemChatNotification = (artId: string, artName: string, artAvatar: string, stage: string, gigTitle: string) => {
    const venName = venues.find(v => v.id === currentUserId)?.name || 'The Venue';
    let systemText = '';
    if (stage === 'Booked') {
      systemText = `🎉 CONGRATULATIONS! ${venName} has officially booked you for the event: "${gigTitle}"! We will send you contract agreements and soundcheck details shortly.`;
    } else if (stage === 'Shortlisted') {
      systemText = `⭐ Great news! ${venName} has shortlisted your profile for the gig: "${gigTitle}". They will reach out here to iron out budget parameters.`;
    } else if (stage === 'Invited') {
      systemText = `✉️ You have been invited by ${venName} to apply for: "${gigTitle}". Hit Apply or Decline.`;
    }

    setChatThreads(prev => {
      const index = prev.findIndex(t => t.partnerId === artId);
      const newMsg: Message = {
        id: `msg-sys-${Date.now()}`,
        senderId: currentUserId,
        senderName: venName,
        content: systemText,
        timestamp: 'Just now'
      };

      if (index > -1) {
        const updated = [...prev];
        updated[index] = {
          ...updated[index],
          lastMessage: systemText,
          lastMessageTime: 'Just now',
          messages: [...updated[index].messages, newMsg]
        };
        return updated;
      } else {
        return [
          {
            id: `chat-${Date.now()}`,
            partnerId: artId,
            partnerName: artName,
            partnerAvatar: artAvatar,
            partnerType: 'artist',
            lastMessage: systemText,
            lastMessageTime: 'Just now',
            messages: [newMsg],
            unreadCount: 1,
            online: true,
            typing: false,
            pinned: false
          },
          ...prev
        ];
      }
    });
  };

  const sendMessage = (threadId: string, text: string, reference?: Message['reference']) => {
    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        const newMsg: Message = {
          id: `msg-${Date.now()}`,
          senderId: currentUserId,
          senderName: activeRole === 'artist' ? 'Aditi Sharma' : 'The High Spirits Cafe',
          content: text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          reference
        };

        // Simulated replies for interactive chat typing effect
        if (activeRole === 'artist') {
          setTimeout(() => {
            simulatePartnerReply(threadId, t.partnerName);
          }, 3000);
        }

        return {
          ...t,
          lastMessage: text,
          lastMessageTime: 'Just now',
          messages: [...t.messages, newMsg],
          unreadCount: 0
        };
      }
      return t;
    }));
  };

  const simulatePartnerReply = (threadId: string, partnerName: string) => {
    // Make the chat partner "type"
    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) return { ...t, typing: true };
      return t;
    }));

    setTimeout(() => {
      setChatThreads(prev => prev.map(t => {
        if (t.id === threadId) {
          const replies = [
            `Perfect! Let's arrange soundcheck. We usually have acoustic slots around 7:30 PM.`,
            `Sounds awesome. Could you send over a link to your latest performance or video?`,
            `Sure, what are your commercial expectations for this slot? We have some budget flexibility.`,
            `Awesome, I will run this past our scheduling team and block the dates!`
          ];
          const text = replies[Math.floor(Math.random() * replies.length)];
          const replyMsg: Message = {
            id: `msg-rep-${Date.now()}`,
            senderId: t.partnerId,
            senderName: partnerName,
            content: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          return {
            ...t,
            typing: false,
            lastMessage: text,
            lastMessageTime: 'Just now',
            messages: [...t.messages, replyMsg],
            unreadCount: 1
          };
        }
        return t;
      }));
    }, 2000);
  };

  const inviteArtistToApply = (artistId: string, gigTitle: string, budget: string) => {
    const artObj = artists.find(a => a.id === artistId);
    if (!artObj) return;

    const venName = venues.find(v => v.id === currentUserId)?.name || 'The Venue';
    const inviteText = `You have been invited to apply for the gig: "${gigTitle}". Preferred Budget: ${budget}.`;

    const newMsg: Message = {
      id: `invite-${Date.now()}`,
      senderId: currentUserId,
      senderName: venName,
      content: inviteText,
      timestamp: 'Just now',
      reference: {
        type: 'gig',
        title: gigTitle,
        status: 'Invited'
      }
    };

    setChatThreads(prev => {
      const idx = prev.findIndex(t => t.partnerId === artistId);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          lastMessage: inviteText,
          lastMessageTime: 'Just now',
          messages: [...updated[idx].messages, newMsg]
        };
        return updated;
      } else {
        return [
          {
            id: `chat-${Date.now()}`,
            partnerId: artistId,
            partnerName: artObj.name,
            partnerAvatar: artObj.avatar,
            partnerType: 'artist',
            lastMessage: inviteText,
            lastMessageTime: 'Just now',
            messages: [newMsg],
            unreadCount: 1,
            online: true,
            typing: false,
            pinned: false
          },
          ...prev
        ];
      }
    });

    // Also push to pipeline
    const newPipeCard: PipelineCard = {
      id: `pipe-${Date.now()}`,
      artistId: artObj.id,
      artistName: artObj.name,
      artistType: artObj.type,
      artistAvatar: artObj.avatar,
      gigTitle,
      matchScore: 92,
      stage: 'Invited',
      budget
    };
    setPipelineCards(prev => [...prev, newPipeCard]);
  };

  const handleInviteAction = (threadId: string, msgId: string, action: 'Apply' | 'Decline' | 'Save For Later') => {
    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          messages: t.messages.map(m => {
            if (m.id === msgId && m.reference) {
              // Set message status
              return {
                ...m,
                reference: {
                  ...m.reference,
                  status: action
                }
              };
            }
            return m;
          })
        };
      }
      return t;
    }));

    // Send notification response chat
    const threadObj = chatThreads.find(t => t.id === threadId);
    if (!threadObj) return;

    const actionText = action === 'Apply' 
      ? `✅ I have applied to the invite! I look forward to working together.`
      : (action === 'Decline' ? `❌ Thank you for the invitation, but I cannot perform on this date. Let's keep in touch!` : `⭐ I have saved this invitation for later check.`);

    setTimeout(() => {
      const actionMsg: Message = {
        id: `msg-act-${Date.now()}`,
        senderId: currentUserId,
        senderName: 'Aditi Sharma',
        content: actionText,
        timestamp: 'Just now'
      };

      setChatThreads(prev => prev.map(t => {
        if (t.id === threadId) {
          return {
            ...t,
            lastMessage: actionText,
            lastMessageTime: 'Just now',
            messages: [...t.messages, actionMsg]
          };
        }
        return t;
      }));

      // Update Pipeline Card State
      if (action === 'Apply') {
        setPipelineCards(prev => prev.map(card => {
          if (card.artistId === currentUserId && card.gigTitle === threadObj.messages.find(m => m.id === msgId)?.reference?.title) {
            return {
              ...card,
              stage: 'Applied'
            };
          }
          return card;
        }));
      }
    }, 500);
  };

  const registerOpenMic = (eventId: string, artistName: string) => {
    setOpenMicEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        const isRegistered = e.registered.includes(artistName) || e.waitlist.includes(artistName);
        if (isRegistered) return e; // Already registered

        if (e.registered.length < e.capacity) {
          return {
            ...e,
            registered: [...e.registered, artistName]
          };
        } else {
          return {
            ...e,
            waitlist: [...e.waitlist, artistName]
          };
        }
      }
      return e;
    }));
  };

  // Verification Portal Approve/Deny
  const approveVerification = (id: string, type: 'artist' | 'venue') => {
    if (type === 'artist') {
      setArtists(prev => prev.map(art => {
        if (art.id === id) {
          const freshBadges = [...art.badges];
          if (!freshBadges.includes('Verified Artist')) {
            freshBadges.push('Verified Artist');
          }
          return { ...art, badges: freshBadges as any, trustScore: Math.min(art.trustScore + 10, 100) };
        }
        return art;
      }));
    } else {
      setVenues(prev => prev.map(ven => {
        if (ven.id === id) {
          const freshBadges = [...ven.badges];
          if (!freshBadges.includes('Verified Venue')) {
            freshBadges.push('Verified Venue');
          }
          return { ...ven, badges: freshBadges as any, trustScore: Math.min(ven.trustScore + 8, 100) };
        }
        return ven;
      }));
    }
  };

  const denyVerification = (id: string, type: 'artist' | 'venue') => {
    // Demote or flag
    if (type === 'artist') {
      setArtists(prev => prev.map(art => {
        if (art.id === id) {
          return { ...art, badges: art.badges.filter(b => b !== 'Verified Artist') as any, trustScore: Math.max(art.trustScore - 15, 40) };
        }
        return art;
      }));
    } else {
      setVenues(prev => prev.map(ven => {
        if (ven.id === id) {
          return { ...ven, badges: ven.badges.filter(b => b !== 'Verified Venue') as any, trustScore: Math.max(ven.trustScore - 12, 40) };
        }
        return ven;
      }));
    }
  };

  return (
    <AppContext.Provider value={{
      activeRole, setActiveRole,
      activeScreen, setActiveScreen,
      currentUserId,
      artists, setArtists,
      venues, setVenues,
      gigs, setGigs,
      activityFeed, setActivityFeed,
      collabRequests, setCollabRequests,
      pipelineCards, setPipelineCards,
      chatThreads, setChatThreads,
      openMicEvents, setOpenMicEvents,
      followedArtists, toggleFollowArtist,
      savedVenues, toggleSaveVenue,
      talentCollections, addToCollection, removeFromCollection,
      addNewArtist, addNewVenue,
      postActivity, likePost, commentPost,
      sendCollabRequest, applyForCollab,
      movePipelineCard, sendMessage, inviteArtistToApply, handleInviteAction,
      registerOpenMic,
      approveVerification, denyVerification,
      calculatePortfolioStrength, calculateVenueQualityScore,

      // Future monetization metrics mappings
      subscriptions,
      featuredProfiles,
      featuredVenues,
      payments,
      referrals,
      promoCodes
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside an AppProvider');
  return context;
};
