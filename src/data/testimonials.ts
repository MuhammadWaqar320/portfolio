export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** LinkedIn headline of the recommender. */
  title: string;
  initials: string;
  /** Tailwind gradient classes for the initials avatar. */
  avatarColor: string;
  /** How they know me, as shown on the LinkedIn recommendation. */
  relation: string;
  date: string;
}

/** Real LinkedIn recommendations (all given February 2024). Avatars are initials, not the recommenders' photos. */
export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote:
      "During Waqar's tenure at Fusion Startup Engineering Studio (formerly Nova Pakistan), he has consistently demonstrated outstanding development skills. I had the opportunity to work closely with him during his internship, where I witnessed his exceptional performance as a developer. He is incredibly eager to learn and readily accepts challenges. It has been gratifying to observe his growth from intern to proficient full-stack software engineer. Waqar would undoubtedly be a valuable addition to any team.",
    name: 'Hamad Safdar',
    title: 'Software Engineer at Emumba',
    initials: 'HS',
    avatarColor: 'from-[#0ea5e9] to-[#6366f1]',
    relation: 'Was my mentor',
    date: 'February 9, 2024',
  },
  {
    id: '2',
    quote:
      'I had the pleasure of working alongside Muhammad Waqar and can confidently recommend his exceptional skills and dedication. His innovative approach and strong work ethic make him a valuable asset to any team.',
    name: 'Basit Nawaz',
    title: 'Full Stack Developer | JavaScript | TypeScript | React | Next.js | Node.js | AI Integration',
    initials: 'BN',
    avatarColor: 'from-[#f43f5e] to-[#f97316]',
    relation: 'Worked together on different teams',
    date: 'February 7, 2024',
  },
  {
    id: '3',
    quote:
      "Waqar is a great resource to have on any team. He's supremely talented and very hardworking. I mentored him during his internship at Nova at the beginning of his career two years ago, and since then, he has grown into a great full-stack resource. He'll be a valuable asset to any team.",
    name: 'Waseem Tahir',
    title: 'Sr. Backend Eng. | NodeJS | JavaScript | AI Assisted Development | React | AWS | MongoDB | Postgres',
    initials: 'WT',
    avatarColor: 'from-[#10b981] to-[#14b8a6]',
    relation: 'Was my mentor',
    date: 'February 7, 2024',
  },
  {
    id: '4',
    quote:
      'Muhammad is an outstanding developer and a fantastic team player. His guidance in coding challenges was invaluable, showcasing remarkable skills and an intuitive problem-solving approach. I highly recommend him for any project where expertise and dedication are key.',
    name: 'Samad Saleem',
    title: 'Software Engineer | Full-Stack Engineer',
    initials: 'SS',
    avatarColor: 'from-[#8b5cf6] to-[#d946ef]',
    relation: 'Worked together on the same team',
    date: 'February 7, 2024',
  },
  {
    id: '5',
    quote:
      "I am pleased to write this recommendation for Waqar, whom I've had the pleasure of managing at Nova. During his time with us, Waqar consistently demonstrated exceptional skills that made him a valuable asset to our team. Waqar is a highly dedicated and motivated individual and works with diligence and enthusiasm, consistently delivering results that exceed expectations. I have no doubt that Waqar will excel in any future endeavors he undertakes and I wholeheartedly recommend Waqar without reservation. Any organization would be fortunate to have him as a member of their team.",
    name: 'Muhammad Ehtisham Ul Haq',
    title: 'Front-End Developer | Web & Mobile Apps | React, React Native, Next.js | JavaScript, TypeScript | Agile | AI',
    initials: 'EH',
    avatarColor: 'from-[#f59e0b] to-[#ef4444]',
    relation: 'Worked together on the same team',
    date: 'February 7, 2024',
  },
  {
    id: '6',
    quote:
      "I highly recommend Muhammad Waqar, who worked under my supervision as a React and React Native developer, proficient in Firebase and AWS services. Waqar is exceptionally hardworking, dedicated, and quick to learn. Their ability to deliver projects on time with excellent quality is commendable. Waqar's commitment to staying updated with the latest technologies and their knack for problem-solving make them an invaluable asset to any team. It was a pleasure working with Waqar, and I have no doubt they will continue to thrive and make significant contributions in their career.",
    name: 'Muhammad Ilyas',
    title: 'COO | Guardian | Mentor | Process Manager | Change Management',
    initials: 'MI',
    avatarColor: 'from-[#06b6d4] to-[#3b82f6]',
    relation: 'Managed me directly',
    date: 'February 7, 2024',
  },
];
