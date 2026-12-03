const SUPPORTED_LANGS = ['ko', 'en', 'zh', 'ja'];
const HTML_LANG = { ko: 'ko', en: 'en', zh: 'zh-CN', ja: 'ja' };
const LANG_STORAGE_KEY = 'campusLang';
const L = (ko, en, zh, ja) => ({ ko, en, zh, ja });
let currentLang = 'ko';
const languageListeners = [];

const I18N = {
  ko: {
    "meta.title": "가대 ZIP | 캠퍼스 안내",
    "meta.description": "가톨릭대학교 캠퍼스 안내 지도. 지도에서 건물을 선택하고 층별 도면을 확인하세요.",
    "lang.label": "언어",
    "header.home": "가대 ZIP 홈",
    "header.logoAlt": "가대 ZIP 로고",
    "header.tagline": "우리 학교, 한눈에 ZIP!",
    "header.helpAria": "사이트 이용 안내 다시 보기",
    "header.helpTitle": "사이트 이용 안내",
    "hero.title1": "건물부터 편의시설까지,",
    "hero.title2": "우리 학교 한눈에 ZIP!",
    "hero.desc": "건물 번호와 편의시설 아이콘을 선택하면 층별 도면, 시설 위치 및 이용 정보를 확인할 수 있어요.",
    "hero.mascotAlt": "가대 ZIP 마스코트",
    "map.title": "캠퍼스 전체 지도",
    "map.alt": "가톨릭대학교 캠퍼스 건물 배치도. 각 번호를 누르면 자세한 정보를 볼 수 있어요.",
    "map.facilityGroup": "교내 편의시설",
    "map.shortcutLayer": "선택한 지름길 경로",
    "facility.cafe": "카페",
    "facility.restaurant": "식당",
    "facility.cupReturn": "다회용컵 반납함",
    "facility.convenience": "편의점",
    "facility.dialogTitle": "{title} 안내",
    "facility.cupMapTitle": "반납함 전체 위치 지도",
    "facility.cupMapAlt": "캠퍼스컵 전체 반납함 위치 지도",
    "facility.cupMapNotice": "2025.10.01 기준",
    "facility.empty": "시설 사진과 위치 정보를 준비하고 있어요.",
    "facility.photoAlt": "{name} 사진",
    "facility.photoError": "사진을 불러올 수 없어요.",
    "facility.hours": "운영시간",
    "facility.phone": "전화번호",
    "shortcut.panel": "캠퍼스 지름길",
    "shortcut.cardTitle": "캠퍼스 지름길 안내",
    "shortcut.type.fast": "빠른 길",
    "shortcut.type.easy": "편한 길",
    "shortcut.desc.fast": "빠르게 이동하는 경로",
    "shortcut.desc.easy": "엘리베이터 이용 경로",
    "shortcut.dialogTitle": "{type} 안내",
    "shortcut.dialogStart": "출발지: 학교 정문 → 목적지를 선택해 주세요!",
    "shortcut.destSub": "{id}번 · {name}",
    "shortcut.current": "정문 → {name} ( {type} )",
    "shortcut.walking": "고양이가 경로를 안내하고 있어요.",
    "shortcut.arrived": "{name} 도착!",
    "shortcut.elevator": "엘리베이터 이용",
    "shortcut.walkMin": "약 {min}분",
    "shortcut.walkMinSec": "약 {min}분 {sec}초",
    "shortcut.replay": "다시 보기",
    "shortcut.clear": "경로 지우기",
    "shortcut.hideGuide": "안내 접기",
    "shortcut.showGuide": "안내 펼치기",
    "guide.section": "단계별 길 안내",
    "guide.count": "STEP {current} / {total}",
    "guide.dotAria": "{n}단계: {title}",
    "guide.diagramAlt": "{title} 경로 그림",
    "guide.tipTitle": "가대ZIP 냥이의 한마디!",
    "directory.title": "건물 찾기",
    "directory.searchPlaceholder": "건물명 또는 건물 약자 검색",
    "directory.searchAria": "건물 검색",
    "directory.tip": "💡 건물명을 검색하거나 목록에서 선택해도 돼요.",
    "directory.empty": "검색 결과가 없어요. 다른 이름으로 찾아보세요.",
    "directory.floorCount": "{count}개 층 도면",
    "directory.noPlan": "도면 준비 중",
    "building.label": "{id}번 {name}{alias}",
    "building.aliasSuffix": " ({alias})",
    "building.openGuide": "{label} 안내 열기",
    "dialog.close": "닫기",
    "dialog.mapNumber": "캠퍼스 지도 {no}번",
    "dialog.directoryOnly": "도면 제공 · 지도 위치 미확인",
    "dialog.floorHeading": "층별 도면",
    "dialog.floorTabs": "층 선택",
    "floor.empty": "등록된 층 정보가 없어요.",
    "floor.guide": "층별 안내",
    "floor.roof": "옥탑층",
    "viewer.guideCaption": "건물 층별 시설 안내표",
    "viewer.floorCaption": "{floor} · 층별 도면",
    "viewer.aria": "{name} {floor} 층별 도면",
    "viewer.zoomOut": "도면 축소",
    "viewer.zoomOutTitle": "축소",
    "viewer.zoomReset": "도면 원래 배율",
    "viewer.zoomResetTitle": "배율 초기화",
    "viewer.zoomIn": "도면 확대",
    "viewer.zoomInTitle": "확대",
    "viewer.openImage": "도면 새 탭에서 보기",
    "viewer.openImageTitle": "원본 보기",
    "viewer.notice": "도면을 확대하거나 새 탭에서 확인할 수 있어요. 실제 시설 이용 정보는 학교 안내를 확인해 주세요.",
    "placeholder.generic": "층별 도면 준비 중",
    "placeholder.floor": "{floor} 도면 준비 중",
    "placeholder.desc": "해당 층의 도면이 등록되면\n이곳에서 바로 확인할 수 있어요.",
    "upload.label": "도면 이미지 임시 미리보기",
    "upload.note": "선택한 파일은 현재 브라우저에서만 보이고 저장되지 않아요.",
    "upload.alt": "{name} {floor} 임시 미리보기: {file}",
    "status.none": "도면 미등록",
    "status.registered": "도면 등록됨",
    "status.preview": "임시 미리보기",
    "status.faculty": "교수연구실 안내",
    "faculty.aria": "교수연구실 안내",
    "faculty.title": "{floor} · 교수연구실",
    "faculty.desc": "미카엘관 교수연구동 층별 안내",
    "tour.kicker": "가대 ZIP · 이용 안내",
    "tour.close": "안내 닫기",
    "tour.skip": "건너뛰기",
    "tour.prev": "이전",
    "tour.next": "다음",
    "tour.done": "완료",
    "tour.welcome.title": "가대 ZIP에 오신 것을 환영해요!",
    "tour.welcome.text": "건물별 층별 도면부터 교내 편의시설까지, 가대 ZIP에서 한눈에 확인해 보세요.",
    "tour.map.title": "캠퍼스 전체 지도",
    "tour.map.text": "지도에 표시된 건물 번호를 누르면 고양이가 이동하고, 이용 가능한 건물의 층별 도면이 열려요.",
    "tour.floor.title": "층별 도면 확인",
    "tour.floor.text": "팝업 상단에서 원하는 층을 선택하면 강의실과 시설 위치를 확인할 수 있어요. 도면 확대도 가능해요.",
    "tour.facility.title": "교내 편의시설",
    "tour.facility.text": "지도 아래 아이콘을 누르면 카페, 식당, 다회용컵 반납함, 편의점의 사진과 위치, 등록된 운영시간을 확인할 수 있어요.",
    "tour.shortcut.title": "캠퍼스 지름길",
    "tour.shortcut.text": "빠른 길 또는 편한 길 고양이를 고른 뒤 목적지를 선택하면 지도 위에서 고양이가 경로를 안내해요.",
    "tour.search.title": "건물 검색",
    "tour.search.text": "건물 이름이나 약어를 입력하면 원하는 건물을 빠르게 찾을 수 있어요.",
    "tour.list.title": "건물 목록",
    "tour.list.text": "건물 목록에서도 원하는 건물을 선택할 수 있어요. 안내가 다시 필요하면 상단의 ? 버튼을 눌러 주세요!",
    "asset.campusMap": "./assets/campus-map.jpg",
    "asset.cupMap": "./assets/facilities/campus-cup-map.webp"
  },
  en: {
    "meta.title": "가대 ZIP | Campus Guide",
    "meta.description": "Campus guide map of The Catholic University of Korea. Select a building on the map to view its floor plans.",
    "lang.label": "Language",
    "header.home": "가대 ZIP home",
    "header.logoAlt": "가대 ZIP logo",
    "header.tagline": "Our campus at a glance — ZIP!",
    "header.helpAria": "Show the site guide again",
    "header.helpTitle": "Site guide",
    "hero.title1": "From buildings to facilities,",
    "hero.title2": "our campus at a glance — ZIP!",
    "hero.desc": "Select a building number or a facility icon to see floor plans, facility locations and opening information.",
    "hero.mascotAlt": "가대 ZIP mascot",
    "map.title": "Full Campus Map",
    "map.alt": "Building layout of The Catholic University of Korea campus. Select a number for details.",
    "map.facilityGroup": "Campus facilities",
    "map.shortcutLayer": "Selected shortcut route",
    "facility.cafe": "Cafés",
    "facility.restaurant": "Restaurants",
    "facility.cupReturn": "Reusable Cup Return",
    "facility.convenience": "Convenience Stores",
    "facility.dialogTitle": "{title}",
    "facility.cupMapTitle": "Map of all return bins",
    "facility.cupMapAlt": "Map of all Campus Cup return bin locations",
    "facility.cupMapNotice": "As of 2025.10.01",
    "facility.empty": "Photos and location details are being prepared.",
    "facility.photoAlt": "Photo of {name}",
    "facility.photoError": "The photo could not be loaded.",
    "facility.hours": "Hours",
    "facility.phone": "Phone",
    "shortcut.panel": "Campus shortcuts",
    "shortcut.cardTitle": "Campus Shortcuts",
    "shortcut.type.fast": "Fast route",
    "shortcut.type.easy": "Easy route",
    "shortcut.desc.fast": "The quickest way",
    "shortcut.desc.easy": "Route using elevators",
    "shortcut.dialogTitle": "{type}",
    "shortcut.dialogStart": "Start: Main Gate → Choose your destination!",
    "shortcut.destSub": "No. {id} · {name}",
    "shortcut.current": "Main Gate → {name} ({type})",
    "shortcut.walking": "The cat is guiding you along the route.",
    "shortcut.arrived": "Arrived at {name}!",
    "shortcut.elevator": "Take the elevator",
    "shortcut.walkMin": "About {min} min",
    "shortcut.walkMinSec": "About {min} min {sec} s",
    "shortcut.replay": "Replay",
    "shortcut.clear": "Clear route",
    "shortcut.hideGuide": "Hide guide",
    "shortcut.showGuide": "Show guide",
    "guide.section": "Step-by-step directions",
    "guide.count": "STEP {current} / {total}",
    "guide.dotAria": "Step {n}: {title}",
    "guide.diagramAlt": "Route illustration: {title}",
    "guide.tipTitle": "A word from the 가대ZIP cat!",
    "directory.title": "Find a Building",
    "directory.searchPlaceholder": "Search by building name or code",
    "directory.searchAria": "Search buildings",
    "directory.tip": "💡 Search by name in any language, or pick from the list.",
    "directory.empty": "No results. Try another name.",
    "directory.floorCount": "{count} floor plans",
    "directory.noPlan": "Plans coming soon",
    "building.label": "No. {id} {name}{alias}",
    "building.aliasSuffix": " ({alias})",
    "building.openGuide": "Open guide for {label}",
    "dialog.close": "Close",
    "dialog.mapNumber": "Campus map No. {no}",
    "dialog.directoryOnly": "Floor plans available · Map location unconfirmed",
    "dialog.floorHeading": "Floor Plans",
    "dialog.floorTabs": "Select floor",
    "floor.empty": "No floor information is registered.",
    "floor.guide": "Floor Directory",
    "floor.roof": "Rooftop",
    "viewer.guideCaption": "Building floor directory",
    "viewer.floorCaption": "{floor} · Floor plan",
    "viewer.aria": "Floor plan: {name} {floor}",
    "viewer.zoomOut": "Zoom out of the floor plan",
    "viewer.zoomOutTitle": "Zoom out",
    "viewer.zoomReset": "Reset floor plan zoom",
    "viewer.zoomResetTitle": "Reset zoom",
    "viewer.zoomIn": "Zoom in on the floor plan",
    "viewer.zoomInTitle": "Zoom in",
    "viewer.openImage": "Open the floor plan in a new tab",
    "viewer.openImageTitle": "View original",
    "viewer.notice": "You can zoom in on floor plans or open them in a new tab. Please check official university notices for actual facility information.",
    "placeholder.generic": "Floor plans coming soon",
    "placeholder.floor": "Floor plan for {floor} coming soon",
    "placeholder.desc": "Once the floor plan is registered,\nyou can view it right here.",
    "upload.label": "Preview a floor plan image",
    "upload.note": "The selected file is shown only in this browser and is not saved.",
    "upload.alt": "Temporary preview of {name} {floor}: {file}",
    "status.none": "No floor plan",
    "status.registered": "Floor plan available",
    "status.preview": "Temporary preview",
    "status.faculty": "Faculty offices",
    "faculty.aria": "Faculty office directory",
    "faculty.title": "{floor} · Faculty Offices",
    "faculty.desc": "Michael Hall Faculty Research Building — floor directory",
    "tour.kicker": "가대 ZIP · How to use",
    "tour.close": "Close guide",
    "tour.skip": "Skip",
    "tour.prev": "Back",
    "tour.next": "Next",
    "tour.done": "Done",
    "tour.welcome.title": "Welcome to 가대 ZIP!",
    "tour.welcome.text": "From floor plans of every building to campus facilities — see it all at a glance on 가대 ZIP.",
    "tour.map.title": "Full campus map",
    "tour.map.text": "Tap a building number on the map and the cat walks there, then the floor plans open for buildings that have them.",
    "tour.floor.title": "Check floor plans",
    "tour.floor.text": "Pick a floor at the top of the pop-up to find classrooms and facilities. You can zoom in on the plan, too.",
    "tour.facility.title": "Campus facilities",
    "tour.facility.text": "Tap the icons on the map to see photos, locations and listed hours of cafés, restaurants, reusable cup return bins and convenience stores.",
    "tour.shortcut.title": "Campus shortcuts",
    "tour.shortcut.text": "Choose the Fast route or Easy route cat, then pick a destination — the cat will guide you on the map.",
    "tour.search.title": "Building search",
    "tour.search.text": "Type a building name or code (in any language) to find it quickly.",
    "tour.list.title": "Building list",
    "tour.list.text": "You can also pick a building from the list. Need this guide again? Tap the ? button at the top!",
    "asset.campusMap": "./assets/campus-map-en.jpg?v=2",
    "asset.cupMap": "./assets/facilities/campus-cup-map-en.webp"
  },
  zh: {
    "meta.title": "가대 ZIP | 校园指南",
    "meta.description": "韩国天主教大学校园导览地图。在地图上选择建筑即可查看楼层平面图。",
    "lang.label": "语言",
    "header.home": "가대 ZIP 首页",
    "header.logoAlt": "가대 ZIP 标志",
    "header.tagline": "我们的校园，一目了然 ZIP！",
    "header.helpAria": "再次查看网站使用指南",
    "header.helpTitle": "网站使用指南",
    "hero.title1": "从教学楼到便利设施，",
    "hero.title2": "校园一览无余 ZIP！",
    "hero.desc": "选择建筑编号或设施图标，即可查看楼层平面图、设施位置及使用信息。",
    "hero.mascotAlt": "가대 ZIP 吉祥物",
    "map.title": "校园全景地图",
    "map.alt": "韩国天主教大学校园建筑布局图。点击各编号可查看详细信息。",
    "map.facilityGroup": "校内便利设施",
    "map.shortcutLayer": "所选捷径路线",
    "facility.cafe": "咖啡厅",
    "facility.restaurant": "餐厅",
    "facility.cupReturn": "循环杯回收箱",
    "facility.convenience": "便利店",
    "facility.dialogTitle": "{title}",
    "facility.cupMapTitle": "全部回收箱位置图",
    "facility.cupMapAlt": "校园循环杯回收箱位置总图",
    "facility.cupMapNotice": "截至 2025.10.01",
    "facility.empty": "设施照片和位置信息正在准备中。",
    "facility.photoAlt": "{name}照片",
    "facility.photoError": "无法加载照片。",
    "facility.hours": "营业时间",
    "facility.phone": "电话",
    "shortcut.panel": "校园捷径",
    "shortcut.cardTitle": "校园捷径指南",
    "shortcut.type.fast": "快捷路线",
    "shortcut.type.easy": "轻松路线",
    "shortcut.desc.fast": "最快到达的路线",
    "shortcut.desc.easy": "使用电梯的路线",
    "shortcut.dialogTitle": "{type}指南",
    "shortcut.dialogStart": "出发地：学校正门 → 请选择目的地！",
    "shortcut.destSub": "{id}号 · {name}",
    "shortcut.current": "正门 → {name}（{type}）",
    "shortcut.walking": "小猫正在为你带路。",
    "shortcut.arrived": "已到达{name}！",
    "shortcut.elevator": "乘坐电梯",
    "shortcut.walkMin": "约{min}分钟",
    "shortcut.walkMinSec": "约{min}分{sec}秒",
    "shortcut.replay": "重新播放",
    "shortcut.clear": "清除路线",
    "shortcut.hideGuide": "收起指南",
    "shortcut.showGuide": "展开指南",
    "guide.section": "分步路线指南",
    "guide.count": "步骤 {current} / {total}",
    "guide.dotAria": "第{n}步：{title}",
    "guide.diagramAlt": "{title}路线示意图",
    "guide.tipTitle": "가대ZIP 猫咪的一句话！",
    "directory.title": "查找建筑",
    "directory.searchPlaceholder": "按建筑名称或简称搜索",
    "directory.searchAria": "搜索建筑",
    "directory.tip": "💡 可以用任意语言搜索建筑名称，也可以从列表中选择。",
    "directory.empty": "没有搜索结果，请换个名称试试。",
    "directory.floorCount": "{count}层平面图",
    "directory.noPlan": "平面图准备中",
    "building.label": "{id}号 {name}{alias}",
    "building.aliasSuffix": "（{alias}）",
    "building.openGuide": "打开{label}指南",
    "dialog.close": "关闭",
    "dialog.mapNumber": "校园地图 {no}号",
    "dialog.directoryOnly": "提供平面图 · 地图位置未确认",
    "dialog.floorHeading": "楼层平面图",
    "dialog.floorTabs": "选择楼层",
    "floor.empty": "暂无已登记的楼层信息。",
    "floor.guide": "楼层指南",
    "floor.roof": "屋顶层",
    "viewer.guideCaption": "建筑楼层设施指南",
    "viewer.floorCaption": "{floor} · 楼层平面图",
    "viewer.aria": "{name} {floor} 楼层平面图",
    "viewer.zoomOut": "缩小平面图",
    "viewer.zoomOutTitle": "缩小",
    "viewer.zoomReset": "恢复平面图原始比例",
    "viewer.zoomResetTitle": "重置比例",
    "viewer.zoomIn": "放大平面图",
    "viewer.zoomInTitle": "放大",
    "viewer.openImage": "在新标签页中查看平面图",
    "viewer.openImageTitle": "查看原图",
    "viewer.notice": "平面图可以放大或在新标签页中查看。实际设施使用信息请以学校公告为准。",
    "placeholder.generic": "楼层平面图准备中",
    "placeholder.floor": "{floor}平面图准备中",
    "placeholder.desc": "该楼层的平面图登记后，\n即可在此处直接查看。",
    "upload.label": "临时预览平面图图片",
    "upload.note": "所选文件仅在当前浏览器中显示，不会被保存。",
    "upload.alt": "{name} {floor} 临时预览：{file}",
    "status.none": "未登记平面图",
    "status.registered": "已登记平面图",
    "status.preview": "临时预览",
    "status.faculty": "教授研究室指南",
    "faculty.aria": "教授研究室指南",
    "faculty.title": "{floor} · 教授研究室",
    "faculty.desc": "米迦勒馆教授研究楼楼层指南",
    "tour.kicker": "가대 ZIP · 使用指南",
    "tour.close": "关闭指南",
    "tour.skip": "跳过",
    "tour.prev": "上一步",
    "tour.next": "下一步",
    "tour.done": "完成",
    "tour.welcome.title": "欢迎来到 가대 ZIP！",
    "tour.welcome.text": "从各建筑的楼层平面图到校内便利设施，在 가대 ZIP 一目了然。",
    "tour.map.title": "校园全景地图",
    "tour.map.text": "点击地图上的建筑编号，小猫会走过去，并打开可查看建筑的楼层平面图。",
    "tour.floor.title": "查看楼层平面图",
    "tour.floor.text": "在弹窗上方选择楼层，即可查看教室和设施位置，还可以放大平面图。",
    "tour.facility.title": "校内便利设施",
    "tour.facility.text": "点击地图下方的图标，可查看咖啡厅、餐厅、循环杯回收箱和便利店的照片、位置及已登记的营业时间。",
    "tour.shortcut.title": "校园捷径",
    "tour.shortcut.text": "选择“快捷路线”或“轻松路线”小猫后再选择目的地，小猫会在地图上为你带路。",
    "tour.search.title": "建筑搜索",
    "tour.search.text": "输入建筑名称或简称（任意语言均可），即可快速找到想去的建筑。",
    "tour.list.title": "建筑列表",
    "tour.list.text": "也可以在建筑列表中选择想去的建筑。如需再次查看指南，请点击上方的 ? 按钮！",
    "asset.campusMap": "./assets/campus-map-zh.jpg?v=2",
    "asset.cupMap": "./assets/facilities/campus-cup-map-zh.webp"
  },
  ja: {
    "meta.title": "가대 ZIP | キャンパス案内",
    "meta.description": "カトリック大学校のキャンパス案内マップ。地図で建物を選んでフロアマップを確認できます。",
    "lang.label": "言語",
    "header.home": "가대 ZIP ホーム",
    "header.logoAlt": "가대 ZIP ロゴ",
    "header.tagline": "わたしたちのキャンパスを一目で ZIP！",
    "header.helpAria": "サイトの使い方をもう一度見る",
    "header.helpTitle": "サイトの使い方",
    "hero.title1": "建物から便利施設まで、",
    "hero.title2": "キャンパスを一目で ZIP！",
    "hero.desc": "建物番号や施設アイコンを選ぶと、フロアマップ、施設の場所や利用情報を確認できます。",
    "hero.mascotAlt": "가대 ZIP マスコット",
    "map.title": "キャンパス全体マップ",
    "map.alt": "カトリック大学校キャンパスの建物配置図。番号を押すと詳細を確認できます。",
    "map.facilityGroup": "学内の便利施設",
    "map.shortcutLayer": "選択した近道ルート",
    "facility.cafe": "カフェ",
    "facility.restaurant": "食堂",
    "facility.cupReturn": "リユースカップ返却ボックス",
    "facility.convenience": "コンビニ",
    "facility.dialogTitle": "{title}のご案内",
    "facility.cupMapTitle": "返却ボックス全体マップ",
    "facility.cupMapAlt": "キャンパスカップ返却ボックスの全体位置マップ",
    "facility.cupMapNotice": "2025.10.01 時点",
    "facility.empty": "施設の写真と場所の情報を準備中です。",
    "facility.photoAlt": "{name}の写真",
    "facility.photoError": "写真を読み込めませんでした。",
    "facility.hours": "営業時間",
    "facility.phone": "電話番号",
    "shortcut.panel": "キャンパス近道",
    "shortcut.cardTitle": "キャンパス近道案内",
    "shortcut.type.fast": "はやい道",
    "shortcut.type.easy": "らくな道",
    "shortcut.desc.fast": "素早く移動できるルート",
    "shortcut.desc.easy": "エレベーターを使うルート",
    "shortcut.dialogTitle": "{type}の案内",
    "shortcut.dialogStart": "出発地：正門 → 目的地を選んでください！",
    "shortcut.destSub": "{id}番 · {name}",
    "shortcut.current": "正門 → {name}（{type}）",
    "shortcut.walking": "猫がルートを案内しています。",
    "shortcut.arrived": "{name}に到着！",
    "shortcut.elevator": "エレベーター利用",
    "shortcut.walkMin": "約{min}分",
    "shortcut.walkMinSec": "約{min}分{sec}秒",
    "shortcut.replay": "もう一度見る",
    "shortcut.clear": "ルートを消す",
    "shortcut.hideGuide": "案内を閉じる",
    "shortcut.showGuide": "案内を開く",
    "guide.section": "ステップごとの道案内",
    "guide.count": "STEP {current} / {total}",
    "guide.dotAria": "ステップ{n}：{title}",
    "guide.diagramAlt": "{title}のルート図",
    "guide.tipTitle": "가대ZIP にゃんこのひとこと！",
    "directory.title": "建物を探す",
    "directory.searchPlaceholder": "建物名・略称で検索",
    "directory.searchAria": "建物を検索",
    "directory.tip": "💡 どの言語でも建物名を検索できます。リストから選んでもOKです。",
    "directory.empty": "検索結果がありません。別の名前で探してみてください。",
    "directory.floorCount": "{count}フロアのマップ",
    "directory.noPlan": "マップ準備中",
    "building.label": "{id}番 {name}{alias}",
    "building.aliasSuffix": "（{alias}）",
    "building.openGuide": "{label}の案内を開く",
    "dialog.close": "閉じる",
    "dialog.mapNumber": "キャンパスマップ {no}番",
    "dialog.directoryOnly": "フロアマップあり・地図上の位置未確認",
    "dialog.floorHeading": "フロアマップ",
    "dialog.floorTabs": "階を選択",
    "floor.empty": "登録された階の情報がありません。",
    "floor.guide": "フロア案内",
    "floor.roof": "屋上階",
    "viewer.guideCaption": "建物フロア別施設案内",
    "viewer.floorCaption": "{floor} · フロアマップ",
    "viewer.aria": "{name} {floor} フロアマップ",
    "viewer.zoomOut": "フロアマップを縮小",
    "viewer.zoomOutTitle": "縮小",
    "viewer.zoomReset": "フロアマップを元の倍率に戻す",
    "viewer.zoomResetTitle": "倍率リセット",
    "viewer.zoomIn": "フロアマップを拡大",
    "viewer.zoomInTitle": "拡大",
    "viewer.openImage": "フロアマップを新しいタブで開く",
    "viewer.openImageTitle": "原本を見る",
    "viewer.notice": "フロアマップは拡大したり、新しいタブで確認したりできます。実際の施設利用情報は大学の案内をご確認ください。",
    "placeholder.generic": "フロアマップ準備中",
    "placeholder.floor": "{floor}のフロアマップ準備中",
    "placeholder.desc": "この階のフロアマップが登録されると、\nここですぐに確認できます。",
    "upload.label": "フロアマップ画像を一時プレビュー",
    "upload.note": "選択したファイルはこのブラウザでのみ表示され、保存されません。",
    "upload.alt": "{name} {floor} の一時プレビュー：{file}",
    "status.none": "マップ未登録",
    "status.registered": "マップ登録済み",
    "status.preview": "一時プレビュー",
    "status.faculty": "教員研究室案内",
    "faculty.aria": "教員研究室案内",
    "faculty.title": "{floor} · 教員研究室",
    "faculty.desc": "ミカエル館教員研究棟フロア案内",
    "tour.kicker": "가대 ZIP · 使い方",
    "tour.close": "案内を閉じる",
    "tour.skip": "スキップ",
    "tour.prev": "戻る",
    "tour.next": "次へ",
    "tour.done": "完了",
    "tour.welcome.title": "가대 ZIPへようこそ！",
    "tour.welcome.text": "建物ごとのフロアマップから学内の便利施設まで、가대 ZIPでまとめて確認できます。",
    "tour.map.title": "キャンパス全体マップ",
    "tour.map.text": "地図上の建物番号を押すと猫が移動し、利用できる建物のフロアマップが開きます。",
    "tour.floor.title": "フロアマップを確認",
    "tour.floor.text": "ポップアップ上部で階を選ぶと、教室や施設の場所を確認できます。マップの拡大もできます。",
    "tour.facility.title": "学内の便利施設",
    "tour.facility.text": "地図下のアイコンを押すと、カフェ・食堂・リユースカップ返却ボックス・コンビニの写真、場所、登録された営業時間を確認できます。",
    "tour.shortcut.title": "キャンパス近道",
    "tour.shortcut.text": "「はやい道」か「らくな道」の猫を選んで目的地を選ぶと、地図上で猫がルートを案内します。",
    "tour.search.title": "建物検索",
    "tour.search.text": "建物名や略称（どの言語でも可）を入力すると、目的の建物をすばやく探せます。",
    "tour.list.title": "建物リスト",
    "tour.list.text": "建物リストからも建物を選べます。案内をもう一度見たいときは、上部の ? ボタンを押してください！",
    "asset.campusMap": "./assets/campus-map-ja.jpg?v=2",
    "asset.cupMap": "./assets/facilities/campus-cup-map-ja.webp"
  }
};

