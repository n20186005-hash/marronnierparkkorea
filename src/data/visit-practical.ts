import type { NearbyLanguage } from './nearby';

const uphill = ['naksan-park', 'ihwa-mural-village', 'hyehwamun', 'jangsu-village', 'waryong-park', 'bukchon-hanok-village', 'samcheong-park', 'gilsangsa', 'korea-furniture-museum', 'ihwajang'];
const streets = ['daehangno', 'gwangjang-market', 'insa-dong', 'seoul-folk-flea-market', 'sewoon-sangga', 'ikseon-dong'];
const worship = ['jogyesa', 'myeongdong-cathedral'];
const outdoor = ['heunginjimun', 'cheonggyecheon', 'tapgol-park', 'namdaemun'];
const palace = ['changgyeonggung', 'changdeokgung', 'jongmyo', 'gyeongbokgung', 'seoul-jeongneung', 'deoksugung', 'unhyeongung'];

const groups = {
  uphill: {
    en: 'Allow extra time for grades and stairs. Walk this section in daylight and leave gates and narrow landings clear.',
    zh: '坡道和台阶会拉长步行时间，尽量白天走这段。遇到窄台阶和出入口，先让居民或其他行人通过。',
    ja: '坂や階段に備えて時間に余裕を持ち、明るいうちに歩きましょう。門や狭い踊り場は空けてください。',
    ko: '경사로와 계단이 있어 시간을 넉넉히 잡고 밝을 때 걸으세요. 출입구와 좁은 계단참은 비워 주세요.',
  },
  streets: {
    en: 'Choose one entrance and a meeting point on the main street before you split up. Individual establishments set their own schedules.',
    zh: '先在主街约定从哪个入口进、在哪里会合，再分开逛。想去的店铺或场馆按各自营业时间安排。',
    ja: '別行動の前に、大通りで入口と集合場所を決めましょう。営業時間は店舗や施設ごとに確認します。',
    ko: '따로 둘러보기 전에 큰길에서 입구와 만날 장소를 정하세요. 가게와 시설마다 운영 시간이 다릅니다.',
  },
  worship: {
    en: 'Start outside and make room for worshippers. Look for posted access and photography rules before entering a hall.',
    zh: '从院外开始参观，礼拜期间给信众留出通道。进殿堂前先看入内和拍照规定。',
    ja: '外から見学を始め、参拝や礼拝に来た人の通路を空けましょう。堂内に入る前に入場と撮影の案内を確認します。',
    ko: '바깥부터 둘러보고 예배나 참배를 하러 온 분들의 길을 비워 주세요. 내부에 들어가기 전 출입 및 촬영 안내를 확인하세요.',
  },
  outdoor: {
    en: 'Use designated crossings and public paths. If an entrance is closed, stay at street level and follow the signed detour.',
    zh: '走指定过街点和公共步道。遇到入口封闭，留在地面人行道，按现场标示绕行。',
    ja: '横断歩道と公道を利用しましょう。入口が閉まっている時は地上の歩道から案内に沿って迂回します。',
    ko: '지정 횡단보도와 공용 길을 이용하세요. 입구가 닫혀 있으면 지상 보도에서 안내된 우회로를 따르세요.',
  },
  palace: {
    en: 'Check last admission and any separate tour times before crossing town. Take the marked path through the courts and around protected areas.',
    zh: '出发前先看最晚入场时间和单独预约的参观场次。进院后沿标示动线走，绕开受保护区域。',
    ja: '出発前に最終入場と別枠の見学時間を確認しましょう。中庭や保護区では指定の見学路を歩きます。',
    ko: '출발 전에 입장 마감과 별도 관람 시간을 확인하세요. 마당과 보호 구역에서는 지정 관람로를 따르세요.',
  },
  theater: {
    en: 'Use the performance schedule and the hall on your ticket to plan arrival. Check the venue’s late-seating policy in advance.',
    zh: '根据演出时刻和票面厅名安排到达时间，出发前再看场馆的迟到入场规则。',
    ja: '開演時刻とチケットの会場名に合わせて到着時間を決め、遅刻時の入場案内も確認しましょう。',
    ko: '공연 시간과 티켓의 공연장 이름을 기준으로 도착 시간을 잡고 지연 입장 안내도 확인하세요.',
  },
  gallery: {
    en: 'Look up the exhibition or room you want to see before you arrive. Check signs at the entrance for photography and special programs.',
    zh: '到馆前先选想看的展览或展厅。入场时看清拍照规定和当天特别活动安排。',
    ja: '来館前に見たい展示や展示室を選び、入口で撮影と当日の催しの案内を確認します。',
    ko: '도착 전에 볼 전시나 전시실을 정하고 입구에서 촬영 규정과 당일 행사를 확인하세요.',
  },
};

