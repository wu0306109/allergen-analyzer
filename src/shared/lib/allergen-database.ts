import { Allergen, AllergenCategory, AllergenSeverity } from '@/entities/allergen';

/**
 * Comprehensive allergen and ingredient flag database
 * Based on Taiwan, EU, and US regulatory standards
 * Data source: Enhanced ingredient flags dataset
 */
const ALLERGEN_DATA: Allergen[] = [
  // === MAIN ALLERGENS (TW/EU/US Common) ===
  {
    id: 'ALG-TW-CRUSTACEANS',
    name: '甲殼類及其製品',
    nameEn: 'Crustaceans',
    aliases: ['蝦', '蟹', '龍蝦', '蝦醬'],
    examples: ['蝦仁', '螃蟹棒', '蝦醬炒飯'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.HIGH,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '台灣、歐盟與美國皆屬強制標示之過敏原。',
  },
  {
    id: 'ALG-TW-MANGO',
    name: '芒果及其製品',
    nameEn: 'Mango',
    aliases: ['芒果'],
    examples: ['芒果乾', '芒果冰'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW'],
    description: '台灣規範特有；歐美多不列為強制標示之主要過敏原。',
  },
  {
    id: 'ALG-COM-PEANUT',
    name: '花生及其製品',
    nameEn: 'Peanut',
    aliases: ['落花生', '花生', '花生醬', '花生粉', '花生油'],
    examples: ['花生醬', '花生粉'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.HIGH,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '主要過敏原之一。',
  },
  {
    id: 'ALG-COM-MILK',
    name: '牛奶、羊奶及其製品',
    nameEn: 'Milk (cow/goat) and products',
    aliases: ['乳', '乳製品', '牛奶', '羊奶', '奶粉', '起司', '乳清', '酪蛋白'],
    examples: ['奶粉', '乳清粉', '起司'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.HIGH,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '台灣明定乳糖醇例外；美、歐皆屬主要過敏原。',
  },
  {
    id: 'ALG-COM-EGG',
    name: '蛋及其製品',
    nameEn: 'Egg',
    aliases: ['全蛋粉', '蛋白粉', '蛋黃粉', '雞蛋', '蛋白', '蛋黃'],
    examples: ['蛋麵', '美乃滋'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '雞蛋及其製品過敏原。',
  },
  {
    id: 'ALG-COM-TREENUTS',
    name: '堅果類及其製品',
    nameEn: 'Tree nuts',
    aliases: ['杏仁', '核桃', '腰果', '榛果', '開心果', '巴西堅果', '松子', '夏威夷豆'],
    examples: ['綜合堅果', '榛果醬'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.HIGH,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '常與花生分開標示。',
  },
  {
    id: 'ALG-COM-SESAME',
    name: '芝麻及其製品',
    nameEn: 'Sesame',
    aliases: ['芝麻糊', '芝麻醬', 'Tahini', '芝麻'],
    examples: ['芝麻餅', 'Hummus（含 Tahini）'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '美國自 2023 年起納入主要過敏原。',
  },
  {
    id: 'ALG-TW-GLUTEN-CEREALS',
    name: '含麩質之穀物及其製品',
    nameEn: 'Cereals containing gluten',
    aliases: ['小麥', '大麥', '黑麥', '燕麥', '二粒小麥', 'Spelt', 'Khorasan', '麵粉', '麩質', '麵筋'],
    examples: ['麵包', '麥芽萃取物'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW', 'EU', 'US*'],
    description: '美國為「小麥」列管；「麩質」本身非美國主要過敏原。',
  },
  {
    id: 'ALG-COM-SOY',
    name: '大豆及其製品',
    nameEn: 'Soybeans',
    aliases: ['黃豆', '大豆卵磷脂（可能豁免）', '大豆', '豆腐', '豆漿', '醬油', '大豆油'],
    examples: ['豆漿', '豆腐', '醬油', '卵磷脂'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '台灣對高度精製大豆油、生育醇等有豁免。',
  },
  {
    id: 'ALG-COM-FISH',
    name: '魚類及其製品',
    nameEn: 'Fish',
    aliases: ['魚明膠', '魚油', '魚', '魚粉'],
    examples: ['魚鬆', '魚露'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.HIGH,
    jurisdictions: ['TW', 'EU', 'US'],
    description: '台灣規範：作為維生素載體或酒類澄清用途之魚明膠得例外。',
  },
  {
    id: 'ALG-TW-SULFITES',
    name: '亞硫酸鹽類',
    nameEn: 'Sulphur dioxide and sulphites (≥10 mg/kg or mg/L as SO2)',
    aliases: ['二氧化硫', '偏亞硫酸鈉', '亞硫酸氫鈉', '亞硫酸氫鉀', '亞硫酸鹽', '亞硫酸鈉'],
    examples: ['乾果（漂白）', '葡萄酒'],
    category: AllergenCategory.ALLERGEN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW', 'EU'],
    description: '台灣與歐盟皆有閾值標示規定（以 SO2 計 ≥10 mg/kg）。',
  },

  // === EU-SPECIFIC ALLERGENS ===
  {
    id: 'ALG-EU-CELERY',
    name: '芹菜及其製品',
    nameEn: 'Celery',
    aliases: ['芹菜'],
    examples: ['芹菜鹽', '濃縮湯底'],
    category: AllergenCategory.ALLERGEN_EU,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['EU'],
    description: '歐盟 14 大過敏原之一。',
  },
  {
    id: 'ALG-EU-MUSTARD',
    name: '芥末及其製品',
    nameEn: 'Mustard',
    aliases: ['芥子', '芥末粉', '芥末'],
    examples: ['法式芥末醬'],
    category: AllergenCategory.ALLERGEN_EU,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['EU'],
    description: '歐盟特有過敏原標示要求。',
  },
  {
    id: 'ALG-EU-LUPIN',
    name: '羽扇豆及其製品',
    nameEn: 'Lupin',
    aliases: ['Lupine', 'Lupini', '羽扇豆'],
    examples: ['羽扇豆粉烘焙品'],
    category: AllergenCategory.ALLERGEN_EU,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['EU'],
    description: '歐盟規範的豆科植物過敏原。',
  },
  {
    id: 'ALG-EU-MOLLUSCS',
    name: '軟體動物及其製品',
    nameEn: 'Molluscs',
    aliases: ['蚌', '蛤', '牡蠣', '扇貝', '魷魚', '章魚', '貝類'],
    examples: ['生蠔', '小卷'],
    category: AllergenCategory.ALLERGEN_EU,
    severity: AllergenSeverity.HIGH,
    jurisdictions: ['EU'],
    description: '與甲殼類不同，EU 另列軟體動物。',
  },

  // === NON-VEGETARIAN INGREDIENTS ===
  {
    id: 'DIET-NV-GELATIN',
    name: '明膠（吉利丁）',
    nameEn: 'Gelatin',
    aliases: ['Gelatine', '明膠', '吉利丁'],
    examples: ['軟糖', '棉花糖', '動物性膠囊'],
    category: AllergenCategory.NON_VEGETARIAN,
    severity: AllergenSeverity.LOW,
    jurisdictions: ['TW (來源管理)'],
    description: '源自動物皮、骨或魚鱗之膠原；嚴格素食不食用。',
  },
  {
    id: 'DIET-NV-CARMINE',
    name: '胭脂紅／胭脂蟲紅（E120）',
    nameEn: 'Carmine / Cochineal (E120)',
    aliases: ['Carminic acid', 'Cochineal extract', 'CI 75470', '胭脂蟲色素', '胭脂紅'],
    examples: ['粉紅飲料', '草莓優格', '糖果'],
    category: AllergenCategory.NON_VEGETARIAN,
    severity: AllergenSeverity.LOW,
    jurisdictions: ['TW (天然色素)'],
    description: '來源為胭脂蟲；對昆蟲來源介意或嚴格素食需避免。',
  },
  {
    id: 'DIET-NV-ISINGLASS',
    name: '魚膠（啤酒／葡萄酒澄清用）',
    nameEn: 'Isinglass',
    aliases: ['魚鰾膠', '魚膠'],
    examples: ['部分桶裝啤酒', '部分葡萄酒（澄清助劑）'],
    category: AllergenCategory.NON_VEGETARIAN,
    severity: AllergenSeverity.LOW,
    jurisdictions: [],
    description: '源自魚類魚鰾的膠原；素食者常排除。',
  },
  {
    id: 'DIET-NV-RENNET',
    name: '動物性凝乳酵素',
    nameEn: 'Animal rennet',
    aliases: ['Chymosin（動物源）', '凝乳酵素'],
    examples: ['傳統帕瑪森起司', '藍紋起司等'],
    category: AllergenCategory.NON_VEGETARIAN,
    severity: AllergenSeverity.LOW,
    jurisdictions: [],
    description: '取自反芻動物胃部；多數現代起司改用微生物或發酵型替代。',
  },

  // === CHEMICAL CONCERNS ===
  {
    id: 'CHEM-NITRITES',
    name: '亞硝酸鹽／硝酸鹽（保色劑、防腐）',
    nameEn: 'Nitrites/Nitrates (curing agents)',
    aliases: ['亞硝酸鈉 E250', '硝酸鈉 E251', '亞硝酸鹽', '硝酸鹽'],
    examples: ['培根', '火腿', '香腸'],
    category: AllergenCategory.CHEMICAL_CONCERN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW（有殘留量上限）', 'EU', 'US'],
    description: '合法用途可抑制肉毒桿菌；但在特定條件下可形成具致癌性的亞硝胺，建議減少攝取加工肉與高溫烹調。',
  },
  {
    id: 'CHEM-SYNTH-COLORS',
    name: '人工合成色素（台灣准用 8 種）',
    nameEn: 'Synthetic food colors (TW permitted list)',
    aliases: [
      '食用藍色一號',
      '食用藍色二號',
      '食用綠色三號',
      '食用黃色四號',
      '食用黃色五號',
      '食用紅色六號',
      '食用紅色七號',
      '食用紅色四十號',
      '人工色素',
      '合成色素'
    ],
    examples: ['多色糖果', '汽水', '果凍'],
    category: AllergenCategory.CHEMICAL_CONCERN,
    severity: AllergenSeverity.LOW,
    jurisdictions: ['TW（正面表列管制）', 'US（同類色素）', 'EU（部份附加警語）'],
    description: '少數族群對 Yellow No.5（Tartrazine）等可能有蕁麻疹等過敏型反應；總體屬罕見。',
  },
  {
    id: 'CHEM-ANTIOX',
    name: '抗氧化劑 BHA／BHT／TBHQ',
    nameEn: 'Antioxidants (BHA/BHT/TBHQ)',
    aliases: [
      'Butylated hydroxyanisole',
      'Butylated hydroxytoluene',
      'Tertiary butylhydroquinone',
      'BHA',
      'BHT',
      'TBHQ'
    ],
    examples: ['炸物油脂', '餅乾', '奶油製品'],
    category: AllergenCategory.CHEMICAL_CONCERN,
    severity: AllergenSeverity.MEDIUM,
    jurisdictions: ['TW（有使用範圍與限量）', 'US', 'EU（TBHQ規管差異）'],
    description: '合法限量內使用；屬爭議添加物，避免過量攝取高加工食品可降低暴露。',
  },
];

/**
 * Get all allergens from the database
 */
export function getAllergenDatabase(): Allergen[] {
  return [...ALLERGEN_DATA];
}

/**
 * Find allergens by category
 */
export function getAllergensByCategory(category: AllergenCategory): Allergen[] {
  return ALLERGEN_DATA.filter(allergen => allergen.category === category);
}

/**
 * Search allergens by name or alias
 */
export function searchAllergens(query: string): Allergen[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  return ALLERGEN_DATA.filter(allergen => {
    const nameMatch = allergen.name.toLowerCase().includes(lowerQuery);
    const aliasMatch = allergen.aliases.some(alias => 
      alias.toLowerCase().includes(lowerQuery)
    );
    return nameMatch || aliasMatch;
  });
}