// Boundary check: every language must cover every ko key (asset.* may fall back to ko).
SUPPORTED_LANGS.filter(lang => lang !== 'ko').forEach(lang => {
  Object.keys(I18N.ko).forEach(key => {
    if (!key.startsWith('asset.') && !(key in I18N[lang])) console.warn(`[i18n] ${lang}: '${key}' 번역이 없어요.`);
  });
});

function tr(value) {
  if (value == null) return '';
  if (typeof value !== 'object') return String(value);
  return value[currentLang] ?? value.ko ?? '';
}
function t(key, params) {
  const raw = I18N[currentLang]?.[key] ?? I18N.ko[key];
  if (raw === undefined) { console.warn(`[i18n] 없는 키: ${key}`); return key; }
  return params ? raw.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match)) : raw;
}
function onLanguageChange(listener) { languageListeners.push(listener); }

const I18N_ATTRS = ['aria-label', 'placeholder', 'alt', 'title', 'content'];
function applyStaticTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  I18N_ATTRS.forEach(attr => {
    root.querySelectorAll(`[data-i18n-${attr}]`).forEach(el => el.setAttribute(attr, t(el.getAttribute(`data-i18n-${attr}`))));
  });
  root.querySelectorAll('[data-i18n-src]').forEach(el => {
    const src = t(el.dataset.i18nSrc);
    if (el.getAttribute('src') !== src) el.setAttribute('src', src);
  });
}

