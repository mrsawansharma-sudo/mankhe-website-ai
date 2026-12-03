export interface PressArticle {
  id: string;
  source: string;
  category: string;
  dateOrLabel: string;
  title: string;
  subtitle?: string;
  summary: string;
  url: string;
  featuredOnFounderProfile?: boolean;
}

export const PRESS_COVERAGE: PressArticle[] = [
  {
    id: 'new-indian-express-dhamtari',
    source: 'The New Indian Express',
    category: 'National Press',
    dateOrLabel: 'June 28, 2026',
    title: 'Chhattisgarh’s Dhamtari set to transform agriculture into carbon credit powerhouse',
    summary:
      'Coverage of Dhamtari district’s strategic partnership with climate-tech organisation PRITHU to establish Chhattisgarh’s first Model Carbon Agriculture District—spanning Soil Organic Carbon restoration across ~80,000 hectares and AWD paddy cultivation across ~30,000 hectares.',
    url: 'https://www.newindianexpress.com/india/2026/Jun/28/chhattisgarhs-dhamtari-set-to-transform-agriculture-into-carbon-credit-powerhouse',
    featuredOnFounderProfile: true,
  },
  {
    id: 'dprcg-model-carbon-district',
    source: 'DPR Chhattisgarh',
    category: 'Government Release',
    dateOrLabel: 'Official State Portal',
    title: 'धमतरी बनेगा छत्तीसगढ़ का पहला मॉडल कार्बन कृषि जिला',
    subtitle: 'Dhamtari to Become Chhattisgarh’s First Model Carbon Agriculture District',
    summary:
      'Official announcement from the Directorate of Public Relations, Government of Chhattisgarh, highlighting the district’s carbon agriculture roadmap for soil health, water conservation, and farmer income.',
    url: 'https://dprcg.gov.in/post/1782297174/%E0%A4%A7%E0%A4%AE%E0%A4%A4%E0%A4%B0%E0%A5%80-%E0%A4%AC%E0%A4%A8%E0%A5%87%E0%A4%97%E0%A4%BE-%E0%A4%9B%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A5%80%E0%A4%B8%E0%A4%97%E0%A5%9D-%E0%A4%95%E0%A4%BE-%E0%A4%AA%E0%A4%B9%E0%A4%B2%E0%A4%BE-%E0%A4%AE%E0%A5%89%E0%A4%A1%E0%A4%B2-%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AC%E0%A4%A8-%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%9C%E0%A4%BF%E0%A4%B2%E0%A4%BE',
    featuredOnFounderProfile: true,
  },
  {
    id: 'yuva-dhamtari-sawan-star',
    source: 'Yuva Dhamtari',
    category: 'Founder Spotlight',
    dateOrLabel: 'Yuva Star Feature',
    title: "From a Local Idea to a ₹1.5 Crore Investment: Building Dhamtari's First Carbon Credit Startup",
    summary:
      'District Administration spotlight on Sawan Sharma, Founder of MANKHE Private Limited, chronicling how a local climate-tech vision from Dhamtari is creating verifiable carbon credit opportunities for farmers and rural communities.',
    url: 'https://yuvadhamtari.com/yuva-star-details.php?id=3',
    featuredOnFounderProfile: true,
  },
  {
    id: 'yuva-dhamtari-carbon-blog',
    source: 'Yuva Dhamtari',
    category: 'District Feature',
    dateOrLabel: 'Innovation Blog',
    title: 'CG First Carbon Farming District — Dhamtari',
    subtitle: 'धमतरी बनेगा छत्तीसगढ़ का पहला Carbon Farming District: Innovation से Sustainable Agriculture की ओर एक बड़ा कदम',
    summary:
      'In-depth feature on Dhamtari’s transition toward climate-resilient agriculture, soil carbon restoration, water-saving paddy methods, and new green livelihoods for farmers.',
    url: 'https://yuvadhamtari.com/blog-details.php?id=4',
    featuredOnFounderProfile: true,
  },
];
