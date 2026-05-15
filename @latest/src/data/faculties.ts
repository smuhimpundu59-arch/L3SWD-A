export type Faculty = {
  slug: string;
  name: string;
  description: string;
  highlights: string[];
};

export const faculties: Faculty[] = [
  {
    slug: 'agriculture-and-animal-sciences',
    name: 'Faculty of Agriculture and Animal Sciences',
    description:
      'Training and research in agriculture, agribusiness, crop protection, and animal production for sustainable development.',
    highlights: ['Agri-food systems', 'Livestock production', 'Sustainable farming practices'],
  },
  {
    slug: 'arts-and-social-sciences',
    name: 'Faculty of Arts and Social Sciences',
    description:
      'Programs in humanities and social sciences to support community development, governance, and cultural research.',
    highlights: ['Sociology & Anthropology', 'Public Administration', 'Cultural studies'],
  },
  {
    slug: 'business-and-management',
    name: 'Faculty of Business and Management',
    description:
      'Leadership-focused education in business administration, entrepreneurship, and management for economic growth.',
    highlights: ['Accounting & Finance', 'Entrepreneurship', 'Management & Leadership'],
  },
  {
    slug: 'education',
    name: 'Faculty of Education',
    description:
      'Teacher education and educational sciences preparing professionals to improve learning outcomes and teaching quality.',
    highlights: ['Curriculum & Instruction', 'Educational Psychology', 'Teacher Training'],
  },
  {
    slug: 'engineering',
    name: 'Faculty of Engineering',
    description:
      'Engineering education that combines theory and practice to solve real-world technical challenges.',
    highlights: ['Civil Engineering', 'Electrical Engineering', 'Industrial & Systems support'],
  },
  {
    slug: 'health-sciences',
    name: 'Faculty of Health Sciences',
    description:
      'Training in health disciplines, research, and community health to strengthen Rwanda’s healthcare systems.',
    highlights: ['Public Health', 'Clinical training', 'Health research'],
  },
  {
    slug: 'law',
    name: 'Faculty of Law',
    description:
      'Legal education supporting justice, rule of law, and effective public and private sector practice.',
    highlights: ['Constitutional law', 'Business law', 'Human rights'],
  },
  {
    slug: 'medicine',
    name: 'Faculty of Medicine',
    description:
      'Medical training, clinical rotations, and research initiatives to produce competent healthcare professionals.',
    highlights: ['Clinical clerkships', 'Medical research', 'Community outreach'],
  },
  {
    slug: 'science-and-technology',
    name: 'Faculty of Science and Technology',
    description:
      'Scientific and technological education for innovation, data-driven solutions, and applied research.',
    highlights: ['Computer & Data Science', 'Physics & Applied Sciences', 'Laboratory-based learning'],
  },
  {
    slug: 'environmental-sciences',
    name: 'Faculty of Environmental Sciences',
    description:
      'Sustainable environmental management and research for resilient ecosystems and responsible resource use.',
    highlights: ['Environmental monitoring', 'Climate & resilience', 'Natural resource management'],
  },
];

export function getFacultyBySlug(slug: string) {
  return faculties.find((f) => f.slug === slug) ?? null;
}