// Language sources. ?lang= and a saved choice are explicit; the browser language is only a guess.
function langFromUrl() {
  const lang = new URLSearchParams(location.search).get('lang');
  return SUPPORTED_LANGS.includes(lang) ? lang : null;
}
function savedLang() {
  try {
    const lang = localStorage.getItem(LANG_STORAGE_KEY);
    return SUPPORTED_LANGS.includes(lang) ? lang : null;
  } catch { return null; }
}
function browserLang() {
  const browser = (navigator.languages || [navigator.language || '']).map(l => String(l).slice(0, 2).toLowerCase());
  return browser.find(l => SUPPORTED_LANGS.includes(l)) || null;
}
// Priority: ?lang= in the URL → saved choice → browser language → ko.
function detectInitialLang() { return langFromUrl() || savedLang() || browserLang() || 'ko'; }
// The first-visit language gate is needed only when no explicit source exists.
function hasExplicitLang() { return Boolean(langFromUrl() || savedLang()); }

// Contract: resolves once the visitor's language is settled (explicit source, or the language gate closed).
// Anything that must run in the chosen language on first visit (the onboarding tour) waits on this.
let resolveLanguageSettled;
const languageSettled = new Promise(resolve => { resolveLanguageSettled = resolve; });
function syncLangParam(lang) {
  const url = new URL(location.href);
  if (!url.searchParams.has('lang')) return;
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}
function setLanguage(lang, { persist = true } = {}) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'ko';
  document.documentElement.lang = HTML_LANG[currentLang];
  const select = document.querySelector('#lang-select');
  if (select) select.value = currentLang;
  if (persist) {
    try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch {}
    syncLangParam(currentLang);
  }
  applyStaticTranslations();
  languageListeners.forEach(listener => listener(currentLang));
}

// Localized images. Contract: a translated image keeps the Korean file name and sits in a subfolder named
// after the language, next to the Korean file (floors/dasol_2f.webp -> floors/en/dasol_2f.webp).
// LOCALIZED_IMAGE_LANGS lists, per image kind, the languages that have translated files.
// Fallback chain when a file is missing: current language -> English (for non-Korean viewers) -> Korean.
// Each missing file is tried once, so a partial set never leaves an empty box.
const LOCALIZED_IMAGE_LANGS = { guide: new Set(['en', 'zh', 'ja']), floor: new Set(['en', 'zh', 'ja']) };
const IMAGE_FALLBACK_LANG = 'en';
function localizedPath(base, lang) {
  const cut = base.lastIndexOf('/') + 1;
  return `${base.slice(0, cut)}${lang}/${base.slice(cut)}`;
}
function setLocalizedImage(img, path, kind) {
  const base = tr(path);
  const langs = LOCALIZED_IMAGE_LANGS[kind];
  const chain = [];
  if (base && currentLang !== 'ko' && langs) {
    if (langs.has(currentLang)) chain.push(localizedPath(base, currentLang));
    if (currentLang !== IMAGE_FALLBACK_LANG && langs.has(IMAGE_FALLBACK_LANG)) chain.push(localizedPath(base, IMAGE_FALLBACK_LANG));
  }
  chain.push(base);
  const [src, ...rest] = chain;
  img.dataset.fallback = rest.join('|');
  if (img.getAttribute('src') !== src) img.src = src;
}
function bindLocalizedFallback(img, onFinalError) {
  img.addEventListener('error', () => {
    const [next, ...rest] = (img.dataset.fallback || '').split('|').filter(Boolean);
    if (next) { img.dataset.fallback = rest.join('|'); img.src = next; return; }
    if (onFinalError) onFinalError();
  });
}

// =====================================================================
// 2. 건물 데이터
// =====================================================================
const floorPlans = {
  "pharmacy": {
    "1F": "./assets/floors/pharmacy_1f.webp",
    "2F": "./assets/floors/pharmacy_2f.webp",
    "GUIDE": "./assets/floors/pharmacy_guide.webp"
  },
  "bambino": {
  "1F": "./assets/floors/law_1f.webp",
  "2F": "./assets/floors/law_2f.webp",
  "3F": "./assets/floors/law_3f.webp"
  },
  "nicholls": {
    "1F": "./assets/floors/nicholls_1f.webp",
    "2F": "./assets/floors/nicholls_2f.webp",
    "3F": "./assets/floors/nicholls_3f.webp",
    "4F": "./assets/floors/nicholls_4f.webp",
    "5F": "./assets/floors/nicholls_5f.webp"
  },
  "maria": {
    "1F": "./assets/floors/maria_1f.webp",
    "2F": "./assets/floors/maria_2f.webp",
    "3F": "./assets/floors/maria_3f.webp",
    "4F": "./assets/floors/maria_4f.webp"
  },
  "virtus": {
    "1F": "./assets/floors/virtus_1f.webp",
    "2F": "./assets/floors/virtus_2f.webp",
    "3F": "./assets/floors/virtus_3f.webp"
  },
  "library": {
    "2F": "./assets/floors/library_2f.webp",
    "3F": "./assets/floors/library_3f.webp",
    "4F": "./assets/floors/library_4f.webp"
  },
  "mikael_admin": {
    "1F": "./assets/floors/future_1f.webp",
    "2F": "./assets/floors/future_2f.webp",
    "3F": "./assets/floors/future_3f.webp",
    "4F": "./assets/floors/future_4f.webp"
  },
  "mikael_faculty": {
    "B1": "./assets/floors/future_b1.webp"
  },
  "student": {
    "1F": "./assets/floors/student_1f.webp",
    "2F": "./assets/floors/student_2f.webp",
    "3F": "./assets/floors/student_3f.webp"
  },
  "kim": {
    "1F": "./assets/floors/kim_1f.webp",
    "2F": "./assets/floors/kim_2f.webp",
    "3F": "./assets/floors/kim_3f.webp",
    "GUIDE": "./assets/floors/kim_guide.webp"
  },
  "dasol": {
    "2F": "./assets/floors/dasol_2f.webp",
    "3F": "./assets/floors/dasol_3f.webp",
    "4F": "./assets/floors/dasol_4f.webp",
    "5F": "./assets/floors/dasol_5f.webp",
    "6F": "./assets/floors/dasol_6f.webp",
    "7F": "./assets/floors/dasol_7f.webp",
    "GUIDE": "./assets/floors/dasol_guide.webp"
  },
  "seongsim": {
    "B1": "./assets/floors/seongsim_b1.webp",
    "1F": "./assets/floors/seongsim_1f.webp",
    "2F": "./assets/floors/seongsim_2f.webp",
    "3F": "./assets/floors/seongsim_3f.webp",
    "4F": "./assets/floors/seongsim_4f.webp",
    "5F": "./assets/floors/seongsim_5f.webp",
    "ROOF": "./assets/floors/seongsim_roof.webp"
  },
  "concert": {
  "1F": "./assets/floors/concert_1f.webp"
  }
};

// Department names are defined once and referenced by id from each floor.
const departments = {
  specialEd:     L('특수교육과', 'Dept. of Special Education', '特殊教育系', '特殊教育学科'),
  gradEdu:       L('교육대학원', 'Graduate School of Education', '教育研究生院', '教育大学院'),
  french:        L('프랑스어문화학과', 'Dept. of French Language & Culture', '法语文化系', 'フランス語文化学科'),
  teaching:      L('교직과', 'Teacher Training Program', '教职课程部', '教職課程'),
  japanese:      L('일어일본문화전공', 'Japanese Language & Culture', '日语日本文化专业', '日本語日本文化専攻'),
  socialWelfare: L('사회복지학전공', 'Social Welfare', '社会福利专业', '社会福祉学専攻'),
  psychology:    L('심리학전공', 'Psychology', '心理学专业', '心理学専攻'),
  sociology:     L('사회학전공', 'Sociology', '社会学专业', '社会学専攻'),
  business:      L('경영학전공', 'Business Administration', '工商管理专业', '経営学専攻'),
  accounting:    L('회계학전공', 'Accounting', '会计学专业', '会計学専攻'),
  law:           L('법학부', 'School of Law', '法学部', '法学部'),
  publicAdmin:   L('행정학전공', 'Public Administration', '行政学专业', '行政学専攻'),
  economics:     L('경제학전공', 'Economics', '经济学专业', '経済学専攻'),
  korean:        L('국어국문학전공', 'Korean Language & Literature', '韩国语言文学专业', '国語国文学専攻'),
  philosophy:    L('철학전공', 'Philosophy', '哲学专业', '哲学専攻'),
  history:       L('국사학전공', 'Korean History', '韩国史专业', '国史学専攻'),
  chinese:       L('중국언어문화전공', 'Chinese Language & Culture', '中国语言文化专业', '中国言語文化専攻'),
  religion:      L('종교학과', 'Dept. of Religious Studies', '宗教学系', '宗教学科')
};
const facultyFloorInfo = {
  "1F": ['specialEd', 'gradEdu'],
  "2F": ['french', 'teaching', 'japanese'],
  "3F": ['socialWelfare', 'psychology'],
  "4F": ['psychology', 'sociology'],
  "5F": ['sociology', 'business'],
  "6F": ['accounting', 'law'],
  "7F": ['publicAdmin', 'economics', 'korean'],
  "8F": ['korean', 'philosophy', 'history'],
  "9F": ['chinese', 'religion', 'publicAdmin']
};
const nonInteractiveBuildingIds = new Set([1, 2, 4, 5, 12, 19, 20, 21, 22]);
const normalizeSearch = value => String(value).replace(/\s+/g, '').toLowerCase();
const buildings = [
  { id:1,  name:L('정문', 'Main Gate', '正门', '正門'), x:20.0, y:67.4 },
  { id:2,  name:L('창업보육센터', 'Startup Incubation Center', '创业孵化中心', '創業保育センター'), x:17.1, y:65.2 },
  { id:3,  name:L('K관', 'K Hall', 'K馆', 'K館'), alias:L('김수환관', 'Kim Sou-hwan Hall', '金寿焕馆', 'キム・スファン館'), x:24.4, y:56.9, planKey:'kim' },
  { id:4,  name:L('스테파노 기숙사', 'Stephano Dormitory', '斯德望宿舍', 'ステファノ寮'), x:14.4, y:53.3 },
  { id:5,  name:L('안드레아 기숙사', 'Andreas Dormitory', '安德烈宿舍', 'アンドレア寮'), x:26.6, y:51.3 },
  { id:6,  name:L('M관', 'M Hall', 'M馆', 'M館'), alias:L('마리아관', 'Maria Hall', '玛利亚馆', 'マリア館'), x:37.7, y:55.7, planKey:'maria' },
  { id:7,  name:L('N관', 'N Hall', 'N馆', 'N館'), alias:L('니콜스관', 'Nicholls Hall', '尼科尔斯馆', 'ニコルス館'), x:33.2, y:45.7, planKey:'nicholls' },
  { id:8,  name:L('BA관', 'BA Hall', 'BA馆', 'BA館'), alias:L('밤비노관', 'Bambino Hall', '班比诺馆', 'バンビーノ館'), x:34.6, y:40.2, planKey:'bambino' },
  { id:9,  name:L('D관', 'D Hall', 'D馆', 'D館'), alias:L('다솔관', 'Dasol Hall', '达索尔馆', 'ダソル館'), x:33.5, y:33.4, planKey:'dasol' },
  { id:10, name:L('V관', 'V Hall', 'V馆', 'V館'), alias:L('비르투스관', 'Virtus Hall', '维尔图斯馆', 'ヴィルトゥス館'), x:29.6, y:41.1, planKey:'virtus' },
  { id:11, name:L('B관(소피이바라관)', 'B Hall', 'B馆', 'B館'), alias:L('학생미래인재관', 'Sophie Barat Hall', '索菲·巴拉馆', 'ソフィー・バラ館'), x:44.7, y:36.0, planKey:'student' },
  { id:12, name:L('스머프동산', 'Smurf Hill', '蓝精灵山丘', 'スマーフの丘'), x:49.8, y:47.2 },
  { id:13, name:L('H관', 'H Hall', 'H馆', 'H館'), alias:L('미카엘관 - 행정동', 'Michael Hall – Administration', '米迦勒馆 - 行政楼', 'ミカエル館 - 行政棟'), x:53.0, y:26.7, planKey:'mikael_admin' },
  { id:14, name:L('T관', 'T Hall', 'T馆', 'T館'), alias:L('미카엘관 - 교수연구동', 'Michael Hall – Faculty Research', '米迦勒馆 - 教授研究楼', 'ミカエル館 - 教員研究棟'), x:46.6, y:26.2, planKey:'mikael_faculty', infoFloors:facultyFloorInfo },
  { id:15, name:L('베리타스관', 'Veritas Hall', '维里塔斯馆', 'ヴェリタス館'), alias:L('중앙도서관', 'Central Library', '中央图书馆', '中央図書館'), x:63.2, y:26.9, planKey:'library' },
  { id:16, name:L('SH관', 'SH Hall', 'SH馆', 'SH館'), alias:L('성심관', 'Songsim Hall', '圣心馆', '聖心館'), x:82.1, y:17.9, planKey:'seongsim' },
  { id:17, name:L('NP관', 'NP Hall', 'NP馆', 'NP館'), alias:L('정진석 추기경 약학관', 'Nicholas Cardinal Cheong Pharmacy Hall', '郑镇奭枢机药学馆', '鄭鎮奭枢機卿薬学館'), x:67.3, y:16.7, planKey:'pharmacy' },
  { id:18, name:L('CH관', 'CH Hall', 'CH馆', 'CH館'), alias:L('콘서트홀', 'Concert Hall', '音乐厅', 'コンサートホール'), x:86.0, y:29.7, planKey:'concert' },
  { id:19, name:L('대운동장', 'Athletic Ground', '田径场', '運動場'), x:75.8, y:41.3 },
  { id:20, name:L('바오로관(사제관)', "Paul Hall (Priests' Residence)", '保禄馆（神父宿舍）', 'パウロ館（司祭館）'), x:21.0, y:34.7 },
  { id:21, name:L('국제교류관', 'International Exchange Hall', '国际交流馆', '国際交流館'), x:24.3, y:30.0 },
  { id:22, name:L('예수성심성당', 'Chapel of the Sacred Heart', '耶稣圣心堂', 'イエスの聖心聖堂'), x:8.1, y:47.0 },

].map(b => {
  const plans = b.planKey ? floorPlans[b.planKey] : {};
  const floorOrder = ['B2','B1','1F','2F','3F','4F','5F','6F','7F','8F','9F','10F','ROOF','GUIDE'];
  const floors = [...new Set([...Object.keys(plans), ...Object.keys(b.infoFloors || {})])].sort((a,c)=>floorOrder.indexOf(a)-floorOrder.indexOf(c));
  // Search matches the building in every language, so a Korean name still works on the English page.
  const searchTerms = SUPPORTED_LANGS.map(lang => normalizeSearch(`${b.id}${b.name[lang] ?? b.name.ko}${b.alias ? (b.alias[lang] ?? b.alias.ko) : ''}`));
  return { ...b, floors, plans, searchTerms, nonInteractive: nonInteractiveBuildingIds.has(b.id) };
});

