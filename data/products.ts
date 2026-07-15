export type Product = {
  slug: string;
  name: string;
  englishName: string;
  shortDescription: string;
  meaning: string;
  details: string[];
  occasion: string;
  image: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "gold-wealth-dragon-boat",
    name: "烫金聚宝盆龙船",
    englishName: "Gilded Fortune Dragon Boat",
    shortDescription: "以龙船承载聚财寓意，适合开业、乔迁与敬神祈福。",
    meaning: "龙行聚势，聚宝纳福，象征事业顺风、财气汇聚。",
    details: ["原创龙船造型", "烫金纸材层次制作", "可按供奉空间调整尺寸"],
    occasion: "开业、乔迁、敬神供奉",
    image: "/placeholders/dragon-boat.svg",
    featured: true
  },
  {
    slug: "prosperity-pineapple-tower",
    name: "步步高升旺梨塔",
    englishName: "Prosperity Pineapple Tower",
    shortDescription: "层层堆叠的旺梨塔，表达步步高升与家运兴旺。",
    meaning: "旺梨取旺来之意，塔形向上，寓意贵人扶持、事业稳升。",
    details: ["立体折纸结构", "金红搭配", "适合年节与神诞摆设"],
    occasion: "新年、神诞、家宅祈福",
    image: "/placeholders/pineapple-tower.svg",
    featured: true
  },
  {
    slug: "large-golden-pineapple",
    name: "大型金旺梨",
    englishName: "Large Golden Pineapple",
    shortDescription: "大器饱满的金旺梨，适合需要明显祝福主视觉的空间。",
    meaning: "金旺梨象征旺气进门、福气丰盈，适合收藏与供奉。",
    details: ["大型手工主体", "饱满金色纸艺", "限量排期制作"],
    occasion: "供桌主视觉、节庆布置",
    image: "/placeholders/golden-pineapple.svg",
    featured: true
  },
  {
    slug: "wealth-god-golden-pineapple-pail",
    name: "财神旺梨一桶金",
    englishName: "Wealth God Pineapple Fortune Pail",
    shortDescription: "财神、旺梨与一桶金组合，喜庆但保留收藏质感。",
    meaning: "一桶金寓意财库充盈，财神旺梨带来财运与好兆头。",
    details: ["组合式福品", "适合送礼", "可预留祝福牌位置"],
    occasion: "开市、送礼、年节",
    image: "/placeholders/fortune-pail.svg",
    featured: true
  },
  {
    slug: "six-six-smooth",
    name: "六六大顺",
    englishName: "Sixfold Smooth Blessing",
    shortDescription: "以六数成套设计，祝愿凡事顺遂、家业安稳。",
    meaning: "六六大顺代表顺利、圆满与人事和合。",
    details: ["成套折纸福品", "适合家用供奉", "可搭配其他系列"],
    occasion: "家宅祈福、日常供奉",
    image: "/placeholders/six-blessing.svg",
    featured: true
  },
  {
    slug: "seven-star-wealth-vault",
    name: "七星聚财库",
    englishName: "Seven Star Wealth Vault",
    shortDescription: "七星布局结合财库概念，适合重视寓意层次的客户。",
    meaning: "七星引财，财库守成，象征守财、聚财与稳定累积。",
    details: ["七星排列", "财库主题", "细节密度较高"],
    occasion: "敬神、事业祈福、收藏",
    image: "/placeholders/wealth-vault.svg",
    featured: true
  },
  {
    slug: "golden-prosperity-pig",
    name: "招财金猪",
    englishName: "Golden Fortune Pig",
    shortDescription: "圆润金猪造型，寓意富足、好收成与安稳财气。",
    meaning: "金猪象征福足财厚，适合摆设与赠礼。",
    details: ["亲和造型", "金色主体", "小型空间友好"],
    occasion: "送礼、家宅摆设、年节",
    image: "/placeholders/golden-pig.svg",
    featured: true
  },
  {
    slug: "golden-fortune-gourd",
    name: "聚福金葫芦",
    englishName: "Golden Fortune Gourd",
    shortDescription: "葫芦纳福，适合祈求平安、健康与福气绵长。",
    meaning: "葫芦谐音福禄，象征纳福、护佑与圆满。",
    details: ["葫芦主题", "可成对订制", "适合长辈与家庭"],
    occasion: "平安祈福、送礼、家宅供奉",
    image: "/placeholders/golden-gourd.svg",
    featured: true
  }
];

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug);
