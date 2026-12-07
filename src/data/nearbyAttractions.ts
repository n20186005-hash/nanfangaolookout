import { regionalAttractions } from './regionalAttractions';

export interface NearbyAttraction {
  slug: string;
  name: string;
  subtitle: string;
  intro: string;
  character: string;
  area: string;
  mapQuery: string;
  history: string;
  management: string;
  architecture: string;
  observations: readonly string[];
  route: readonly string[];
  tips: string;
  photo: string;
  photoAlt: string;
  photoCaption: string;
  source: string;
  source2?: string;
  group: string;
  placeId?: string;
  rating?: string;
  advice?: string;
  duration?: string;
  detail?: { hours: string; price: string; access: string; photo: string; stay: string; rating?: string };
  faq?: readonly (readonly [string, string])[];
}

/** 可逐一查核的南方澳景點資料；不把觀景台座標套用到其他地點。 */
export const existingAttractions = [
  {
    slug: 'neipi-beach', name: '內埤海灣（情人灣）', subtitle: '從高處俯瞰海灣，再沿弧形海岸聽浪',
    intro: '內埤海灣位於南方澳東側，山坡環抱著弧形的礫石與細沙混合海岸。從觀景台看完港灣後，下山來此觀察海岸地形與浪線，是兩種完全不同的南方澳視角。',
    character: '自然海灣、弧形海岸與礫石沙灘', area: '宜蘭縣蘇澳鎮學府路一帶', mapQuery: '內埤海灣 情人灣 宜蘭縣蘇澳鎮學府路',
    history: '南方澳居民稱這片海灣為內埤海灣，亦因幽靜的海岸氛圍而有「情人灣」之名。海灣與漁港的距離很近，卻因山坡分隔而形成不同的空間感。',
    management: '內埤海灣位於東北角及宜蘭海岸國家風景區南端，海灘與水域遊憩資訊由交通部觀光署東北角及宜蘭海岸國家風景區管理處公告及管理相關活動分區。海岸線與周邊公共設施涉及不同權責單位，旅人應以現場告示辨認可通行區域。這片半月形海灣與南方澳漁港相鄰，是認識蘇澳海岸地形與當地生活的重要去處。',
    architecture: '這裡的主角不是建築，而是山坡、海岸弧線與海邊步道構成的景觀。北側的舊內埤安檢所見證海岸防衛設施的轉型。',
    observations: ['比較高處俯瞰與海邊平視的海灣弧度', '留意海灘上礫石與細沙混合的紋理', '觀察背後山坡與外海浪線如何框出海灣'],
    route: ['先在南方澳觀景台辨認內埤海灣的位置', '沿合法道路下山，前往學府路周邊入口', '從可通行的海岸步道欣賞弧形海灣，原路返回'],
    tips: '此處受外海浪況影響，適合岸上賞景與拍照；不要因海面看似平靜就下水，注意突發大浪。',
    photo: '/images/neipi-1440.webp', photoAlt: '南方澳內埤海灣的弧形海岸實景', photoCaption: '內埤海灣實景：可觀察山岬與海灘交界。',
    source: 'https://travel.yilan.gov.tw/zh-tw/attraction/8/',
    source2: 'https://www.necoast-nsa.gov.tw/Attraction-Content.aspx?a=300&l=1',
  },
  {
    slug: 'tofu-cape', name: '豆腐岬風景區', subtitle: '看沙頸岬地形與礁岩海岸',
    intro: '豆腐岬是南方澳的小海灣，陸連島與連島沙洲構成的沙頸岬地形，是理解南方澳海岸形成的重要現場。沿可通行的步道走，可以從不同角度看礁岩、港灣與太平洋。',
    character: '沙頸岬、礁岩、海岸步道', area: '宜蘭縣蘇澳鎮南方澳豆腐岬遊憩區', mapQuery: '豆腐岬遊憩區 宜蘭縣蘇澳鎮',
    history: '「豆腐岬」的名字來自當地形狀特別的豆腐狀礁岩。這裡與內埤海灣和南方澳港口相鄰，反映了海浪、岩岸與沙洲共同塑造的海岸環境。',
    management: '豆腐岬位於南方澳漁港東側，海岸遊憩與水域管理涉及宜蘭縣政府、港區及風景區相關主管單位。依官方旅遊資訊，遊憩區並無常駐管理人員照料；現場應遵守水域分區與安全告示。作為南方澳代表性的沙頸岬景觀，它讓旅人近距離理解岩礁、沙洲與漁港如何共存。',
    architecture: '步道、濱海平台與周邊防波堤屬人造遊憩及港灣設施，與天然沙頸岬、豆腐狀礁岩形成對照；可從安全位置觀察兩者如何改變海岸視線。',
    observations: ['辨認陸連島與連島沙洲的連接位置', '從安全步道觀察礁岩外形，不攀越護欄', '朝內埤海灣方向看山岬與海岸的銜接'],
    route: ['由觀景台下山至南方澳港區', '前往豆腐岬遊憩區步道入口', '沿開放的海岸步道賞景，再依體力安排內埤海灣'],
    tips: '海岸礁岩濕滑，浪大、風強或設施封閉時勿靠近水際；遊憩服務與活動依現場公告。',
    photo: '/images/tofu-cape-official.webp', photoAlt: '豆腐岬風景區海岸、防波堤與港灣實景', photoCaption: '豆腐岬實景：觀察海岸礁岩與港灣設施的關係。',
    source: 'https://www.necoast-nsa.gov.tw/Attraction-Content.aspx?a=298&l=1',
    source2: 'https://travel.yilan.gov.tw/zh-tw/attraction/2/',
  },
  {
    slug: 'nantian-temple', name: '南方澳南天宮', subtitle: '走入漁港聚落的媽祖信仰中心',
    intro: '南天宮位於南方澳漁港旁，與漁業生活、在地居民的海上信仰緊密相連。若觀景台呈現的是港口的整體輪廓，南天宮則能讓旅人從街道與信仰文化認識漁村。',
    character: '媽祖信仰、漁港聚落、宗教建築', area: '宜蘭縣蘇澳鎮江夏路17號', mapQuery: '南方澳南天宮 宜蘭縣蘇澳鎮江夏路17號',
    history: '依宜蘭縣官方旅遊資料，南天宮始建於 1956 年，是南方澳漁民與居民的重要信仰中心，以金媽祖、玉媽祖聞名。廟內各樓層陳設與漁港出海祈安的民間信仰，保存了在地討海文化的生活記憶。',
    management: '南方澳南天宮由廟方管理與維護，宗教儀式、殿堂使用及參拜秩序依南天宮現場規範。這座緊鄰南方澳漁港的媽祖廟，承載世代漁民祈求出海平安的信仰，並以金媽祖、玉媽祖與華麗的宗教工藝成為蘇澳重要的人文地標。旅人可在尊重參拜者的前提下認識港口聚落的歷史。',
    architecture: '寺廟融合傳統宗廟裝飾與海港聚落風貌。可觀察正殿木雕、彩繪、匾額，以及不同樓層媽祖神像的材質與陳設；宗教空間的攝影以廟方規範為準。',
    observations: ['觀察廟宇立面與入口的裝飾細節', '留意媽祖信仰與出海平安的文化連結', '比較廟埕與漁港街道的日常生活節奏'],
    route: ['上午先上觀景台俯瞰港區', '下山前往南方澳市區與南天宮', '在不妨礙參拜的前提下觀察建築，再步行探索周邊港區'],
    tips: '參拜與拍攝時請尊重現場禮儀，特殊祭典可能有人流管制；請勿擅自推定所有殿堂均可攝影。',
    photo: '/images/nantian-temple-official.webp', photoAlt: '南方澳南天宮內殿媽祖神像、雕刻與供桌實景', photoCaption: '南方澳南天宮實景：廟內木雕、匾額與媽祖信仰空間。',
    source: 'https://travel.yilan.gov.tw/zh-tw/attraction/5/',
  },
  {
    slug: 'nanfangao-bridge', name: '南方澳大橋', subtitle: '連接漁港兩岸的新跨港地標',
    intro: '南方澳大橋橫跨港灣，串連漁港及造船廠方向的道路。從觀景台辨認跨港橋線後，再到港邊看橋體與漁船的尺度對比，可以更清楚理解南方澳的交通與產業地景。',
    character: '跨港橋梁、港灣工程、鯖魚意象', area: '宜蘭縣蘇澳鎮南方澳漁港跨港路一帶', mapQuery: '南方澳大橋 宜蘭縣蘇澳鎮',
    history: '南方澳是宜蘭重要的漁業港口，跨港通行對居民、港區作業與造船廠交通具有實際作用。今日可見的新跨港大橋，也讓旅人從橋體形態讀懂港灣交通與地方產業的連結。',
    management: '南方澳大橋屬公共交通與港灣基礎設施，其通行、工程維護及交通管制以主管機關公告為準。跨港橋不只是賞景地標，也是漁港與造船區之間的交通連結；旅客應在合法的人行區域與觀景空間欣賞，不於車道停留拍照。',
    architecture: '橋梁造形融入鯖魚意象，與港內船隻、堤岸及造船廠設備構成層次分明的工程景觀；由遠處看橋線與港口地形最容易理解其位置。',
    observations: ['從觀景台辨認橋梁跨越的港道', '在合法港邊觀景空間比較橋體與漁船尺度', '留意橋面、港口道路和造船廠的連接關係'],
    route: ['先從南方澳觀景台俯瞰全橋與港灣', '下山沿合法道路前往港區', '從公共觀景位置拍攝橋體，接著順遊南天宮'],
    tips: '橋梁是日常交通設施，勿在車道、橋肩或管制區停車拍照，遇交通管制依現場指示。',
    photo: '/images/bridge-official.webp', photoAlt: '從山坡遠望南方澳漁港與跨港大橋', photoCaption: '南方澳港灣與跨港橋遠景，可觀察橋線與聚落的關係。',
    source: 'https://travel.yilan.gov.tw/zh-tw/attraction/17/',
  },
  {
    slug: 'nanfangao-harbor', name: '南方澳漁港', subtitle: '認識三座漁港與討海生活的日常節奏',
    intro: '南方澳漁港是南方澳聚落的生活核心。從觀景台看見密集的船隻與港灣輪廓，下山後再走近合法開放的港邊，能看到漁船作業、街市與宗教信仰的相互連結。',
    character: '漁業港口、聚落文化、港邊散步', area: '宜蘭縣蘇澳鎮南方澳漁港周邊', mapQuery: '南方澳漁港 宜蘭縣蘇澳鎮',
    history: '南方澳依海而生，漁業與港口設施塑造了聚落、飲食及媽祖信仰。港邊的魚貨活動、修船工作和街道商業，是理解南方澳不同於一般海灘景點的切入點。',
    management: '南方澳漁港是一處持續運作的漁業港口，港區、漁業作業及道路空間由各權責單位分工管理。旅人可在對外開放的港邊街區認識討海文化，並尊重漁民作業與裝卸動線；管制碼頭與工作區不屬一般觀光步道。',
    architecture: '港灣堤岸、漁船、碼頭與周邊商店街構成具功能性的產業景觀；與高處觀景台的俯瞰視角相比，港邊更能看清船體與工作環境的細節。',
    observations: ['辨認港口的堤岸與漁船泊位', '從公共區域觀察船體用途及作業動線', '看南天宮與街市如何依港口形成聚落中心'],
    route: ['先在觀景台認識南方澳港灣全景', '下山至港邊公共街道散步', '順遊南天宮與漁港餐飲街，再往大橋方向觀景'],
    tips: '不得進入卸貨、維修與管制區域；魚市場活動與船隻出入時間會隨當日漁況改變。',
    photo: '/images/museum-official.webp', photoAlt: '南方澳港邊漁船與漁港聚落實景', photoCaption: '南方澳漁船與港區生活，觀察港灣產業的近距離視角。',
    source: 'https://travel.yilan.gov.tw/zh-tw/district-fun/11/',
    source2: 'https://travel.yilan.gov.tw/zh-tw/attraction/26/',
  },
  {
    slug: 'suao-cold-spring', name: '蘇澳冷泉公園', subtitle: '從海港景觀延伸到蘇澳的天然冷泉體驗',
    intro: '蘇澳冷泉是蘇澳鎮最具辨識度的休憩資源之一，和海邊觀景台形成山海與泉水的對比。若安排半日至一日行程，可先在觀景台賞景，再返回蘇澳鎮區享受冷泉設施。',
    character: '天然冷泉、休憩公園、泡腳與湯屋', area: '宜蘭縣蘇澳鎮冷泉路6-4號', mapQuery: '蘇澳冷泉公園 宜蘭縣蘇澳鎮冷泉路6-4號',
    history: '蘇澳冷泉在日治時期逐漸受到研究與開發，約攝氏 22 度、富含二氧化碳的泉水形成地方特色；彈珠汽水與羊羹等產業故事也與冷泉文化相連。今日的園區設有歷史廊道、泡腳區、大眾池與湯屋，可依營運安排選擇不同體驗。',
    management: '蘇澳冷泉公園為蘇澳鎮區的公共觀光休憩設施，園區使用、營業時段與收費措施由現場營運管理單位及地方主管機關公告。冷泉文化串起蘇澳的自然資源與休閒生活，與南方澳觀景台的海港景色可組成一日山海行程。',
    architecture: '園區入口、泡腳空間、公共池及個人湯屋以不同方式利用天然冷泉，周邊植栽與步道形成鎮區中的休憩場所。',
    observations: ['觀察冷泉公共空間與不同體驗設施的分布', '留意園區如何與蘇澳鎮街道銜接', '比較海港行程和冷泉行程的停留節奏'],
    route: ['上午在南方澳觀景台看港灣', '下山走訪南天宮或漁港街區', '返回蘇澳冷泉公園，依開放設施選擇體驗'],
    tips: '冷泉設施的開放季節、票價和使用方式可能不同；入池前遵守現場規定，特殊健康狀況依個人醫療建議評估。',
    photo: '/images/cold-spring-official.webp', photoAlt: '蘇澳冷泉公園入口的蘇澳冷泉紀念石實景', photoCaption: '蘇澳冷泉公園入口景觀與紀念石。',
    source: 'https://travel.yilan.gov.tw/zh-tw/attraction/1/',
  },
] as const;

const existingMapDetails: Record<string, { placeId?: string; rating?: string }> = {
  "suao-cold-spring": {
    "placeId": "ChIJl46E4DXoZzQRguSwNiYmEyM",
    "rating": "3.8"
  },
  "tofu-cape": {
    "placeId": "ChIJtUP3qTXoZzQRH9XGPtgr2j0",
    "rating": "4.3"
  },
  "nantian-temple": {
    "placeId": "ChIJe25Z_9DpZzQRufu6ObPF-14",
    "rating": "4.6"
  },
  "neipi-beach": {
    "placeId": "ChIJmdhowNnpZzQR-TP-weGF6bk",
    "rating": "4.4"
  },
  "nanfangao-bridge": {
    "placeId": "ChIJeQaFZwDpZzQRwONHD5RHRIo",
    "rating": "4.8"
  }
};

export const nearbyAttractions: NearbyAttraction[] = [
  ...existingAttractions.map((spot) => ({ ...spot, group: spot.slug === 'suao-cold-spring' ? '蘇澳鎮區與溪谷' : '南方澳港區', ...existingMapDetails[spot.slug] })),
  ...regionalAttractions,
];