// =====================================================================
// 3. 지도 · 건물 목록 · 층별 도면
// =====================================================================
const mapHotspots = document.querySelector('#map-hotspots');
const walkingCat = document.querySelector('#walking-cat');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const directory = document.querySelector('#directory-list');
const searchInput = document.querySelector('#search');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#building-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogSubtitle = document.querySelector('#dialog-subtitle');
const floorTabs = document.querySelector('#floor-tabs');
const floorImage = document.querySelector('#floor-image');
const floorPlaceholder = document.querySelector('#floor-placeholder');
const floorInfoCard = document.querySelector('#floor-info-card');
const placeholderTitle = document.querySelector('#placeholder-title');
const viewer = document.querySelector('#floor-viewer');
const upload = document.querySelector('#preview-upload');
const floorStatus = document.querySelector('#floor-status');
const viewerToolbar = document.querySelector('#viewer-toolbar');
const viewerCaption = document.querySelector('#viewer-caption');
const zoomReset = document.querySelector('#zoom-reset');
let zoom = 1;
function setZoom(level) {
  zoom = Math.max(1, Math.min(3, Math.round(level * 4) / 4));
  floorImage.style.width = zoom === 1 ? '100%' : `${100 * zoom}%`;
  floorImage.style.maxWidth = zoom === 1 ? '100%' : 'none';
  zoomReset.textContent = `${Math.round(zoom * 100)}%`;
}
function resetZoom() { setZoom(1); viewer.scrollTop=0; viewer.scrollLeft=0; }
document.querySelector('#zoom-in').addEventListener('click', () => setZoom(zoom + .25));
document.querySelector('#zoom-out').addEventListener('click', () => setZoom(zoom - .25));
zoomReset.addEventListener('click', resetZoom);
document.querySelector('#open-image').addEventListener('click', () => {
  if (!floorImage.hidden && floorImage.src) window.open(floorImage.src,'_blank','noopener,noreferrer');
});
let selectedBuilding = null;
let selectedFloor = null;
let tempPreviewUrl = null;

let catPosition = { x: 20, y: 72 };
let pendingArrival = null;
function visitBuilding(b) {
  if (b.nonInteractive || b.directoryOnly) return;
  clearShortcut();
  if (pendingArrival !== null) {
    clearTimeout(pendingArrival);
    pendingArrival = null;
  }

  const distance = Math.hypot(b.x - catPosition.x, b.y - catPosition.y);
  const duration = reduceMotion.matches ? 0 : Math.round(Math.min(1350, Math.max(650, distance * 18)));
  walkingCat.style.setProperty('--walk-duration', `${duration}ms`);
  walkingCat.classList.toggle('facing-right', b.x > catPosition.x);
  walkingCat.classList.toggle('is-moving', duration > 0 && distance > 0.5);
  walkingCat.style.left = `${b.x}%`;
  walkingCat.style.top = `${b.y}%`;
  catPosition = { x: b.x, y: b.y };

  if (duration === 0 || distance <= 0.5) {
    walkingCat.classList.remove('is-moving');
    openBuilding(b);
    return;
  }
  pendingArrival = window.setTimeout(() => {
    pendingArrival = null;
    walkingCat.classList.remove('is-moving');
    openBuilding(b);
  }, duration + 70);
}

const pad2 = n => String(n).padStart(2, '0');
function buildingLabel(b) {
  return t('building.label', { id: b.id, name: tr(b.name), alias: b.alias ? t('building.aliasSuffix', { alias: tr(b.alias) }) : '' });
}
function floorLabel(floor) {
  return floor === 'GUIDE' ? t('floor.guide') : floor === 'ROOF' ? t('floor.roof') : floor;
}

// Elements are created once; their text is (re)written by renderBuildingTexts on every language change.
const hotspotById = new Map();
const directoryItemById = new Map();
buildings.forEach(b => {
  if (!b.directoryOnly) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'map-hotspot';
  btn.style.left = `${b.x}%`;
  btn.style.top = `${b.y}%`;
  btn.disabled = b.nonInteractive;
  btn.innerHTML = `<span class="hotspot-ring"></span><span class="hotspot-tooltip"></span>`;
  if (!b.nonInteractive) btn.addEventListener('click', () => visitBuilding(b));
  mapHotspots.appendChild(btn);
  hotspotById.set(b.id, btn);
  }

  const item = document.createElement('button');
  item.type = 'button';
  item.className = 'directory-item';
  item.dataset.id = String(b.id);
  item.disabled = b.nonInteractive;
  item.innerHTML = '<span class="building-number"></span><span class="building-label"><strong></strong><small></small></span><span class="item-arrow" aria-hidden="true">↗</span>';
  item.querySelector('.building-number').textContent = b.directoryOnly ? '＋' : pad2(b.id);
  item.querySelector('small').hidden = b.nonInteractive;
  if (!b.nonInteractive) item.addEventListener('click', () => visitBuilding(b));
  directory.appendChild(item);
  directoryItemById.set(b.id, item);
});

function renderBuildingTexts() {
  buildings.forEach(b => {
    const hotspot = hotspotById.get(b.id);
    if (hotspot) {
      const label = buildingLabel(b);
      hotspot.setAttribute('aria-label', b.nonInteractive ? label : t('building.openGuide', { label }));
      hotspot.title = label;
      hotspot.querySelector('.hotspot-tooltip').textContent = tr(b.name);
    }
    const item = directoryItemById.get(b.id);
    item.querySelector('strong').textContent = tr(b.alias || b.name);
    item.querySelector('small').textContent = b.nonInteractive
      ? ''
      : b.alias
        ? tr(b.name)
        : b.floors.length
          ? t('directory.floorCount', { count: b.floors.length })
          : t('directory.noPlan');
  });
}
onLanguageChange(renderBuildingTexts);

function applySearch() {
  const q = normalizeSearch(searchInput.value.trim());
  let matches = 0;
  buildings.forEach(b => {
    const found = !q || b.searchTerms.some(term => term.includes(q));
    directoryItemById.get(b.id).hidden = !found;
    const hotspot = hotspotById.get(b.id);
    if (hotspot) {
      hotspot.classList.toggle('searched', Boolean(q) && found);
      hotspot.classList.toggle('dimmed', Boolean(q) && !found);
    }
    if (found) matches++;
  });
  emptyState.hidden = matches !== 0;
}
searchInput.addEventListener('input', applySearch);

function clearTempPreview() {
  if (tempPreviewUrl) URL.revokeObjectURL(tempPreviewUrl);
  tempPreviewUrl = null;
  upload.value = '';
}

function renderBuildingDialogHeader(b) {
  dialogTitle.textContent = tr(b.name);
  const alias = b.alias ? ` · ${tr(b.alias)}` : '';
  dialogSubtitle.textContent = b.directoryOnly ? t('dialog.directoryOnly') : `${t('dialog.mapNumber', { no: pad2(b.id) })}${alias}`;
}

function openBuilding(b) {
  if (b.nonInteractive) return;
  clearTempPreview();
  selectedBuilding = b;
  selectedFloor = b.floors.find(f => f !== 'GUIDE') || b.floors[0] || null;
  renderBuildingDialogHeader(b);
  drawTabs();
  drawFloor();
  if (!dialog.open) dialog.showModal();
}

function drawTabs() {
  floorTabs.replaceChildren();
  if (!selectedBuilding.floors.length) {
    const msg = document.createElement('span');
    msg.className = 'floor-empty';
    msg.textContent = t('floor.empty');
    floorTabs.appendChild(msg);
    return;
  }
  selectedBuilding.floors.forEach(floor => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'floor-tab';
    tab.role = 'tab';
    tab.textContent = floorLabel(floor);
    tab.setAttribute('aria-selected', String(floor === selectedFloor));
    tab.addEventListener('click', () => {
      clearTempPreview();
      selectedFloor = floor;
      drawTabs();
      drawFloor();
    });
    floorTabs.appendChild(tab);
  });
}

function showPlaceholder() {
  floorImage.hidden = true;
  floorImage.removeAttribute('src');
  floorPlaceholder.hidden = false;
  floorInfoCard.hidden = true;
  placeholderTitle.textContent = selectedFloor ? t('placeholder.floor', { floor: floorLabel(selectedFloor) }) : t('placeholder.generic');
  viewerToolbar.hidden = true;
  floorStatus.textContent = t('status.none');
  resetZoom();
}

function drawFloor() {
  const path = selectedFloor && selectedBuilding?.plans[selectedFloor];
  const floorText = selectedFloor ? floorLabel(selectedFloor) : '';
  const viewerLabel = t('viewer.aria', { name: tr(selectedBuilding.name), floor: floorText });
  viewer.setAttribute('aria-label', viewerLabel);
  resetZoom();
  if (path) {
    floorInfoCard.hidden = true;
    setLocalizedImage(floorImage, path, 'floor');
    floorImage.alt = viewerLabel;
    floorImage.hidden = false;
    floorPlaceholder.hidden = true;
    viewerToolbar.hidden = false;
    viewerCaption.textContent = selectedFloor === 'GUIDE' ? t('viewer.guideCaption') : t('viewer.floorCaption', { floor: floorText });
    floorStatus.textContent = t('status.registered');
  } else if (selectedBuilding?.infoFloors?.[selectedFloor]) {
    showFacultyInfo(selectedFloor, selectedBuilding.infoFloors[selectedFloor]);
  } else showPlaceholder();
}

function showFacultyInfo(floor, departmentIds) {
  floorImage.hidden = true;
  floorImage.removeAttribute('src');
  floorPlaceholder.hidden = true;
  viewerToolbar.hidden = true;
  floorStatus.textContent = t('status.faculty');
  floorInfoCard.replaceChildren();
  const icon = document.createElement('span');
  icon.className = 'floor-info-symbol';
  icon.textContent = '⌂';
  const title = document.createElement('h4');
  title.textContent = t('faculty.title', { floor: floorLabel(floor) });
  const description = document.createElement('p');
  description.textContent = t('faculty.desc');
  const list = document.createElement('ul');
  departmentIds.forEach(id => {
    const li = document.createElement('li');
    li.textContent = tr(departments[id]);
    list.appendChild(li);
  });
  floorInfoCard.append(icon, title, description, list);
  floorInfoCard.hidden = false;
}

bindLocalizedFallback(floorImage, showPlaceholder);  // translated plan missing -> Korean plan -> placeholder
upload.addEventListener('change', () => {
  const file = upload.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  clearTempPreviewURLOnly();
  tempPreviewUrl = URL.createObjectURL(file);
  floorImage.dataset.fallback = '';  // a user-picked preview has no Korean counterpart
  floorImage.src = tempPreviewUrl;
  floorImage.alt = t('upload.alt', { name: tr(selectedBuilding.name), floor: selectedFloor ? floorLabel(selectedFloor) : '', file: file.name });
  floorImage.hidden = false;
  floorPlaceholder.hidden = true;
  floorInfoCard.hidden = true;
  viewerToolbar.hidden = false;
  floorStatus.textContent = t('status.preview');
  viewerCaption.textContent = file.name;
  resetZoom();
});
function clearTempPreviewURLOnly() {
  if (tempPreviewUrl) URL.revokeObjectURL(tempPreviewUrl);
  tempPreviewUrl = null;
}

document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', clearTempPreview);
// Modal dialogs make the header (and its language menu) inert, so this only guards
// against a language change triggered by other code while the dialog is open.
onLanguageChange(() => {
  if (!dialog.open || !selectedBuilding) return;
  renderBuildingDialogHeader(selectedBuilding);
  drawTabs();
  if (!tempPreviewUrl) drawFloor(); // keep a user-chosen preview image in place
});