const copy = {
  en: { intro: 'Explore', features: 'Highlights', rules: 'Before you go', stay: 'Where to stay', timing: 'What should I plan for before visiting?', openQ: 'When can I visit?', stayQ: 'Which station area is useful for an overnight stay?', schedule: 'Use the linked venue or program schedule for last entry and closures.', tickets: 'Check current admission and any reservations in the visitor information.', streetHours: 'Plan outdoor stops in daylight. Check opening hours for individual businesses.', streetCost: 'Budget separately for food, purchases and tickets to individual venues.', lodging: 'Use accommodation near this station if you want to start here. Choose a property near the station entrance and check evening transit if you plan to stay out late.', rating: 'Ratings and visitor reviews on Google Maps', adult: 'Standard adult admission' },
  zh: { intro: '探索景点', features: '景区特色', rules: '游览须知', stay: '住宿建议', timing: '到访前有什么需要留意？', openQ: '什么时候可以参观？', stayQ: '想住一晚，选哪个车站附近方便？', schedule: '从游览资料进入场馆或活动日程，查看当天最晚入场时间和休馆安排。', tickets: '在游览资料中查看当期票价和预约方式。', streetHours: '露天路段宜安排在白天，各商户按各自营业时间开放。', streetCost: '餐饮、购物和各场馆门票分别计费。', lodging: '想把这里作为当天第一站，可以住在这个车站附近。订房时留意离出入口的步行距离，晚上打算晚归的话也看一下末班车。', rating: '在 Google 地图查看评分与游客评价', adult: '成人标准门票' },
  ja: { intro: '散策の入口', features: '見どころ', rules: '見学時の注意', stay: '宿泊エリア', timing: '訪問前に何を確認すればよいですか？', openQ: 'いつ見学できますか？', stayQ: '一泊するならどの駅周辺が便利ですか？', schedule: '観光情報から施設や公演の日程を開き、最終入場と休館日を確認します。', tickets: '料金と予約方法は観光情報から確認できます。', streetHours: '屋外は明るいうちに歩き、店ごとの営業時間を確認しましょう。', streetCost: '飲食、買い物、施設の入場券は個別に予算を組みます。', lodging: 'ここを朝の出発点にするなら、この駅の近くが便利です。駅の入口まで歩ける宿を選び、夜遅く戻る日は終電も確認しましょう。', rating: 'Google マップで評価と口コミを見る', adult: '大人の通常料金' },
  ko: { intro: '둘러보기', features: '주요 볼거리', rules: '방문 시 유의사항', stay: '숙소 위치', timing: '방문 전에 무엇을 챙겨야 하나요?', openQ: '언제 관람할 수 있나요?', stayQ: '하룻밤 묵으려면 어느 역 근처가 편한가요?', schedule: '관람 안내의 시설 또는 공연 일정에서 입장 마감과 휴관일을 확인하세요.', tickets: '관람 안내에서 요금과 예약 방법을 확인하세요.', streetHours: '야외 구간은 밝을 때 걷고 점포별 운영 시간을 확인하세요.', streetCost: '식사, 쇼핑, 개별 시설 입장권은 각각 예산을 잡으세요.', lodging: '하루의 첫 방문지라면 이 역 주변에 숙소를 잡아 보세요. 역 입구까지 걸어갈 수 있는 곳을 고르고 늦게 돌아올 날에는 막차도 확인하세요.', rating: 'Google 지도에서 평점과 후기 보기', adult: '일반 성인 입장료' },
};

export function visitPractical(slug: string, lang: NearbyLanguage) {
  const group = slug === 'arko-arts-theater' ? 'theater'
    : hillsideOrVenue(slug);
  return { ...copy[lang], advice: groups[group][lang], openStreet: group === 'streets' };
}

function hillsideOrVenue(slug: string) {
  if (uphill.includes(slug)) return 'uphill';
  if (streets.includes(slug)) return 'streets';
  if (worship.includes(slug)) return 'worship';
  if (outdoor.includes(slug)) return 'outdoor';
  if (palace.includes(slug)) return 'palace';
  return 'gallery';
}
