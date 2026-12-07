import data from './nearby.json';
import { languagesList } from '../i18n/ui';

export type NearbyLanguage = typeof languagesList[number];
export const nearby = data;
export const labels = {
  en: { nearby: 'Nearby attractions', home: 'Marronnier Park', facts: 'Practical information', reviews: 'Visitor reviews', maps: 'Find the entrance on Google Maps', photo: 'Photo source', station: 'Subway approach', name: 'Korean name for navigation', before: 'Before setting out', plan: 'Check the venue’s latest hours, admission and access details before traveling.', read: 'Read visitor reviews on Google Maps', onward: 'Continue exploring', faq: 'Frequently asked questions', byTrain: 'How do I get there by subway?', onMap: 'What should I search for in a map app?', tickets: 'Where can I check admission and opening hours?', operator: 'Managed by', official: 'Visitor information' },
  zh: { nearby: '周边景点', home: '马罗尼埃公园', facts: '基础信息', reviews: '游客评价', maps: '在 Google 地图上找入口', photo: '照片来源', station: '地铁到达', name: '导航用韩文名称', before: '出发前', plan: '出发前查看景点最新的开放时间、票价与入场安排。', read: '在 Google 地图查看游客评价', onward: '继续游览', faq: '常见问题', byTrain: '坐地铁怎么去？', onMap: '在地图上搜什么？', tickets: '在哪里查票价和开放时间？', operator: '管理主体', official: '游览资料' },
  ja: { nearby: '周辺スポット', home: 'マロニエ公園', facts: '基本情報', reviews: '来訪者の口コミ', maps: 'Google マップで入口を探す', photo: '写真の出典', station: '地下鉄でのアクセス', name: '地図検索用の韓国語名', before: '出発前に', plan: '出発前に最新の開館時間、料金、入場方法を確認しましょう。', read: 'Google マップで口コミを読む', onward: '周辺も巡る', faq: 'よくある質問', byTrain: '地下鉄でどう行きますか？', onMap: '地図で何と検索すればよいですか？', tickets: '開館時間や入場料はどこで確認できますか？', operator: '管理者', official: '観光情報' },
  ko: { nearby: '주변 명소', home: '마로니에공원', facts: '기본 정보', reviews: '방문자 후기', maps: 'Google 지도에서 입구 찾기', photo: '사진 출처', station: '지하철로 가는 길', name: '지도 검색용 이름', before: '출발 전 확인', plan: '출발 전에 최신 운영 시간, 요금, 입장 방법을 확인하세요.', read: 'Google 지도에서 방문자 후기 읽기', onward: '주변 더 둘러보기', faq: '자주 묻는 질문', byTrain: '지하철로 어떻게 가나요?', onMap: '지도에서 무엇을 검색하나요?', tickets: '운영 시간과 입장료는 어디서 확인하나요?', operator: '관리 기관', official: '관람 안내' },
};

export const visitCopy = {
  en: { address: 'Address for navigation', route: 'Suggested visit', start: 'Start from the subway station and follow the walking directions to the entrance.', stop: 'Check current access before you go inside. Leave time to continue to a nearby stop on foot.', highlight: 'What to look for', photoTip: 'Where should I spend time on arrival?', combine: 'What else can I visit nearby?' },
  zh: { address: '韩文地址', route: '建议游览顺序', start: '从地铁站出发，按步行导航找到景点入口。', stop: '进入场馆前查看当日入场安排，再留出步行前往下一站的时间。', highlight: '现场看点', photoTip: '到了以后优先看什么？', combine: '附近还能顺路去哪？' },
  ja: { address: '地図検索用の住所', route: 'おすすめの回り方', start: '地下鉄駅から徒歩ルートを使って入口へ向かいましょう。', stop: '入場前に当日の案内を確認し、徒歩で次の見どころへ向かう時間も取りましょう。', highlight: '現地での見どころ', photoTip: '到着したらどこを見ればよいですか？', combine: '近くで一緒に回れる場所はありますか？' },
  ko: { address: '주소', route: '추천 관람 순서', start: '지하철역에서 도보 길찾기를 이용해 입구로 가세요.', stop: '입장 전에 당일 안내를 확인하고 다음 장소까지 걸어갈 시간도 남겨 두세요.', highlight: '현장 볼거리', photoTip: '도착하면 무엇부터 보면 좋나요?', combine: '근처에서 어디를 함께 둘러볼 수 있나요?' },
};

const stations = {
  혜화역: ['Hyehwa (Line 4)', '惠化站（4号线）', '恵化駅（4号線）', '혜화역 (4호선)'],
  안국역: ['Anguk (Line 3)', '安国站（3号线）', '安国駅（3号線）', '안국역 (3호선)'],
  종로3가역: ['Jongno 3-ga (Lines 1, 3 and 5)', '钟路三街站（1、3、5号线）', '鍾路3街駅（1・3・5号線）', '종로3가역 (1·3·5호선)'],
  종로5가역: ['Jongno 5-ga (Line 1)', '钟路五街站（1号线）', '鍾路5街駅（1号線）', '종로5가역 (1호선)'],
  동대문역: ['Dongdaemun (Lines 1 and 4)', '东大门站（1、4号线）', '東大門駅（1・4号線）', '동대문역 (1·4호선)'],
  동대문역사문화공원역: ['Dongdaemun History & Culture Park (Lines 2, 4 and 5)', '东大门历史文化公园站（2、4、5号线）', '東大門歴史文化公園駅（2・4・5号線）', '동대문역사문화공원역 (2·4·5호선)'],
  한성대입구역: ['Hansung University (Line 4)', '汉城大学入口站（4号线）', '漢城大入口駅（4号線）', '한성대입구역 (4호선)'],
  종각역: ['Jonggak (Line 1)', '钟阁站（1号线）', '鐘閣駅（1号線）', '종각역 (1호선)'],
  광화문역: ['Gwanghwamun (Line 5)', '光化门站（5号线）', '光化門駅（5号線）', '광화문역 (5호선)'],
  경복궁역: ['Gyeongbokgung (Line 3)', '景福宫站（3号线）', '景福宮駅（3号線）', '경복궁역 (3호선)'],
  동묘앞역: ['Dongmyo (Lines 1 and 6)', '东庙前站（1、6号线）', '東廟前駅（1・6号線）', '동묘앞역 (1·6호선)'],
  신설동역: ['Sinseol-dong (Lines 1 and 2, Ui-Sinseol Line)', '新设洞站（1、2号线和牛耳新设线）', '新設洞駅（1・2号線、牛耳新設線）', '신설동역 (1·2호선, 우이신설선)'],
  정릉역: ['Jeongneung (Ui-Sinseol Line)', '贞陵站（牛耳新设线）', '貞陵駅（牛耳新設線）', '정릉역 (우이신설선)'],
  명동역: ['Myeong-dong (Line 4)', '明洞站（4号线）', '明洞駅（4号線）', '명동역 (4호선)'],
  회현역: ['Hoehyeon (Line 4)', '会贤站（4号线）', '会賢駅（4号線）', '회현역 (4호선)'],
  시청역: ['City Hall (Lines 1 and 2)', '市厅站（1、2号线）', '市庁駅（1・2号線）', '시청역 (1·2호선)'],
};

export function stationLabel(station: string, language: NearbyLanguage) {
  const translations = stations[station as keyof typeof stations];
  return translations?.[{ en: 0, zh: 1, ja: 2, ko: 3 }[language]] ?? station;
}
