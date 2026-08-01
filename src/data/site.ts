export interface SourceRef {
  id: string;
  label: string;
  href: string;
  verifiedAt: string;
  publisher: string;
  note?: string;
}

export interface DatedFact {
  label: string;
  value: string;
  detail: string;
  asOf: string;
  sourceId: string;
}

export interface Event {
  title: string;
  date: string;
  time?: string;
  audience?: string;
  note?: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface Department {
  slug: 'high-tech' | 'food' | 'zoology';
  name: string;
  englishName: string;
  tagline: string;
  summary: string;
  fit: string[];
  majors: string[];
  practicals: string[];
  qualifications: string[];
  careers: string[];
  commitment: string;
  sourceUrl: string;
  verifiedAt: string;
  image: string;
  imageAlt: string;
}

export const BASE_PATH = '/HP';

/** GitHub Pages のサブパスを、すべての内部リンクと画像に付与する。 */
export function url(path = '/'): string {
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) {
    return path;
  }

  const clean = `/${path}`.replace(/\/{2,}/g, '/');
  if (clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`)) return clean;
  return clean === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${clean}`;
}

export const official = {
  home: 'https://osaka-nougei.ed.jp/',
  openSchool: 'https://osaka-nougei.ed.jp/openschool/',
  trialEntry: 'https://osaka-nougei.ed.jp/openschool/taiken_entry/',
  briefingEntry: 'https://osaka-nougei.ed.jp/openschool/openschool_entry/',
  contact: 'https://osaka-nougei.ed.jp/introduction/contact/',
  map: 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%98%AA%E5%BA%9C%E7%AB%8B%E8%BE%B2%E8%8A%B8%E9%AB%98%E7%AD%89%E5%AD%A6%E6%A0%A1',
  admissionsR9: 'https://www.pref.osaka.lg.jp/o180040/kotogakko/gakuji-g3/r09_senbatsu.html',
} as const;

export const sourceRefs: SourceRef[] = [
  {
    id: 'official-home',
    label: '大阪府立農芸高等学校 公式サイト',
    href: official.home,
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-features',
    label: '農芸高校 6つの魅力',
    href: 'https://osaka-nougei.ed.jp/educational/feature2025/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-entrance',
    label: '入試情報・アドミッションポリシー',
    href: 'https://osaka-nougei.ed.jp/entrance/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-high-tech',
    label: 'ハイテク農芸科',
    href: 'https://osaka-nougei.ed.jp/educational/high-tech/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-food',
    label: '食品加工科',
    href: 'https://osaka-nougei.ed.jp/educational/food/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-zoology',
    label: '資源動物科',
    href: 'https://osaka-nougei.ed.jp/educational/zoology/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-career',
    label: '進路実績',
    href: 'https://osaka-nougei.ed.jp/academic/achievement/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-open-school',
    label: '体験入学・説明会・農芸祭',
    href: official.openSchool,
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
    note: '日程や申込状況は変更される場合があります。参加前に必ず公式ページを確認してください。',
  },
  {
    id: 'official-festival',
    label: '農芸祭',
    href: 'https://osaka-nougei.ed.jp/life/festival/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-hundred-hill',
    label: '「百年の丘」動物園活動',
    href: 'https://osaka-nougei.ed.jp/introduction/animal-assisted-education/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'official-uniform',
    label: '制服紹介',
    href: 'https://osaka-nougei.ed.jp/life/uniform/',
    verifiedAt: '2026-08-01',
    publisher: '大阪府立農芸高等学校',
  },
  {
    id: 'osaka-next',
    label: '高等学校等教育改革促進事業',
    href: 'https://www.pref.osaka.lg.jp/o180030/koto_kaikaku/kokokaikaku.html',
    verifiedAt: '2026-08-01',
    publisher: '大阪府',
  },
  {
    id: 'osaka-admissions-r9',
    label: '令和9年度公立高等学校入学者選抜',
    href: official.admissionsR9,
    verifiedAt: '2026-08-01',
    publisher: '大阪府教育委員会',
  },
  {
    id: 'maff-visit',
    label: '大阪府立農芸高等学校との意見交換',
    href: 'https://www.maff.go.jp/kinki/tiiki/osaka/2025photo/34_nougeihs/osakaprf.html',
    verifiedAt: '2026-08-01',
    publisher: '農林水産省 近畿農政局',
  },
];

export const datedFacts: DatedFact[] = [
  {
    label: '学びのフィールド',
    value: '約90,000㎡',
    detail: '学校公式の入試情報に記載された敷地面積です。',
    asOf: '2026年度入試情報',
    sourceId: 'official-entrance',
  },
  {
    label: '専門の選択肢',
    value: '3学科・13専攻',
    detail: '各学科公式ページに掲載された専攻数（ハイテク農芸科4、食品加工科5、資源動物科4）の合計です。',
    asOf: '2026-08-01確認',
    sourceId: 'official-features',
  },
  {
    label: '授業の構成',
    value: '普通科目60%＋専門科目40%',
    detail: '学校公式の進路実績ページが紹介する、全体に占める普通科目と専門的な農業科目のおおよその構成です。',
    asOf: '2026-08-01確認',
    sourceId: 'official-career',
  },
  {
    label: '卒業後の進学',
    value: '約7割',
    detail: '4年制大学・短期大学・専門学校・農業大学校を含む、学校公式ページ記載の直近の進路傾向です。',
    asOf: '2026-08-01確認',
    sourceId: 'official-career',
  },
  {
    label: '卒業後の就職',
    value: '約2割',
    detail: '学校公式ページ記載の直近の進路傾向です。残りの進路を含むため、進学と合計して100%になる内訳ではありません。',
    asOf: '2026-08-01確認',
    sourceId: 'official-career',
  },
  {
    label: '国公立大学への進学',
    value: '11名',
    detail: '農学系を中心とする国公立大学への進学者数として、学校公式ページに掲載された人数です。',
    asOf: '2025年度',
    sourceId: 'official-career',
  },
];

export const events: Event[] = [
  {
    title: '第1回 体験入学会',
    date: '2026-06-13',
    time: '13:30〜17:00（公式一覧）',
    audience: '中学生・保護者',
    note: '終了しました。実施内容は今後の参加検討の参考として掲載しています。',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
  {
    title: '第1回 学校説明会',
    date: '2026-08-21',
    time: '13:30〜16:30',
    audience: '中学生・保護者・中学校教員',
    note: '全体説明と、各学科の農場・実習施設の見学が案内されています。',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
  {
    title: '第2回 体験入学会',
    date: '2026-10-24',
    time: '13:30〜17:00（公式一覧）',
    audience: '中学生・保護者',
    note: '申込開始・空き状況・当日の時程は公式ページで確認してください。',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
  {
    title: '農芸祭',
    date: '2026-11-08',
    audience: '公式案内の対象者',
    note: '中学生は所属中学校に配布される案内から申し込む方式です。案内は9月中旬ごろ送付予定とされています。',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
  {
    title: '第2回 学校説明会',
    date: '2026-12-19',
    time: '9:30〜12:30',
    audience: '中学生・保護者・中学校教員',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
  {
    title: '第3回 学校説明会',
    date: '2027-01-16',
    time: '9:30〜12:30',
    audience: '中学生・保護者・中学校教員',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
  {
    title: '第4回 学校説明会',
    date: '2027-02-06',
    time: '9:30〜12:30',
    audience: '中学生・保護者・中学校教員',
    sourceUrl: official.openSchool,
    verifiedAt: '2026-08-01',
  },
];

export const departments: Department[] = [
  {
    slug: 'high-tech',
    name: 'ハイテク農芸科',
    englishName: 'High-tech Agriculture',
    tagline: '植物を育て、技術で農業の未来をひらく。',
    summary: '野菜・果物・草花などの栽培実習と研究実験を通じ、植物生産、流通、造園、バイオテクノロジーやコンピューター制御などを実践的に学びます。',
    fit: ['植物を育てることが好き', '季節や天候と向き合う実習に興味がある', '栽培とテクノロジーの両方を学びたい'],
    majors: ['果樹', '野菜', '作物', '草花・造園'],
    practicals: ['果樹・野菜・作物の栽培と販売', '農業機械を用いた作業', '草花の栽培、庭園の設計・管理', '企業や地域と連携した活動'],
    qualifications: ['日本農業技術検定', 'フラワー装飾技能士', '造園技能士', '小型車両系建設機械などの講習'],
    careers: ['農学・園芸・環境分野への進学', '農業生産・流通', '造園・緑化', '農業関連産業'],
    commitment: '作物は授業時間だけで育つものではありません。季節や生育状況に応じ、放課後や休日にも管理・実習が必要になることがあります。',
    sourceUrl: 'https://osaka-nougei.ed.jp/educational/high-tech/',
    verifiedAt: '2026-08-01',
    image: '/media/departments/high-tech.webp',
    imageAlt: '農場で実ったぶどうの房',
  },
  {
    slug: 'food',
    name: '食品加工科',
    englishName: 'Food Processing',
    tagline: 'つくるだけで終わらない、食を届けるところまで。',
    summary: '食品の製造、加工理論、栄養、衛生、流通、販売までを多角的に学び、食分野で新しい価値を生み出す力を育てます。',
    fit: ['食べものづくりや実験が好き', '衛生と安全を守る丁寧な作業ができる', '商品づくりや販売にも興味がある'],
    majors: ['園芸加工', '微生物利用', '食品化学', '製菓食品', '食品流通'],
    practicals: ['ジャム・ケチャップ・缶詰などの製造', '味噌・醤油・ヨーグルトなど発酵食品の製造', '食品成分の分析・調査', '菓子・パンの製造と販売'],
    qualifications: ['日本農業技術検定', '菓子検定', '料理検定', '危険物取扱者などへの挑戦'],
    careers: ['農学・食品・栄養分野への進学', '食品製造', '製菓・製パン', '食品流通・販売'],
    commitment: '食品を扱う実習では、衛生管理、正確な計量、清掃までが学びの一部です。製造や販売の予定に合わせ、授業外に活動する場合があります。',
    sourceUrl: 'https://osaka-nougei.ed.jp/educational/food/',
    verifiedAt: '2026-08-01',
    image: '/media/departments/food.webp',
    imageAlt: '学校で製造された瓶詰めや缶詰などの加工品',
  },
  {
    slug: 'zoology',
    name: '資源動物科',
    englishName: 'Zoology',
    tagline: '命を預かり、動物・食・環境のつながりを学ぶ。',
    summary: '家畜の飼育・繁殖、畜産物の加工、生命と環境を幅広く学びます。動物の資源としての有効利用と、自然界の秩序の両方に向き合います。',
    fit: ['動物が好きな気持ちを責任ある飼育につなげたい', '命と食の関係を学びたい', '毎日の観察と地道な管理を続けられる'],
    majors: ['酪農', '養豚', '総合環境', 'ふれあい動物'],
    practicals: ['乳牛の飼養管理・搾乳と乳加工', '豚の交配から出荷・加工・販売', 'アイガモ水稲同時作などの耕畜融合', '動物管理とふれあい動物園活動'],
    qualifications: ['日本農業技術検定', '愛玩動物飼養管理士', '小型フォークリフトなどの講習', '危険物取扱者などへの挑戦'],
    careers: ['畜産・獣医・動物分野への進学', '酪農・畜産', '動物関連産業', '食品・環境関連分野'],
    commitment: '動物の世話に休みはありません。専攻や当番により、放課後・土日・長期休暇にも飼養管理へ参加することがあります。解体や畜産物利用を含め、命と食に正面から向き合います。',
    sourceUrl: 'https://osaka-nougei.ed.jp/educational/zoology/',
    verifiedAt: '2026-08-01',
    image: '/media/departments/zoology.webp',
    imageAlt: '手のひらに乗せた雛',
  },
];

export const getSource = (id: string): SourceRef | undefined => sourceRefs.find((source) => source.id === id);
export const getFact = (label: string): DatedFact | undefined => datedFacts.find((fact) => fact.label === label);