// =====================================================================
// 4. 교내 편의시설
// =====================================================================
// Item format: { name, location, hours?, phone?, image } — text fields are a string or L(ko, en, zh, ja).
// hours: one line per time slot, separated by \n (alignment is handled by CSS, not by padding characters).
const PLACE = {
  kim:      L('김수환관 (K관)', 'Kim Sou-hwan Hall (K)', '金寿焕馆（K馆）', 'キム・スファン館（K館）'),
  stephano: L('스테파노관', 'Stephano Hall', '斯德望馆', 'ステファノ館'),
  andrea:   L('안드레아관', 'Andreas Dormitory', '安德烈宿舍', 'アンドレア寮'),
  nicholls: L('니콜스관 (N관)', 'Nicholls Hall (N)', '尼科尔斯馆（N馆）', 'ニコルス館（N館）'),
  dasol:    L('다솔관 (D관)', 'Dasol Hall (D)', '达索尔馆（D馆）', 'ダソル館（D館）'),
  student:  L('학생미래인재관 (B관)', 'Sophie Barat Hall (B)', '索菲·巴拉馆（B馆）', 'ソフィー・バラ館（B館）'),
  mikael:   L('미카엘관', 'Michael Hall', '米迦勒馆', 'ミカエル館'),
  library:  L('중앙도서관 (베리타스관)', 'Central Library (Veritas Hall)', '中央图书馆（维里塔斯馆）', '中央図書館（ヴェリタス館）'),
  pharmacy: L('약학관 (NP관)', 'Pharmacy Hall (NP)', '药学馆（NP馆）', '薬学館（NP館）'),
  concert:  L('콘서트홀 (CH관)', 'Concert Hall (CH)', '音乐厅（CH馆）', 'コンサートホール（CH館）'),
  seongsim: L('성심관 (SH관)', 'Songsim Hall (SH)', '圣心馆（SH馆）', '聖心館（SH館）')
};
const facilityCategories = {
  cafe: { titleKey: 'facility.cafe', items: [
  {
    name: L('매머드 익스프레스', 'Mammoth Express', 'Mammoth Express', 'マンモスエクスプレス'),
    location: L('학교 정문 앞', 'In front of the main gate', '学校正门前', '正門前'),
    hours: L(
      '학기 중 08:00~20:00\n라스트오더 19:30\n방학 중 주말 09:00~18:00\n라스트오더 17:30',
      'Semester: 08:00–20:00\nLast order 19:30\nVacation weekends: 09:00–18:00\nLast order 17:30',
      '学期中 08:00~20:00\n最后点单 19:30\n假期周末 09:00~18:00\n最后点单 17:30',
      '学期中 08:00~20:00\nラストオーダー 19:30\n休暇中の週末 09:00~18:00\nラストオーダー 17:30'
    ),
    image: "./assets/facilities/mammoth-express.webp"
  },
  {
    name: "GOURMET PLACE X PAUL BASSETT",
    location: L('김수환관 1층 카페 멘사 (Café Mensa) 내부', 'Inside Café Mensa, 1F, Kim Sou-hwan Hall', '金寿焕馆1层 Café Mensa 内', 'キム・スファン館1階 Café Mensa 内'),
    image: "./assets/facilities/paul-bassett-kim.webp"
  },
  {
    name: "CLUB 1847",
    location: L('안드레아관 1층', 'Andreas Dormitory, 1F', '安德烈宿舍1层', 'アンドレア寮1階'),
    hours: "08:00~18:30",
    image: "./assets/facilities/club1847.webp"
  },
  {
    name: L('카페 하랑 (café harang)', 'café harang', 'café harang', 'café harang'),
    location: L('니콜스관 4층', 'Nicholls Hall, 4F', '尼科尔斯馆4层', 'ニコルス館4階'),
    hours: L('평일 08:30~16:30\n주말 휴무', 'Weekdays 08:30–16:30\nClosed on weekends', '工作日 08:30~16:30\n周末休息', '平日 08:30~16:30\n週末休み'),
    image: "./assets/facilities/cafe-harang.webp"
  },
  {
    name: "GOURMET PLACE X PAUL BASSETT",
    location: L('학생미래인재관 2층', 'Sophie Barat Hall, 2F', '索菲·巴拉馆2层', 'ソフィー・バラ館2階'),
    hours: L(
      '월요일~토요일 08:00~18:00\n라스트오더 17:30\n일요일 휴무',
      'Mon–Sat 08:00–18:00\nLast order 17:30\nClosed on Sundays',
      '周一至周六 08:00~18:00\n最后点单 17:30\n周日休息',
      '月~土 08:00~18:00\nラストオーダー 17:30\n日曜定休'
    ),
    image: "./assets/facilities/paul-bassett-student.webp"
  },
  {
    name: L('카페드림 (café dream)', 'café dream', 'café dream', 'café dream'),
    location: L('중앙도서관 2층', 'Central Library, 2F', '中央图书馆2层', '中央図書館2階'),
    image: "./assets/facilities/cafe-dream.webp"
  }
] },
  restaurant: { titleKey: 'facility.restaurant', items: [
  {
    name: L('카페 멘사 (Café Mensa)', 'Café Mensa', 'Café Mensa', 'Café Mensa'),
    location: L('김수환관 1층', 'Kim Sou-hwan Hall, 1F', '金寿焕馆1层', 'キム・スファン館1階'),
    hours: "10:30~14:30",
    image: "./assets/facilities/cafe-mensa.webp"
  },
  {
    name: L('카페 보나 (Café Bona)', 'Café Bona', 'Café Bona', 'Café Bona'),
    location: L('학생미래인재관 1층', 'Sophie Barat Hall, 1F', '索菲·巴拉馆1层', 'ソフィー・バラ館1階'),
    hours: L('중식 11:30~14:00', 'Lunch 11:30–14:00', '午餐 11:30~14:00', '昼食 11:30~14:00'),
    image: "./assets/facilities/cafe-bona.webp",
    phone: "02-2164-4729"
  },
  {
    name: L('부온 프란조 (Buon Pranzo)', 'Buon Pranzo', 'Buon Pranzo', 'Buon Pranzo'),
    location: L('학생미래인재관 2층', 'Sophie Barat Hall, 2F', '索菲·巴拉馆2层', 'ソフィー・バラ館2階'),
    hours: L(
      '조식 08:00~09:30\n중식 11:30~14:00\n석식 17:30~19:00',
      'Breakfast 08:00–09:30\nLunch 11:30–14:00\nDinner 17:30–19:00',
      '早餐 08:00~09:30\n午餐 11:30~14:00\n晚餐 17:30~19:00',
      '朝食 08:00~09:30\n昼食 11:30~14:00\n夕食 17:30~19:00'
    ),
    image: "./assets/facilities/buon-pranzo.webp",
    phone: "02-2164-4736"
  }
] },
  'cup-return': {
    titleKey: 'facility.cupReturn',
    overviewMap: { titleKey: 'facility.cupMapTitle', altKey: 'facility.cupMapAlt', srcKey: 'asset.cupMap', noticeKey: 'facility.cupMapNotice' },
    items: [
  { name: PLACE.kim, location: L('매머드커피 앞', 'In front of Mammoth Coffee', 'Mammoth Coffee 前', 'マンモスコーヒー前'), image: "./assets/facilities/cup-return-17.webp" },
  { name: PLACE.kim, location: L('1층 카페멘사 (Café Mensa) 내부', '1F, inside Café Mensa', '1层 Café Mensa 内', '1階 Café Mensa 内'), image: "./assets/facilities/cup-return-20.webp" },
  { name: PLACE.kim, location: L('1층 카페멘사 (Café Mensa) 출입구 옆', '1F, next to the Café Mensa entrance', '1层 Café Mensa 入口旁', '1階 Café Mensa 入口横'), image: "./assets/facilities/cup-return-01.webp" },
  { name: PLACE.kim, location: L('2층 흡연실 출입구 옆', '2F, next to the smoking room entrance', '2层 吸烟室入口旁', '2階 喫煙室入口横'), image: "./assets/facilities/cup-return-18.webp" },
  { name: PLACE.kim, location: L('2층 인커라 방면 엘리베이터 옆', '2F, next to the elevator toward Inkeora (인커라)', '2层 인커라 方向电梯旁', '2階 인커라 方面エレベーター横'), image: "./assets/facilities/cup-return-19.webp" },
  { name: PLACE.stephano, location: L('기숙사 출입구 앞', 'In front of the dormitory entrance', '宿舍入口前', '寮の入口前'), image: "./assets/facilities/cup-return-09.webp" },
  { name: PLACE.stephano, location: L('기숙사 안내데스크 옆', 'Next to the dormitory front desk', '宿舍服务台旁', '寮の受付横'), image: "./assets/facilities/cup-return-10.webp" },
  { name: PLACE.andrea, location: L('카페 CLUB 1847 맞은편', 'Across from café CLUB 1847', 'CLUB 1847 咖啡店对面', 'カフェ CLUB 1847 の向かい'), image: "./assets/facilities/cup-return-08.webp" },
  { name: PLACE.nicholls, location: L('1층 남자화장실 앞', "1F, in front of the men's restroom", '1层 男卫生间前', '1階 男子トイレ前'), image: "./assets/facilities/cup-return-16.webp" },
  { name: PLACE.nicholls, location: L('4층 카페하랑 (café harang) 맞은편 휴게공간', '4F, lounge across from café harang', '4层 café harang 对面休息区', '4階 café harang 向かいの休憩スペース'), image: "./assets/facilities/cup-return-14.webp" },
  { name: PLACE.nicholls, location: L('4층 여자화장실 옆', "4F, next to the women's restroom", '4层 女卫生间旁', '4階 女子トイレ横'), image: "./assets/facilities/cup-return-15.webp" },
  { name: PLACE.dasol, location: L('2층 정문 출입구 앞', '2F, in front of the main entrance', '2层 正门入口前', '2階 正面入口前'), image: "./assets/facilities/cup-return-13.webp" },
  { name: PLACE.student, location: L('1층 카페보나 (Café Bona) 옆', '1F, next to Café Bona', '1层 Café Bona 旁', '1階 Café Bona 横'), image: "./assets/facilities/cup-return-03.webp" },
  { name: PLACE.student, location: L('2층 부온프란조 (Buon Pranzo) 식당 옆', '2F, next to Buon Pranzo restaurant', '2层 Buon Pranzo 餐厅旁', '2階 レストラン Buon Pranzo 横'), image: "./assets/facilities/cup-return-02.webp" },
  { name: PLACE.mikael, location: L('1층 우리은행 ATM 옆', '1F, next to the Woori Bank ATM', '1层 友利银行ATM旁', '1階 ウリ銀行ATM横'), image: "./assets/facilities/cup-return-12.webp" },
  { name: PLACE.library, location: L('2층 카페드림 (café dream) 옆 휴게실 내부', '2F, inside the lounge next to café dream', '2层 café dream 旁休息室内', '2階 café dream 横の休憩室内'), image: "./assets/facilities/cup-return-05.webp" },
  { name: PLACE.library, location: L('2층 미디어실 옆', '2F, next to the media room', '2层 多媒体室旁', '2階 メディアルーム横'), image: "./assets/facilities/cup-return-06.webp" },
  { name: PLACE.pharmacy, location: L('1층 NP115 생약표본실 옆', '1F, next to NP115 (Herbal Specimen Room)', '1层 NP115 生药标本室旁', '1階 NP115 生薬標本室横'), image: "./assets/facilities/cup-return-07.webp" },
  { name: PLACE.concert, location: L('1층 CH108 음악과 학과사무실 옆', '1F, next to CH108 (Dept. of Music office)', '1层 CH108 音乐系办公室旁', '1階 CH108 音楽科事務室横'), image: "./assets/facilities/cup-return-04.webp" },
  { name: PLACE.seongsim, location: L('2층 엘리베이터 맞은편', '2F, across from the elevator', '2层 电梯对面', '2階 エレベーター向かい'), image: "./assets/facilities/cup-return-11.webp" }
] },
  convenience: { titleKey: 'facility.convenience', items: [
  {
    name: L('이마트24', 'emart24', 'emart24', 'emart24'),
    location: L('김수환관(K관) 1층 카페 멘사 내부', 'Inside Café Mensa, 1F, Kim Sou-hwan Hall (K)', '金寿焕馆（K馆）1层 Café Mensa 内', 'キム・スファン館（K館）1階 Café Mensa 内'),
    image: "./assets/facilities/emart24-kim.webp"
  },
  {
    name: "GS25",
    location: L('학생미래인재관 (B관) 1층', 'Sophie Barat Hall (B), 1F', '索菲·巴拉馆（B馆）1层', 'ソフィー・バラ館（B館）1階'),
    image: "./assets/facilities/gs25-student.webp"
  }
] }
};
const facilityDialog = document.querySelector('#facility-dialog');
const facilityTitle = document.querySelector('#facility-title');
const facilityList = document.querySelector('#facility-list');
let openFacilityKey = null;
function facilityMeta(labelKey, value) {
  const row = document.createElement('p');
  row.className = 'facility-meta';
  const label = document.createElement('span');
  label.className = 'facility-meta-label';
  label.textContent = t(labelKey);
  const content = document.createElement('span');
  content.className = 'facility-meta-value';
  content.textContent = value;
  row.append(label, content);
  return row;
}
function renderFacilityDialog(key) {
  const category = facilityCategories[key];
  facilityTitle.textContent = t('facility.dialogTitle', { title: t(category.titleKey) });
  facilityList.replaceChildren();
  if (category.overviewMap) {
    const overview = category.overviewMap;
    const mapCard = document.createElement('section');
    mapCard.className = 'facility-overview';
    const mapTitle = document.createElement('h3');
    mapTitle.textContent = t(overview.titleKey);
    const mapImage = document.createElement('img');
    mapImage.src = t(overview.srcKey);
    mapImage.alt = t(overview.altKey);
    const mapNotice = document.createElement('p');
    mapNotice.textContent = t(overview.noticeKey);
    mapCard.append(mapTitle, mapImage, mapNotice);
    facilityList.appendChild(mapCard);
  }
  if (!category.items.length) {
    const message = document.createElement('p');
    message.className = 'facility-empty';
    message.textContent = t('facility.empty');
    facilityList.appendChild(message);
  }
  category.items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'facility-card';
    const itemName = tr(item.name);
    const name = document.createElement('h3');
    name.textContent = itemName;
    const location = document.createElement('p');
    location.textContent = tr(item.location);
    card.appendChild(name);
    if (item.image) {
      const photo = document.createElement('img');
      photo.alt = t('facility.photoAlt', { name: itemName });
      photo.addEventListener('error', () => {
        const note = document.createElement('p');
        note.textContent = t('facility.photoError');
        photo.replaceWith(note);
      }, { once: true });
      photo.src = item.image;
      card.appendChild(photo);
    }
    card.appendChild(location);
    if (item.hours) card.appendChild(facilityMeta('facility.hours', tr(item.hours)));
    if (item.phone) card.appendChild(facilityMeta('facility.phone', tr(item.phone)));
    facilityList.appendChild(card);
  });
}
function openFacility(key) {
  if (!facilityCategories[key]) return;
  clearShortcut();
  // Prevent a previously scheduled building popup from opening over this dialog.
  if (pendingArrival !== null) {
    clearTimeout(pendingArrival);
    pendingArrival = null;
    walkingCat.classList.remove('is-moving');
  }
  openFacilityKey = key;
  renderFacilityDialog(key);
  if (!facilityDialog.open) facilityDialog.showModal();
  facilityDialog.scrollTop = 0;
}
document.querySelectorAll('.facility-btn').forEach(button => {
  button.addEventListener('click', () => openFacility(button.dataset.facility));
});
document.querySelector('#close-facility-dialog').addEventListener('click', () => facilityDialog.close());
facilityDialog.addEventListener('click', event => {
  if (event.target === facilityDialog) facilityDialog.close();
});
facilityDialog.addEventListener('close', () => { openFacilityKey = null; });
onLanguageChange(() => { if (facilityDialog.open && openFacilityKey) renderFacilityDialog(openFacilityKey); });

// =====================================================================
// 5. 캠퍼스 지름길
// =====================================================================
// Campus shortcuts: percentage coordinates on the full, uncropped map.
const shortcutRoutes = [
  {
    "id": "n-easy",
    "buildingId": 7,
    "type": "easy",
    "walkSeconds": 150,
    "points": [
      [
        20.684,
        67.682
      ],
      [
        22.875,
        66.892
      ],
      [
        24.102,
        64.766
      ],
      [
        24.628,
        61.667
      ],
      [
        24.628,
        57.901
      ],
      [
        25.066,
        55.349
      ],
      [
        23.926,
        53.648
      ],
      [
        22.962,
        52.007
      ],
      [
        23.05,
        50.488
      ],
      [
        24.102,
        49.03
      ],
      [
        25.942,
        48.119
      ],
      [
        28.571,
        47.633
      ],
      [
        32.077,
        47.815
      ]
    ],
    "stops": [5]
  },
  {
    "id": "n-fast",
    "buildingId": 7,
    "type": "fast",
    "walkSeconds": 120,
    "points": [
      [
        21.781,
        66.694
      ],
      [
        23.633,
        65.41
      ],
      [
        24.25,
        63.332
      ],
      [
        23.986,
        61.742
      ],
      [
        22.31,
        61.009
      ],
      [
        20.018,
        60.092
      ],
      [
        19.841,
        58.869
      ],
      [
        20.547,
        55.018
      ],
      [
        21.693,
        52.328
      ],
      [
        23.28,
        49.333
      ],
      [
        24.868,
        48.355
      ],
      [
        27.866,
        48.232
      ],
      [
        33.686,
        48.355
      ]
    ],
    "stops": []
  },
  {
    "id": "l-easy",
    "buildingId": 15,
    "type": "easy",
    "walkSeconds": 420,
    "points": [
      [
        21.574,
        66.994
      ],
      [
        22.989,
        65.829
      ],
      [
        23.077,
        62.274
      ],
      [
        23.342,
        58.596
      ],
      [
        23.784,
        55.899
      ],
      [
        23.431,
        54.612
      ],
      [
        22.546,
        53.08
      ],
      [
        22.812,
        51.241
      ],
      [
        23.077,
        49.28
      ],
      [
        23.607,
        48.422
      ],
      [
        26.614,
        48.238
      ],
      [
        30.858,
        48.299
      ],
      [
        35.013,
        48.606
      ],
      [
        36.782,
        48.973
      ],
      [
        36.782,
        50.199
      ],
      [
        37.577,
        50.138
      ],
      [
        37.931,
        47.564
      ],
      [
        38.373,
        43.273
      ],
      [
        38.638,
        39.166
      ],
      [
        39.434,
        35.611
      ],
      [
        40.141,
        32.302
      ],
      [
        40.141,
        30.095
      ],
      [
        40.672,
        28.869
      ],
      [
        41.998,
        28.563
      ],
      [
        46.773,
        28.685
      ],
      [
        50.928,
        28.93
      ],
      [
        54.996,
        29.421
      ],
      [
        58.886,
        29.789
      ],
      [
        62.157,
        29.789
      ],
      [
        62.334,
        28.501
      ]
    ],
    "stops": [4,15]
  },
  {
    "id": "l-fast",
    "buildingId": 15,
    "type": "fast",
    "walkSeconds": 240,
    "points": [
      [
        22.703,
        67.302
      ],
      [
        26.678,
        65.832
      ],
      [
        31.36,
        64.362
      ],
      [
        36.131,
        62.77
      ],
      [
        40.283,
        61.484
      ],
      [
        42.491,
        59.647
      ],
      [
        44.523,
        57.626
      ],
      [
        46.201,
        54.993
      ],
      [
        48.057,
        52.115
      ],
      [
        50.442,
        49.542
      ],
      [
        52.473,
        47.522
      ],
      [
        54.505,
        44.827
      ],
      [
        56.802,
        42.01
      ],
      [
        58.746,
        40.112
      ],
      [
        61.396,
        38.581
      ],
      [
        62.898,
        37.662
      ],
      [
        62.898,
        36.56
      ],
      [
        62.014,
        33.253
      ],
      [
        62.809,
        28.721
      ]
    ],
    "stops": []
  },
  {
    "id": "np-easy",
    "buildingId": 17,
    "type": "easy",
    "walkSeconds": 510,
    "points": [
      [
        21.15,
        66.869
      ],
      [
        23.628,
        66.01
      ],
      [
        24.513,
        64.538
      ],
      [
        24.69,
        61.716
      ],
      [
        24.425,
        57.421
      ],
      [
        24.336,
        54.906
      ],
      [
        22.92,
        53.127
      ],
      [
        21.947,
        51.471
      ],
      [
        22.035,
        49.876
      ],
      [
        23.54,
        48.833
      ],
      [
        26.372,
        48.219
      ],
      [
        29.646,
        48.219
      ],
      [
        34.071,
        48.403
      ],
      [
        36.814,
        48.587
      ],
      [
        37.611,
        49.385
      ],
      [
        37.522,
        50.55
      ],
      [
        38.319,
        50.55
      ],
      [
        38.673,
        48.342
      ],
      [
        38.407,
        45.643
      ],
      [
        38.584,
        42.698
      ],
      [
        38.673,
        39.262
      ],
      [
        39.735,
        36.87
      ],
      [
        40.265,
        33.189
      ],
      [
        40.619,
        30.367
      ],
      [
        41.593,
        28.895
      ],
      [
        42.92,
        28.404
      ],
      [
        47.345,
        28.404
      ],
      [
        52.212,
        28.711
      ],
      [
        57.522,
        29.263
      ],
      [
        61.504,
        29.876
      ],
      [
        66.726,
        30.122
      ],
      [
        72.212,
        30.306
      ],
      [
        74.071,
        29.631
      ],
      [
        74.425,
        28.281
      ],
      [
        74.248,
        26.993
      ],
      [
        73.186,
        26.134
      ],
      [
        71.327,
        25.152
      ],
      [
        70.531,
        24.232
      ],
      [
        70.619,
        21.41
      ],
      [
        69.912,
        20.92
      ],
      [
        68.496,
        20.613
      ]
    ],
    "stops": [5,15]
  },
  {
    "id": "np-fast",
    "buildingId": 17,
    "type": "fast",
    "walkSeconds": 330,
    "points": [
      [21.947, 67.176],
      [24.484, 66.755],
      [29.693, 65.185],
      [35.575, 63.439],
      [40.448, 61.52],
      [42.717, 59.077],
      [45.238, 55.587],
      [48.178, 51.515],
      [51.119, 48.025],
      [54.06, 45.116],
      [56.581, 42.789],
      [59.101, 40.463],
      [62.462, 38.717],
      [65.823, 37.089],
      [69.184, 35.518],
      [71.705, 33.191],
      [73.637, 30.574],
      [74.393, 27.956],
      [73.805, 26.095],
      [72.125, 24.466],
      [70.612, 23.012],
      [70.024, 21.558],
      [70.024, 20.86]
    ],
    "stops": []
  }
];

// Step guides shown while the cat walks a shortcut.
// Contract: keyed by shortcutRoutes[].id. Each step becomes current when the cat reaches point index `from`
// of that route; the first step starts at 0 and `from` values increase. `tip` appears on arrival.
// title / description / tip / diagram accept a string or L(ko, en, zh, ja).
// Steps that are identical across routes are defined once here and spread into each route.
const sharedGuideSteps = {
  rightSidewalk: {
    title: L('정문에서 오른쪽 인도로', 'Right sidewalk from the Main Gate', '从正门走右侧人行道', '正門から右側の歩道へ'),
    description: L(
      '정문으로 들어와 중앙도서관 방향으로 올라가요. 이때 차도를 왼쪽에 두고 오른쪽 인도를 따라 걸어요.',
      'Enter through the main gate and head up toward the Central Library. Keep the road on your left and walk along the right sidewalk.',
      '从正门进入，向中央图书馆方向往上走。让车道在左手边，沿右侧人行道走。',
      '正門から入り、中央図書館の方向へ上ります。車道を左手に見ながら右側の歩道を歩きます。'
    )
  },
  leftSidewalk: {
    title: L('학생미래인재관부터 왼쪽 인도로', 'Left sidewalk from the Sophie Barat Hall', '从索菲·巴拉馆起走左侧人行道', 'ソフィー・バラ館から左側の歩道へ'),
    description: L(
      '학생미래인재관이 보이면, 이곳부터는 차도 왼쪽 인도를 따라 올라가요.',
      'When you see the Sophie Barat Hall, continue up along the sidewalk on the left side of the road.',
      '看到索菲·巴拉馆后，从这里开始沿车道左侧的人行道往上走。',
      'ソフィー・バラ館が見えたら、ここからは車道の左側の歩道を上ります。'
    )
  },
  straightToLibrary: {
    title: L('중앙도서관까지 직진', 'Straight on to the Central Library', '直走到中央图书馆', '中央図書館まで直進'),
    description: L(
      '학생미래인재관을 지나 차도를 오른쪽에 두고 인도를 쭉 따라 올라가면 중앙도서관에 도착해요.',
      'Pass the Sophie Barat Hall and keep walking up the sidewalk with the road on your right to reach the Central Library.',
      '经过索菲·巴拉馆，让车道在右手边，沿人行道一直往上走就到中央图书馆。',
      'ソフィー・バラ館を過ぎ、車道を右手に見ながら歩道をまっすぐ上ると中央図書館に到着します。'
    )
  },
  kimElevatorTo4F: {
    title: L('정문에서 김수환관으로', 'Main Gate to Kim Sou-hwan Hall', '从正门到金寿焕馆', '正門からキム・スファン館へ'),
    description: L(
      '정문으로 들어와 김수환관(K관) 1층에서 엘리베이터를 타고 4층으로 올라가요.',
      'Enter through the main gate and take the elevator from the 1st floor of Kim Sou-hwan Hall (K) up to 4F.',
      '从正门进入，在金寿焕馆（K馆）1层乘电梯上到4层。',
      '正門から入り、キム・スファン館（K館）1階からエレベーターで4階へ上がります。'
    )
  },
  kimToMaria: {
    title: L('김수환관 4층에서 마리아관 1층으로', 'Kim Sou-hwan Hall 4F to Maria Hall 1F', '从金寿焕馆4层到玛利亚馆1层', 'キム・スファン館4階からマリア館1階へ'),
    description: L(
      '밖으로 나와 안드레아 기숙사 옆길을 따라 마리아관(M관) 1층으로 들어가요.',
      'Go outside and follow the path beside Andreas Dormitory into the 1st floor of Maria Hall (M).',
      '走到室外，沿安德烈宿舍旁的小路进入玛利亚馆（M馆）1层。',
      '外に出て、アンドレア寮横の道に沿ってマリア館（M館）1階に入ります。'
    )
  },
  mariaBridge: {
    title: L('마리아관 4층 연결통로', 'Maria Hall 4F connecting passageway', '玛利亚馆4层连廊', 'マリア館4階の連絡通路'),
    description: L(
      '마리아관 1층에서 엘리베이터를 타고 4층으로 올라가요. 연결통로를 건너면 니콜스관(N관) 4층이에요.',
      'Take the elevator from the 1st floor of Maria Hall to 4F. Cross the connecting passageway to reach 4F of Nicholls Hall (N).',
      '在玛利亚馆1层乘电梯上到4层。穿过连廊就是尼科尔斯馆（N馆）4层。',
      'マリア館1階からエレベーターで4階へ上がります。連絡通路を渡るとニコルス館（N館）4階です。'
    )
  },
  nichollsCorridor: {
    title: L('니콜스관 4층 복도 끝으로', 'To the end of the Nicholls Hall 4F corridor', '走到尼科尔斯馆4层走廊尽头', 'ニコルス館4階の廊下の奥へ'),
    description: L(
      '카페 하랑 쪽 홀에서 N430과 N439 사이 복도로 들어가요. 그대로 직진해 N421과 N431 사이 출구로 나가요.',
      'From the hall near café harang, enter the corridor between N430 and N439. Go straight and exit between N421 and N431.',
      '从 café harang 一侧的大厅进入 N430 和 N439 之间的走廊。一直直走，从 N421 和 N431 之间的出口出去。',
      'café harang 側のホールから N430 と N439 の間の廊下に入ります。そのまま直進し、N421 と N431 の間の出口から出ます。'
    )
  }
};
const guideTitles = {
  gateToKim: L('정문에서 김수환관으로', 'Main Gate to Kim Sou-hwan Hall', '从正门到金寿焕馆', '正門からキム・スファン館へ'),
  rampRight: L('경사로를 올라 우회전', 'Up the ramp, then turn right', '走上坡道后右转', 'スロープを上って右折'),
  libraryToPharmacy: L('중앙도서관 옆길로 약학관까지', 'Along the library to the Pharmacy Hall', '沿中央图书馆旁小路到药学馆', '中央図書館横の道から薬学館へ')
};
const shortcutGuides = {
  "n-easy": {
    tip: L(
      '계단을 이용하지 않고\n엘리베이터와 외부 도로를 따라 이동하는 편한 길이에요!',
      'An easy route with no stairs —\njust elevators and outdoor paths!',
      '不走楼梯，\n乘电梯并沿室外道路前行的轻松路线！',
      '階段を使わず、\nエレベーターと屋外の道を進むらくな道です！'
    ),
    steps: [
      { from: 0, title: guideTitles.gateToKim, description: L(
        '정문으로 들어와 김수환관(K관) 1층으로 이동해요.',
        'Enter through the main gate and go to the 1st floor of Kim Sou-hwan Hall (K).',
        '从正门进入，前往金寿焕馆（K馆）1层。',
        '正門から入り、キム・スファン館（K館）1階へ向かいます。'
      ), diagram: "./assets/shortcuts/guide/n-easy-1.webp" },
      { from: 5, title: L('엘리베이터로 4층까지', 'Take the elevator to 4F', '乘电梯到4层', 'エレベーターで4階へ'), description: L(
        '김수환관 1층에서 엘리베이터를 타고 4층에서 내려요.',
        'From the 1st floor of Kim Sou-hwan Hall, take the elevator and get off at 4F.',
        '在金寿焕馆1层乘电梯，在4层下。',
        'キム・スファン館1階でエレベーターに乗り、4階で降ります。'
      ), diagram: "./assets/shortcuts/guide/n-easy-2.webp" },
      { from: 6, title: L('외부 길을 따라 니콜스관으로', 'Follow the outdoor path to Nicholls Hall', '沿室外道路前往尼科尔斯馆', '屋外の道を通ってニコルス館へ'), description: L(
        '김수환관 4층에서 밖으로 나와 표시된 길을 따라 니콜스관(N관)으로 이동해요.',
        'Exit Kim Sou-hwan Hall on 4F and follow the marked path to Nicholls Hall (N).',
        '从金寿焕馆4层出来，沿标示的路线前往尼科尔斯馆（N馆）。',
        'キム・スファン館4階から外に出て、表示された道に沿ってニコルス館（N館）へ向かいます。'
      ), diagram: "./assets/shortcuts/guide/n-easy-3.webp" }
    ]
  },
  "n-fast": {
    tip: L(
      '신데렐라 계단을 다 오르면\n안드레아 기숙사와 니콜스관 사이 길로 가요!',
      'Once you reach the top of the Cinderella Stairs,\ntake the path between Andreas Dormitory and Nicholls Hall!',
      '爬完灰姑娘阶梯后，\n走安德烈宿舍和尼科尔斯馆之间的路！',
      'シンデレラ階段を上りきったら、\nアンドレア寮とニコルス館の間の道へ！'
    ),
    steps: [
      { from: 0, title: guideTitles.gateToKim, description: L(
        '정문으로 들어와 김수환관(K관)을 향해 걸어가요. 건물 중간에 있는 신데렐라 계단 쪽으로 가요.',
        'Enter through the main gate and walk toward Kim Sou-hwan Hall (K). Head for the Cinderella Stairs in the middle of the building.',
        '从正门进入，朝金寿焕馆（K馆）走。前往建筑中间的灰姑娘阶梯。',
        '正門から入り、キム・スファン館（K館）に向かって歩きます。建物の中ほどにあるシンデレラ階段へ向かいます。'
      ), diagram: "./assets/shortcuts/guide/n-fast-1.webp" },
      { from: 5, title: L('신데렐라 계단 오르기', 'Climb the Cinderella Stairs', '登上灰姑娘阶梯', 'シンデレラ階段を上る'), description: L(
        '김수환관 중간의 신데렐라 계단을 끝까지 올라가요. 계단 위에서 안드레아 기숙사 옆길로 이어져요.',
        'Climb the Cinderella Stairs in the middle of Kim Sou-hwan Hall all the way up. At the top, it connects to the path beside Andreas Dormitory.',
        '沿金寿焕馆中间的灰姑娘阶梯一直走到顶。台阶上方连接安德烈宿舍旁的小路。',
        'キム・スファン館の中ほどにあるシンデレラ階段を最後まで上ります。階段の上はアンドレア寮横の道につながっています。'
      ), diagram: "./assets/shortcuts/guide/n-fast-2.webp" },
      { from: 7, title: L('기숙사 옆길로 니콜스관까지', 'Along the dormitory to Nicholls Hall', '沿宿舍旁小路到尼科尔斯馆', '寮の横の道からニコルス館へ'), description: L(
        '안드레아 기숙사를 오른쪽에 두고 걸어요. 기숙사 모퉁이에서 오른쪽으로 돌아 두 건물 사이 길을 따라가요. 왼쪽으로 꺾으면 니콜스관에 도착해요.',
        "Walk with Andreas Dormitory on your right. Turn right at the dormitory's corner and follow the path between the two buildings. Turn left and you'll reach Nicholls Hall.",
        '让安德烈宿舍在右手边继续走。在宿舍拐角处右转，沿两栋楼之间的路走。向左转即可到达尼科尔斯馆。',
        'アンドレア寮を右手に見ながら歩きます。寮の角を右に曲がり、2つの建物の間の道を進みます。左に曲がるとニコルス館に到着します。'
      ), diagram: "./assets/shortcuts/guide/n-fast-3.webp" }
    ]
  },
  "l-easy": {
    tip: L(
      '김수환관과 마리아관에서 한 번씩,\n엘리베이터를 두 번 타는 길이에요!',
      "You'll ride the elevator twice —\nonce in Kim Sou-hwan Hall and once in Maria Hall!",
      '在金寿焕馆和玛利亚馆各乘一次，\n共乘两次电梯的路线！',
      'キム・スファン館とマリア館で1回ずつ、\nエレベーターに2回乗る道です！'
    ),
    steps: [
      { from: 0, ...sharedGuideSteps.kimElevatorTo4F, diagram: "./assets/shortcuts/guide/l-easy-1.webp" },
      { from: 4, ...sharedGuideSteps.kimToMaria, diagram: "./assets/shortcuts/guide/l-easy-2.webp" },
      { from: 15, ...sharedGuideSteps.mariaBridge, diagram: "./assets/shortcuts/guide/l-easy-3.webp" },
      { from: 16, ...sharedGuideSteps.nichollsCorridor, diagram: "./assets/shortcuts/guide/l-easy-4.webp" },
      { from: 18, title: guideTitles.rampRight, description: L(
        '다솔관과 학생미래인재관 사이의 경사로를 올라가요. 경사로 끝에서 오른쪽으로 꺾어 쭉 가면 도서관이에요.',
        'Go up the ramp between Dasol Hall and the Sophie Barat Hall. Turn right at the top and keep going to reach the library.',
        '沿达索尔馆和索菲·巴拉馆之间的坡道上行。在坡道尽头右转，一直走就是图书馆。',
        'ダソル館とソフィー・バラ館の間のスロープを上ります。スロープの先で右に曲がり、まっすぐ進むと図書館です。'
      ), diagram: "./assets/shortcuts/guide/l-easy-5.webp" }
    ]
  },
  "l-fast": {
    tip: L(
      '정문에서는 오른쪽 인도로,\n학생미래인재관부터는 왼쪽 인도로 걸어요!',
      'Use the right sidewalk from the main gate,\nthen the left sidewalk from the Sophie Barat Hall!',
      '从正门走右侧人行道，\n到索菲·巴拉馆后改走左侧人行道！',
      '正門からは右側の歩道を、\nソフィー・バラ館からは左側の歩道を歩きます！'
    ),
    steps: [
      { from: 0, ...sharedGuideSteps.rightSidewalk, diagram: "./assets/shortcuts/guide/l-fast-1.webp" },
      { from: 10, ...sharedGuideSteps.leftSidewalk, diagram: "./assets/shortcuts/guide/l-fast-2.webp" },
      { from: 14, ...sharedGuideSteps.straightToLibrary, diagram: "./assets/shortcuts/guide/l-fast-3.webp" }
    ]
  },
  "np-easy": {
    tip: L(
      '중앙도서관이 보이면 조금 더 걸어가요.\n도서관 오른편 사이길이 약학관으로 이어져요!',
      "When you see the Central Library, keep going a little further.\nThe path on the library's right side leads to the Pharmacy Hall!",
      '看到中央图书馆后再往前走一点。\n图书馆右侧的小路通往药学馆！',
      '中央図書館が見えたら、もう少し歩きます。\n図書館の右側の小道が薬学館につながっています！'
    ),
    steps: [
      { from: 0, ...sharedGuideSteps.kimElevatorTo4F, diagram: "./assets/shortcuts/guide/np-easy-1.webp" },
      { from: 5, ...sharedGuideSteps.kimToMaria, diagram: "./assets/shortcuts/guide/np-easy-2.webp" },
      { from: 15, ...sharedGuideSteps.mariaBridge, diagram: "./assets/shortcuts/guide/np-easy-3.webp" },
      { from: 18, ...sharedGuideSteps.nichollsCorridor, diagram: "./assets/shortcuts/guide/np-easy-4.webp" },
      { from: 20, title: guideTitles.rampRight, description: L(
        '다솔관과 학생미래인재관 사이의 경사로를 올라가요. 경사로 끝에서 오른쪽으로 꺾어 중앙도서관 쪽으로 가요.',
        'Go up the ramp between Dasol Hall and the Sophie Barat Hall. Turn right at the top and head toward the Central Library.',
        '沿达索尔馆和索菲·巴拉馆之间的坡道上行。在坡道尽头右转，朝中央图书馆方向走。',
        'ダソル館とソフィー・バラ館の間のスロープを上ります。スロープの先で右に曲がり、中央図書館の方へ向かいます。'
      ), diagram: "./assets/shortcuts/guide/np-easy-5.webp" },
      { from: 28, title: guideTitles.libraryToPharmacy, description: L(
        '중앙도서관 앞을 지나 건물 오른편 사이길을 따라가요. 주차장(P) 옆을 지나면 약학관에 도착해요.',
        'Pass in front of the Central Library and follow the path on the right side of the building. Pass the parking lot (P) to reach the Pharmacy Hall.',
        '经过中央图书馆前，沿建筑右侧的小路走。经过停车场（P）旁即可到达药学馆。',
        '中央図書館の前を通り、建物右側の小道を進みます。駐車場（P）の横を通ると薬学館に到着します。'
      ), diagram: "./assets/shortcuts/guide/np-easy-6.webp" }
    ]
  },
  "np-fast": {
    tip: L(
      '정문에서는 오른쪽 인도로, 학생미래인재관부터는 왼쪽 인도로 걸어요!\n중앙도서관을 지나 오른편 사이길로 들어가면 약학관에 도착해요!',
      'Use the right sidewalk from the main gate, then the left sidewalk from the Sophie Barat Hall!\nPast the Central Library, take the path on the right to reach the Pharmacy Hall!',
      '从正门走右侧人行道，到索菲·巴拉馆后改走左侧人行道！\n经过中央图书馆后走进右侧小路，即可到达药学馆！',
      '正門からは右側の歩道を、ソフィー・バラ館からは左側の歩道を歩きます！\n中央図書館を過ぎて右側の小道に入ると薬学館に到着します！'
    ),
    steps: [
      { from: 0, ...sharedGuideSteps.rightSidewalk, diagram: "./assets/shortcuts/guide/l-fast-1.webp" },
      { from: 8, ...sharedGuideSteps.leftSidewalk, diagram: "./assets/shortcuts/guide/l-fast-2.webp" },
      { from: 11, ...sharedGuideSteps.straightToLibrary, diagram: "./assets/shortcuts/guide/l-fast-3.webp" },
      { from: 13, title: guideTitles.libraryToPharmacy, description: L(
        '중앙도서관 앞을 지나 오른편 사이길로 들어가요. 도서관을 왼쪽에 두고 주차장 옆길을 따라가면 약학관이에요.',
        'Pass in front of the Central Library and turn into the path on the right. Keep the library on your left and follow the path beside the parking lot to reach the Pharmacy Hall.',
        '经过中央图书馆前，进入右侧的小路。让图书馆在左手边，沿停车场旁的小路走就是药学馆。',
        '中央図書館の前を通り、右側の小道に入ります。図書館を左手に見ながら駐車場横の道を進むと薬学館です。'
      ), diagram: "./assets/shortcuts/guide/np-fast-6.webp" }
    ]
  }
};
const shortcutGuideRoot = document.querySelector('#shortcut-guide');
const shortcutGuideSteps = document.querySelector('#shortcut-guide-steps');
const shortcutGuideCount = document.querySelector('#shortcut-guide-count');
const shortcutGuideTitle = document.querySelector('#shortcut-guide-title');
const shortcutGuideDesc = document.querySelector('#shortcut-guide-desc');
const shortcutGuideDiagram = document.querySelector('#shortcut-guide-diagram');
const shortcutGuideTip = document.querySelector('#shortcut-guide-tip');
const shortcutGuideTipText = document.querySelector('#shortcut-guide-tip-text');
const shortcutGuideToggle = document.querySelector('#shortcut-guide-toggle');
let activeGuide = null, guideReached = -1, guideShown = -1;
function guideStepAt(pointIndex) { let k = 0; activeGuide.steps.forEach((s, i) => { if (s.from <= pointIndex) k = i; }); return k; }
function showGuideStep(i) {
  const step = activeGuide.steps[i], total = activeGuide.steps.length;
  guideShown = i;
  shortcutGuideCount.textContent = t('guide.count', { current: pad2(i + 1), total: pad2(total) });
  shortcutGuideTitle.textContent = tr(step.title);
  shortcutGuideDesc.textContent = tr(step.description);
  setLocalizedImage(shortcutGuideDiagram, step.diagram, 'guide');
  shortcutGuideDiagram.alt = t('guide.diagramAlt', { title: tr(step.title) });
  shortcutGuideSteps.querySelectorAll('button').forEach((b, n) => {
    b.classList.toggle('is-done', n <= guideReached);
    if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
}
function setGuideExpanded(open) {
  shortcutGuideToggle.setAttribute('aria-expanded', String(open));
  shortcutGuideToggle.textContent = open ? t('shortcut.hideGuide') : t('shortcut.showGuide');
  shortcutGuideRoot.classList.toggle('is-collapsed', !open);
}
function reachGuidePoint(pointIndex) {
  if (!activeGuide) return;
  const k = guideStepAt(pointIndex);
  if (k !== guideReached) { guideReached = k; showGuideStep(k); }
}
function renderGuideDotLabels() {
  shortcutGuideSteps.querySelectorAll('button').forEach((b, i) => {
    b.setAttribute('aria-label', t('guide.dotAria', { n: i + 1, title: tr(activeGuide.steps[i].title) }));
  });
}
function startGuide(route) {
  activeGuide = shortcutGuides[route.id] || null;
  guideReached = -1; guideShown = -1;
  shortcutGuideRoot.hidden = !activeGuide;
  shortcutGuideToggle.hidden = !activeGuide;
  shortcutGuideTip.hidden = true;
  if (!activeGuide) return;
  setGuideExpanded(true);
  shortcutGuideSteps.replaceChildren(...activeGuide.steps.map((s, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'shortcut-guide-dot'; b.textContent = String(i + 1);
    b.addEventListener('click', () => showGuideStep(i));
    li.append(b); return li;
  }));
  renderGuideDotLabels();
  shortcutGuideTipText.textContent = tr(activeGuide.tip);
  reachGuidePoint(0);
}
function finishGuide() {
  if (!activeGuide) return;
  guideReached = activeGuide.steps.length - 1;
  shortcutGuideSteps.querySelectorAll('button').forEach(b => b.classList.add('is-done'));
  shortcutGuideTip.hidden = false;
}
function clearGuide() {
  activeGuide = null; guideReached = -1; guideShown = -1;
  shortcutGuideRoot.hidden = true; shortcutGuideToggle.hidden = true;
  shortcutGuideSteps.replaceChildren(); shortcutGuideDiagram.removeAttribute('src');
}
// Re-render the visible guide in the new language without restarting the walk.
function refreshGuideTexts() {
  if (!activeGuide) return;
  renderGuideDotLabels();
  if (guideShown >= 0) showGuideStep(guideShown);
  shortcutGuideTipText.textContent = tr(activeGuide.tip);
  setGuideExpanded(shortcutGuideToggle.getAttribute('aria-expanded') === 'true');
}
bindLocalizedFallback(shortcutGuideDiagram);
shortcutGuideToggle.addEventListener('click', () => setGuideExpanded(shortcutGuideToggle.getAttribute('aria-expanded') !== 'true'));
// Boundary check between route geometry and guide data: warns during development if they drift apart.
shortcutRoutes.forEach(r => {
  const g = shortcutGuides[r.id];
  if (!g) { console.warn(`[지름길 안내] ${r.id}: 단계 데이터가 없어요.`); return; }
  g.steps.forEach((s, i) => {
    const prev = i ? g.steps[i - 1].from : -1;
    if (!Number.isInteger(s.from) || s.from <= prev || s.from >= r.points.length - 1 || (i === 0 && s.from !== 0))
      console.warn(`[지름길 안내] ${r.id} ${i + 1}단계: from(${s.from})이 경로 지점 순서·범위와 맞지 않아요.`);
  });
});
const shortcutDialog = document.querySelector('#shortcut-dialog');
const shortcutLayer = document.querySelector('#shortcut-layer');
const shortcutLine = document.querySelector('#shortcut-line');
const shortcutMarkers = document.querySelector('#shortcut-markers');
const shortcutNote = document.querySelector('#shortcut-note');
const shortcutSummary = document.querySelector('#shortcut-summary');
const shortcutStatus = document.querySelector('#shortcut-status');
const shortcutCurrent = document.querySelector('#shortcut-current');
const shortcutStage = document.querySelector('#map-stage');
const SHORTCUT_TYPES = new Set(['fast', 'easy']);
const shortcutTypeLabel = type => t(`shortcut.type.${type}`);
// Contract: shortcutRoutes[].walkSeconds = measured walking time from the main gate, in seconds.
// Display text is always derived from it in the current language, so list and panel never disagree.
function formatWalkTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  const min = Math.floor(seconds / 60), sec = Math.round(seconds % 60);
  return sec ? t('shortcut.walkMinSec', { min, sec }) : t('shortcut.walkMin', { min });
}
shortcutRoutes.forEach(r => {
  if (!(Number.isFinite(r.walkSeconds) && r.walkSeconds > 0)) console.warn(`[지름길 안내] ${r.id}: walkSeconds(소요 시간)가 없거나 올바르지 않아요.`);
});
// Shortcut walking pace: milliseconds per 1% of map distance. Larger = slower cat.
const SHORTCUT_MS_PER_MAP_PERCENT = 130;
let activeShortcut = null, shortcutFrame = 0, shortcutArrived = false;
const shortcutOutline = document.querySelector('#shortcut-outline');
const shortcutCatImage = walkingCat.querySelector('img');
const originalCatSrc = shortcutCatImage.getAttribute('src');
// Map sprites share campus-cat_left.png's canvas, head size and feet baseline, so .walking-cat sizing applies unchanged.
const shortcutMascots = {fast:'./assets/shortcuts/fast-cat-map.webp',easy:'./assets/shortcuts/easy-cat-map.webp'};
function setShortcutCat(x,y) {
  walkingCat.classList.toggle('facing-right', x > catPosition.x || (x === catPosition.x && walkingCat.classList.contains('facing-right')));
  walkingCat.style.left = `${x}%`; walkingCat.style.top = `${y}%`;
  catPosition = {x,y};
}
function shortcutDestinationName(route) {
  const b = buildings.find(x => x.id === route.buildingId);
  return tr(b.alias || b.name);
}
// Headline + status of the floating panel; called on start, on arrival and on language change.
function renderShortcutHeadline() {
  if (!activeShortcut) return;
  const name = shortcutDestinationName(activeShortcut);
  const walkTime = formatWalkTime(activeShortcut.walkSeconds);
  const type = walkTime ? `${shortcutTypeLabel(activeShortcut.type)} · ${walkTime}` : shortcutTypeLabel(activeShortcut.type);
  shortcutCurrent.textContent = t('shortcut.current', { name, type });
  shortcutStatus.textContent = shortcutArrived ? t('shortcut.arrived', { name }) : t('shortcut.walking');
  if (!shortcutNote.hidden) shortcutNote.textContent = t('shortcut.elevator');
}
function clearShortcut() {
  if (!activeShortcut) return;
  cancelAnimationFrame(shortcutFrame); shortcutFrame = 0;
  activeShortcut = null; shortcutArrived = false;
  walkingCat.classList.remove('shortcut-walking','is-moving','shortcut-mascot-active');
  shortcutCatImage.src=originalCatSrc; shortcutOutline.removeAttribute('points');
  shortcutLine.removeAttribute('points'); shortcutMarkers.replaceChildren();
  shortcutNote.hidden = true; shortcutSummary.hidden = true;
  clearGuide();
}
function playShortcut(route) {
  clearShortcut();
  if (pendingArrival !== null) { clearTimeout(pendingArrival); pendingArrival = null; }
  activeShortcut = route; shortcutArrived = false;
  if (shortcutDialog.open) shortcutDialog.close();
  shortcutSummary.hidden=false;
  shortcutSummary.dataset.type=route.type;
  startGuide(route);
  renderShortcutHeadline();
  shortcutLayer.dataset.type=route.type;
  shortcutMarkers.dataset.type=route.type;
  shortcutNote.dataset.type=route.type;
  shortcutLine.setAttribute('points',route.points.map(p=>p.join(',')).join(' '));
  shortcutOutline.setAttribute('points',shortcutLine.getAttribute('points'));
  // Endpoints live in HTML (not the stretched SVG) so they stay true circles.
  [route.points[0],route.points.at(-1)].forEach(([x,y])=>{const dot=document.createElement('span');dot.className='shortcut-endpoint';dot.style.left=`${x}%`;dot.style.top=`${y}%`;shortcutMarkers.append(dot);});
  shortcutCatImage.src=shortcutMascots[route.type];
  walkingCat.classList.add('shortcut-mascot-active');
  walkingCat.classList.add('shortcut-walking');
  setShortcutCat(...route.points[0]);
  shortcutStage.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
  function finish(){walkingCat.classList.remove('is-moving');shortcutNote.hidden=true;finishGuide();shortcutArrived=true;renderShortcutHeadline();shortcutFrame=0;}
  if(reduceMotion.matches){setShortcutCat(...route.points.at(-1));finish();return;}
  walkingCat.classList.add('is-moving');
  const pts=route.points, rect=shortcutStage.getBoundingClientRect();
  const ratio=rect.height/Math.max(1,rect.width);
  let segment=0,start=null,pauseUntil=0;
  function tick(now){
    if(activeShortcut!==route)return;
    if(now<pauseUntil){shortcutFrame=requestAnimationFrame(tick);return;}
    if(start===null){start=now;shortcutNote.hidden=true;walkingCat.classList.add('is-moving');}
    const a=pts[segment],b=pts[segment+1];
    const duration=Math.max(40,Math.hypot(b[0]-a[0],(b[1]-a[1])*ratio)*SHORTCUT_MS_PER_MAP_PERCENT);
    const f=Math.min(1,(now-start)/duration);
    setShortcutCat(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);
    if(f===1){segment++;start=null;reachGuidePoint(segment);if(segment===pts.length-1){finish();return;}
      if(route.stops.includes(segment)){pauseUntil=now+1000;walkingCat.classList.remove('is-moving');shortcutNote.textContent=t('shortcut.elevator');shortcutNote.style.left=`${b[0]}%`;shortcutNote.style.top=`${b[1]}%`;shortcutNote.hidden=false;}
    }
    shortcutFrame=requestAnimationFrame(tick);
  }
  shortcutFrame=requestAnimationFrame(tick);
}
// The card picks the route type; the dialog lists every destination that has a route of that type.
const shortcutList=document.querySelector('#shortcut-list');
const shortcutTitle=document.querySelector('#shortcut-title');
let shortcutDialogType = null;
function renderShortcutList(type){
  shortcutList.replaceChildren();
  shortcutList.dataset.type=type;
  shortcutRoutes.filter(r=>r.type===type).forEach(r=>{
    const b=buildings.find(b=>b.id===r.buildingId);
    const btn=document.createElement('button');btn.type='button';btn.className='shortcut-destination';
    const label=document.createElement('span');
    const name=document.createElement('strong');name.textContent=tr(b.alias||b.name);
    const sub=document.createElement('small');sub.textContent=t('shortcut.destSub',{id:b.id,name:tr(b.name)});
    label.append(name,sub);
    const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent='›';
    const walkTime=formatWalkTime(r.walkSeconds);
    if(walkTime){const time=document.createElement('span');time.className='shortcut-time';time.textContent=walkTime;btn.append(label,time,arrow);}
    else btn.append(label,arrow);
    btn.addEventListener('click',()=>playShortcut(r));
    shortcutList.appendChild(btn);
  });
}
function renderShortcutDialog(type){
  shortcutTitle.textContent=t('shortcut.dialogTitle',{type:shortcutTypeLabel(type)});
  renderShortcutList(type);
}
function openShortcutDialog(type){
  if(!SHORTCUT_TYPES.has(type))return;
  clearShortcut();
  if(pendingArrival!==null){clearTimeout(pendingArrival);pendingArrival=null;walkingCat.classList.remove('is-moving');}
  shortcutDialogType=type;
  renderShortcutDialog(type);
  shortcutDialog.showModal();
}
document.querySelectorAll('[data-shortcut-type]').forEach(btn=>btn.addEventListener('click',()=>openShortcutDialog(btn.dataset.shortcutType)));
document.querySelector('#shortcut-close').addEventListener('click',()=>shortcutDialog.close());
shortcutDialog.addEventListener('click',e=>{if(e.target===shortcutDialog)shortcutDialog.close();});
shortcutDialog.addEventListener('close',()=>{shortcutDialogType=null;});
document.querySelector('#shortcut-replay').addEventListener('click',()=>{if(activeShortcut)playShortcut(activeShortcut);});
document.querySelector('#shortcut-clear').addEventListener('click',clearShortcut);
// The floating route panel stays usable while the header is active, so it must follow language changes live.
onLanguageChange(() => {
  renderShortcutHeadline();
  refreshGuideTexts();
  if (shortcutDialog.open && shortcutDialogType) renderShortcutDialog(shortcutDialogType);
});

// =====================================================================
// 6. 이용 안내 투어
// =====================================================================
// Campus onboarding: reuse the existing building dialog for the floor example.
(() => {
  const root = document.querySelector('#campus-tour');
  const help = document.querySelector('#tour-help');
  const spot = document.querySelector('#tour-spotlight');
  const card = document.querySelector('#tour-card');
  const next = document.querySelector('#tour-next');
  const prev = document.querySelector('#tour-prev');
  const skip = document.querySelector('#tour-skip');
  const close = document.querySelector('#tour-close');
  const key = 'campusTourCompleted';
  // Text for each step lives in I18N under tour.<key>.title / tour.<key>.text.
  const steps = [
    { key:'welcome' },
    { key:'map', target:'.map-hotspot:not(:disabled)' },
    { key:'floor', target:'#floor-tabs', demo:true },
    { key:'facility', target:'.facility-menu' },
    { key:'shortcut', target:'#shortcut-card' },
    { key:'search', target:'.search-field' },
    { key:'list', target:'.directory-item:not(:disabled)' }
  ];
  let index = -1, demoOpen = false, oldFocus = null, oldOverflow = '', locked = [], frame = 0;
  function unlock() { locked.forEach(el => { el.inert = false; }); locked = []; }
  function lock(elements) { elements.forEach(el => { if (el && !el.inert) { el.inert = true; locked.push(el); } }); }
  function leaveDemo() {
    if (!demoOpen) return;
    document.body.appendChild(root);
    demoOpen = false;
    if (dialog.open) dialog.close();
  }
  function position() {
    if (index < 0) return;
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    const target = document.querySelector(steps[index].target || '#page-title');
    const r = target?.getBoundingClientRect();
    const base = root.getBoundingClientRect();
    const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
    const x = r ? clamp(r.left-base.left-6,0,w) : w/2;
    const y = r ? clamp(r.top-base.top-6,0,h) : h/2;
    const right = r ? clamp(r.right-base.left+6,0,w) : x;
    const bottom = r ? clamp(r.bottom-base.top+6,0,h) : y;
    const visible = index !== 0 && r && right>x && bottom>y;
    Object.assign(spot.style,{left:`${visible?x:w/2}px`,top:`${visible?y:h/2}px`,width:`${visible?right-x:0}px`,height:`${visible?bottom-y:0}px`,borderWidth:visible?'2px':'0'});
    const cw=card.offsetWidth,ch=card.offsetHeight;
    let left=(w-cw)/2, top=(h-ch)/2;
    if (visible) {
      left=clamp((x+right-cw)/2,12,w-cw-12);
      if (h-bottom >= ch+20) top=bottom+12;
      else if (y >= ch+20) top=y-ch-12;
      else if (w-right >= cw+20) {left=right+12;top=clamp(y,12,h-ch-12);}
      else if (x >= cw+20) {left=x-cw-12;top=clamp(y,12,h-ch-12);}
      else top=(y > h-bottom)?12:h-ch-12;
    }
    card.style.left=`${clamp(left,12,w-cw-12)}px`;
    card.style.top=`${clamp(top,12,h-ch-12)}px`;
  }
  function schedulePosition() { cancelAnimationFrame(frame); frame=requestAnimationFrame(position); }
  function renderTourTexts() {
    const step=steps[index];
    document.querySelector('#tour-title').textContent=t(`tour.${step.key}.title`);
    document.querySelector('#tour-description').textContent=t(`tour.${step.key}.text`);
    document.querySelector('#tour-count').textContent=`${index+1} / ${steps.length}`;
    next.textContent=index===steps.length-1?t('tour.done'):t('tour.next');
  }
  function show(i) {
    unlock(); leaveDemo(); index=i;
    const step=steps[i];
    if(step.demo) {
      const example=buildings.find(b=>!b.nonInteractive && b.plans['1F']);
      if(example) { openBuilding(example); demoOpen=true; dialog.appendChild(root); lock([...dialog.children].filter(el=>el!==root)); }
    }
    if(!demoOpen) lock([document.querySelector('.site-header'),document.querySelector('.page-shell')]);
    root.hidden=false;
    renderTourTexts();
    document.querySelector('#tour-progress').replaceChildren(...steps.map((_,n)=>{const el=document.createElement('span');if(n<=i)el.className='current';return el;}));
    prev.hidden=i===0;
    const target=document.querySelector(step.target||'.intro');
    target?.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    position(); schedulePosition(); next.focus({preventScroll:true});
  }
  function start() {
    if(index>=0 || dialog.open || facilityDialog.open || shortcutDialog.open) return;
    clearShortcut();
    if(pendingArrival!==null) {clearTimeout(pendingArrival);pendingArrival=null;walkingCat.classList.remove('is-moving');}
    oldFocus=document.activeElement;oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    show(0);
  }
  function finish() {
    if(index<0)return;
    index=-1;root.hidden=true;cancelAnimationFrame(frame);unlock();leaveDemo();document.body.style.overflow=oldOverflow;
    try{localStorage.setItem(key,'true');}catch{}
    if(oldFocus===help) help.focus(); else {window.scrollTo(0,0);help.focus({preventScroll:true});}
  }
  help.addEventListener('click',start);
  next.addEventListener('click',()=>index===steps.length-1?finish():show(index+1));
  prev.addEventListener('click',()=>{if(index>0)show(index-1);});
  skip.addEventListener('click',finish);close.addEventListener('click',finish);
  document.addEventListener('keydown',e=>{
    if(index<0)return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish();}
    if(e.key==='Tab'){
      const buttons=[close,skip,prev,next].filter(b=>!b.hidden);
      const n=buttons.indexOf(document.activeElement);
      if(n<0||(e.shiftKey&&n===0)||(!e.shiftKey&&n===buttons.length-1)){e.preventDefault();buttons[e.shiftKey?buttons.length-1:0].focus();}
    }
  },true);
  dialog.addEventListener('cancel',e=>{if(index>=0&&demoOpen){e.preventDefault();finish();}});
  window.addEventListener('resize',schedulePosition);
  window.addEventListener('scroll',schedulePosition,true);
  window.visualViewport?.addEventListener('resize',schedulePosition);
  const map=document.querySelector('.campus-map');
  map.addEventListener('load',schedulePosition);
  // The tour locks the header, so this only guards against programmatic language changes mid-tour.
  onLanguageChange(()=>{if(index>=0){renderTourTexts();schedulePosition();}});
  function autoStart(){let seen=false;try{seen=localStorage.getItem(key)==='true';}catch{}if(!seen)start();}
  // First visit: language gate → tour. The tour waits for both the page images and a settled language.
  const pageLoaded=document.readyState==='complete'?Promise.resolve():new Promise(r=>window.addEventListener('load',r,{once:true}));
  Promise.all([pageLoaded,languageSettled]).then(autoStart);
})();

// =====================================================================
// 7. 언어 전환 연결 — every module above has registered its listener, so apply the language last.
// =====================================================================
document.querySelector('#lang-select').addEventListener('change', event => setLanguage(event.target.value));
setLanguage(detectInitialLang(), { persist: false });

// =====================================================================
// 8. 첫 방문 언어 선택 — shown only without an explicit language; the choice goes through setLanguage.
// =====================================================================
(() => {
  const gate = document.querySelector('#lang-gate');
  if (!gate) { resolveLanguageSettled(currentLang); return; }
  const options = [...gate.querySelectorAll('button[value]')];
  // Boundary check: the gate's buttons and SUPPORTED_LANGS must list the same languages.
  const values = options.map(b => b.value);
  if (values.length !== SUPPORTED_LANGS.length || !SUPPORTED_LANGS.every(lang => values.includes(lang)))
    console.warn('[언어 선택] 선택 버튼과 SUPPORTED_LANGS가 일치하지 않아요.');
  if (hasExplicitLang()) { resolveLanguageSettled(currentLang); return; }
  gate.addEventListener('close', () => {
    // A button closes the form with its value; Escape closes with none, which keeps the suggested language.
    setLanguage(SUPPORTED_LANGS.includes(gate.returnValue) ? gate.returnValue : currentLang);
    resolveLanguageSettled(currentLang);
  }, { once: true });
  // The browser-language guess is only highlighted, never applied as a choice.
  options.forEach(b => b.classList.toggle('is-suggested', b.value === currentLang));
  gate.showModal();
  options.find(b => b.value === currentLang)?.focus();
})();
