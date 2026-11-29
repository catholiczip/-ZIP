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

const facultyFloorInfo = {
  "1F": ["특수교육과", "교육대학원"],
  "2F": ["프랑스어문화학과", "교직과", "일어일본문화전공"],
  "3F": ["사회복지학전공", "심리학전공"],
  "4F": ["심리학전공", "사회학전공"],
  "5F": ["사회학전공", "경영학전공"],
  "6F": ["회계학전공", "법학부"],
  "7F": ["행정학전공", "경제학전공", "국어국문학전공"],
  "8F": ["국어국문학전공", "철학전공", "국사학전공"],
  "9F": ["중국언어문화전공", "종교학과", "행정학전공"]
};
const nonInteractiveBuildingIds = new Set([1, 2, 4, 5, 12, 19, 20, 21, 22]);
const buildings = [
  { id:1, name:'정문', x:20.0, y:67.4 },
  { id:2, name:'창업보육센터', x:17.1, y:65.2 },
  { id:3, name:'K관', alias:'김수환관', x:24.4, y:56.9, planKey:'kim' },
  { id:4, name:'스테파노 기숙사', x:14.4, y:53.3 },
  { id:5, name:'안드레아 기숙사', x:26.6, y:51.3 },
  { id:6, name:'M관', alias:'마리아관', x:37.7, y:55.7, planKey:'maria' },
  { id:7, name:'N관', alias:'니콜스관', x:33.2, y:45.7, planKey:'nicholls' },
  { id:8, name:'BA관', alias:'밤비노관', x:34.6, y:40.2, planKey:'bambino' },
  { id:9, name:'D관', alias:'다솔관', x:33.5, y:33.4, planKey:'dasol' },
  { id:10, name:'V관', alias:'비르투스관', x:29.6, y:41.1, planKey:'virtus' },
  { id:11, name:'B관(소피이바라관)', alias:'학생미래인재관', x:44.7, y:36.0, planKey:'student' },
  { id:12, name:'하늘동산', x:49.8, y:47.2 },
  { id:13, name:'H관', alias:'미카엘관 - 행정동', x:53.0, y:26.7, planKey:'mikael_admin' },
  { id:14, name:'T관', alias:'미카엘관 - 교수연구동', x:46.6, y:26.2, planKey:'mikael_faculty', infoFloors:facultyFloorInfo },
  { id:15, name:'베리타스관', alias:'중앙도서관', x:63.2, y:26.9, planKey:'library' },
  { id:16, name:'SH관', alias:'성심관', x:82.1, y:17.9, planKey:'seongsim' },
  { id:17, name:'NP관', alias:'정진석 추기경 약학관', x:67.3, y:16.7, planKey:'pharmacy' },
  { id:18, name:'CH관', alias:'콘서트홀', x:86.0, y:29.7, planKey:'concert' },
  { id:19, name:'대운동장', x:75.8, y:41.3 },
  { id:20, name:'바오로관(사제관)', x:21.0, y:34.7 },
  { id:21, name:'국제교류관', x:24.3, y:30.0 },
  { id:22, name:'예수성심성당', x:8.1, y:47.0 },

].map(b => {
  const plans = b.planKey ? floorPlans[b.planKey] : {};
  const floorOrder = ['B2','B1','1F','2F','3F','4F','5F','6F','7F','8F','9F','10F','ROOF','GUIDE'];
  const floors = [...new Set([...Object.keys(plans), ...Object.keys(b.infoFloors || {})])].sort((a,c)=>floorOrder.indexOf(a)-floorOrder.indexOf(c));
  return { ...b, floors, plans, nonInteractive: nonInteractiveBuildingIds.has(b.id) };
});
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

function buildingLabel(b) { return `${b.id}번 ${b.name}${b.alias ? ` (${b.alias})` : ''}`; }

buildings.forEach(b => {
  if (!b.directoryOnly) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'map-hotspot';
  btn.style.left = `${b.x}%`;
  btn.style.top = `${b.y}%`;
  btn.setAttribute('aria-label', b.nonInteractive ? buildingLabel(b) : `${buildingLabel(b)} 안내 열기`);
  btn.disabled = b.nonInteractive;
  btn.title = buildingLabel(b);
  btn.innerHTML = `<span class="hotspot-ring"></span><span class="hotspot-tooltip"></span>`;
  btn.querySelector('.hotspot-tooltip').textContent = b.name;
  if (!b.nonInteractive) btn.addEventListener('click', () => visitBuilding(b));
  mapHotspots.appendChild(btn);
  }

  const item = document.createElement('button');
  item.type = 'button';
  item.className = 'directory-item';
  item.dataset.id = String(b.id);
  item.disabled = b.nonInteractive;
  item.innerHTML = '<span class="building-number"></span><span class="building-label"><strong></strong><small></small></span><span class="item-arrow" aria-hidden="true">↗</span>';
  item.querySelector('.building-number').textContent = b.directoryOnly ? '＋' : String(b.id).padStart(2,'0');
  item.querySelector('strong').textContent = b.alias || b.name;
  
  const directoryDetail = item.querySelector('small');
  directoryDetail.textContent = b.nonInteractive
    ? ''
    : b.alias
      ? b.name
      : b.floors.length
        ? `${b.floors.length}개 층 도면`
        : '도면 준비 중';
  directoryDetail.hidden = b.nonInteractive;
  if (!b.nonInteractive) item.addEventListener('click', () => visitBuilding(b));
  directory.appendChild(item);
});

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().replace(/\s+/g,'').toLowerCase();
  let matches = 0;
  buildings.forEach(b => {
    const found = !q || `${b.id}${b.name}${b.alias || ''}`.replace(/\s+/g,'').toLowerCase().includes(q);
    const item = directory.querySelector(`[data-id="${b.id}"]`);
    item.hidden = !found;
    if (!b.directoryOnly) {
      const hotspot = mapHotspots.children[b.id-1];
      hotspot.classList.toggle('searched', Boolean(q) && found);
      hotspot.classList.toggle('dimmed', Boolean(q) && !found);
    }
    if (found) matches++;
  });
  emptyState.hidden = matches !== 0;
});

function clearTempPreview() {
  if (tempPreviewUrl) URL.revokeObjectURL(tempPreviewUrl);
  tempPreviewUrl = null;
  upload.value = '';
}

function openBuilding(b) {
  if (b.nonInteractive) return;
  clearTempPreview();
  selectedBuilding = b;
  selectedFloor = b.floors.find(f => f !== 'GUIDE') || b.floors[0] || null;
  dialogTitle.textContent = b.name;
  dialogSubtitle.textContent = b.directoryOnly ? '도면 제공 · 지도 위치 미확인' : `캠퍼스 지도 ${String(b.id).padStart(2,'0')}번${b.alias ? ` · ${b.alias}` : ''}`;
  drawTabs();
  drawFloor();
  if (!dialog.open) dialog.showModal();
}

function drawTabs() {
  floorTabs.replaceChildren();
  if (!selectedBuilding.floors.length) {
    const msg = document.createElement('span');
    msg.className = 'floor-empty';
    msg.textContent = '등록된 층 정보가 없습니다.';
    floorTabs.appendChild(msg);
    return;
  }
  selectedBuilding.floors.forEach(floor => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'floor-tab';
    tab.role = 'tab';
    tab.textContent = floor === 'GUIDE' ? '층별 안내' : floor === 'ROOF' ? '옥탑층' : floor;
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
  placeholderTitle.textContent = selectedFloor ? `${selectedFloor} 도면 준비 중` : '층별 도면 준비 중';
  viewerToolbar.hidden = true;
  floorStatus.textContent = '도면 미등록';
  resetZoom();
}

function drawFloor() {
  const path = selectedFloor && selectedBuilding?.plans[selectedFloor];
  viewer.setAttribute('aria-label', `${selectedBuilding.name} ${selectedFloor || ''} 층별 도면`);
  resetZoom();
  if (path) {
    floorInfoCard.hidden = true;
    floorImage.src = path;
    floorImage.alt = `${selectedBuilding.name} ${selectedFloor} 층별 도면`;
    floorImage.hidden = false;
    floorPlaceholder.hidden = true;
    viewerToolbar.hidden = false;
    viewerCaption.textContent = selectedFloor === 'GUIDE' ? '건물 층별 시설 안내표' : `${selectedFloor === 'ROOF' ? '옥탑층' : selectedFloor} · 층별 도면`;
    floorStatus.textContent = '도면 등록됨';
  } else if (selectedBuilding?.infoFloors?.[selectedFloor]) {
    showFacultyInfo(selectedFloor, selectedBuilding.infoFloors[selectedFloor]);
  } else showPlaceholder();
}

function showFacultyInfo(floor, departments) {
  floorImage.hidden = true;
  floorImage.removeAttribute('src');
  floorPlaceholder.hidden = true;
  viewerToolbar.hidden = true;
  floorStatus.textContent = '교수연구실 안내';
  floorInfoCard.replaceChildren();
  const icon = document.createElement('span');
  icon.className = 'floor-info-symbol';
  icon.textContent = '⌂';
  const title = document.createElement('h4');
  title.textContent = `${floor} · 교수연구실`;
  const description = document.createElement('p');
  description.textContent = '미카엘관 교수연구동 층별 안내';
  const list = document.createElement('ul');
  departments.forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    list.appendChild(li);
  });
  floorInfoCard.append(icon, title, description, list);
  floorInfoCard.hidden = false;
}

floorImage.addEventListener('error', showPlaceholder);
upload.addEventListener('change', () => {
  const file = upload.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  clearTempPreviewURLOnly();
  tempPreviewUrl = URL.createObjectURL(file);
  floorImage.src = tempPreviewUrl;
  floorImage.alt = `${selectedBuilding.name} ${selectedFloor} 임시 미리보기: ${file.name}`;
  floorImage.hidden = false;
  floorPlaceholder.hidden = true;
  floorInfoCard.hidden = true;
  viewerToolbar.hidden = false;
  floorStatus.textContent = '임시 미리보기';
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


// Campus facilities: add verified names, locations and image paths to these arrays.
const facilityCategories = {
  cafe: { title: '카페', items: [
  {
    "name": "카페드림 (café dream)",
    "location": "중앙도서관 2층",
    "image": "./assets/facilities/cafe-dream.webp"
  },
  {
    "name": "GOURMET PLACE X PAUL BASSETT",
    "location": "학생미래인재관 2층",
    "hours": "월요일~토요일 08:00~18:00\n\u3000\u3000\u3000\u3000\u3000라스트오더 17:30\n\u3000\u3000\u3000\u3000\u3000일요일 휴무",
    "image": "./assets/facilities/paul-bassett-student.webp"
  },
  {
    "name": "카페 하랑 (café harang)",
    "location": "니콜스관 4층",
    "hours": "평일 08:30~16:30\n\u3000\u3000\u3000\u3000\u3000주말 휴무",
    "image": "./assets/facilities/cafe-harang.webp"
  },
  {
    "name": "CLUB 1847",
    "location": "안드레아관 1층",
    "hours": "08:00~18:30",
    "image": "./assets/facilities/club1847.webp"
  },
  {
    "name": "GOURMET PLACE X PAUL BASSETT",
    "location": "김수환관 1층 카페 멘사 (Café Mensa) 내부",
    "image": "./assets/facilities/paul-bassett-kim.webp"
  },
  {
    "name": "매머드 익스프레스",
    "location": "학교 정문 앞",
    "hours": "학기 중 08:00~20:00\n\u3000\u3000\u3000\u3000\u3000라스트오더 19:30\n\u3000\u3000\u3000\u3000\u3000방학 중 주말 09:00~18:00\n\u3000\u3000\u3000\u3000\u3000라스트오더 17:30",
    "image": "./assets/facilities/mammoth-express.webp"
  }
] },
  restaurant: { title: '식당', items: [
  {
    "name": "부온 프란조 (Buon Pranzo)",
    "location": "학생미래인재관 2층",
    "hours": "조식 08:00~09:30\n\u3000\u3000\u3000\u3000\u3000중식 11:30~14:00\n\u3000\u3000\u3000\u3000\u3000석식 17:30~19:00",
    "image": "./assets/facilities/buon-pranzo.webp",
    "phone": "02-2164-4736"
  },
  {
    "name": "카페 보나 (Café Bona)",
    "location": "학생미래인재관 1층",
    "hours": "중식 11:30~14:00",
    "image": "./assets/facilities/cafe-bona.webp",
    "phone": "02-2164-4729"
  },
  {
    "name": "카페 멘사 (Café Mensa)",
    "location": "김수환관 1층",
    "hours": "10:30~14:30",
    "image": "./assets/facilities/cafe-mensa.webp"
  }
] },
  'cup-return': { title: '다회용컵 반납함', items: [
  {
    "name": "김수환관 (K관)",
    "location": "매머드커피 앞",
    "image": "./assets/facilities/cup-return-17.webp"
  },
  {
    "name": "김수환관 (K관)",
    "location": "1층 카페멘사 (Café Mensa) 내부",
    "image": "./assets/facilities/cup-return-20.webp"
  }, 
  {
    "name": "김수환관 (K관)",
    "location": "1층 카페멘사 (Café Mensa) 출입구 옆",
    "image": "./assets/facilities/cup-return-01.webp"
  },
  {
    "name": "김수환관 (K관)",
    "location": "2층 흡연실 출입구 옆",
    "image": "./assets/facilities/cup-return-18.webp"
  },
  {
    "name": "김수환관 (K관)",
    "location": "2층 인커라 방면 엘리베이터 옆",
    "image": "./assets/facilities/cup-return-19.webp"
  },
  {
    "name": "스테파노관",
    "location": "기숙사 출입구 앞",
    "image": "./assets/facilities/cup-return-09.webp"
  },
  {
    "name": "스테파노관",
    "location": "기숙사 안내데스크 옆",
    "image": "./assets/facilities/cup-return-10.webp"
  },
  {
    "name": "안드레아관",
    "location": "카페 CLUB 1847 맞은편",
    "image": "./assets/facilities/cup-return-08.webp"
  },
  {
    "name": "니콜스관 (N관)",
    "location": "1층 남자화장실 앞",
    "image": "./assets/facilities/cup-return-16.webp"
  },
  {
    "name": "니콜스관 (N관)",
    "location": "4층 카페하랑 (café harang) 맞은편 휴게공간",
    "image": "./assets/facilities/cup-return-14.webp"
  },
  {
    "name": "니콜스관 (N관)",
    "location": "4층 여자화장실 옆",
    "image": "./assets/facilities/cup-return-15.webp"
  },
  {
    "name": "다솔관 (D관)",
    "location": "2층 정문 출입구 앞",
    "image": "./assets/facilities/cup-return-13.webp"
  },
  {
    "name": "학생미래인재관 (B관)",
    "location": "1층 카페보나 (Café Bona) 옆",
    "image": "./assets/facilities/cup-return-03.webp"
  },
  {
    "name": "학생미래인재관 (B관)",
    "location": "2층 부온프란조 (Buon Pranzo) 식당 옆",
    "image": "./assets/facilities/cup-return-02.webp"
  },
  {
    "name": "미카엘관",
    "location": "1층 우리은행 ATM 옆",
    "image": "./assets/facilities/cup-return-12.webp"
  },
  {
    "name": "중앙도서관 (베리타스관)",
    "location": "2층 카페드림 (café dream) 옆 휴게실 내부",
    "image": "./assets/facilities/cup-return-05.webp"
  },
  {
    "name": "중앙도서관 (베리타스관)",
    "location": "2층 미디어실 옆",
    "image": "./assets/facilities/cup-return-06.webp"
  },
  {
    "name": "약학관 (NP관)",
    "location": "1층 NP115 생약표본실 옆",
    "image": "./assets/facilities/cup-return-07.webp"
  },
  {
    "name": "콘서트홀 (CH관)",
    "location": "1층 CH108 음악과 학과사무실 옆",
    "image": "./assets/facilities/cup-return-04.webp"
  },
  {
    "name": "성심관 (SH관)",
    "location": "2층 엘리베이터 맞은편",
    "image": "./assets/facilities/cup-return-11.webp"
  }  
] },
  convenience: { title: '편의점', items: [
  {
    "name": "이마트24",
    "location": "김수환관(K관) 1층 카페 멘사 내부",
    "image": "./assets/facilities/emart24-kim.webp"
  },
  {
    "name": "GS25",
    "location": "학생미래인재관 (B관) 1층",
    "image": "./assets/facilities/gs25-student.webp"
  }
] }
};
// Item format: { name: '시설명', location: '건물명 · 층수 · 상세 위치', image: './assets/facilities/photo.webp' }
const facilityDialog = document.querySelector('#facility-dialog');
const facilityTitle = document.querySelector('#facility-title');
const facilityList = document.querySelector('#facility-list');
function openFacility(key) {
  const category = facilityCategories[key];
  if (!category) return;
  clearShortcut();
  // Prevent a previously scheduled building popup from opening over this dialog.
  if (pendingArrival !== null) {
    clearTimeout(pendingArrival);
    pendingArrival = null;
    walkingCat.classList.remove('is-moving');
  }
  facilityTitle.textContent = `${category.title} 안내`;
  facilityList.replaceChildren();
  if (key === 'cup-return') {
  const mapCard = document.createElement('section');
  mapCard.className = 'facility-overview';

  const mapTitle = document.createElement('h3');
  mapTitle.textContent = '반납함 전체 위치 지도';

  const mapImage = document.createElement('img');
  mapImage.src = './assets/facilities/campus-cup-map.webp';
  mapImage.alt = '캡퍼스컵 전체 반납함 위치 지도';

  const mapNotice = document.createElement('p');
  mapNotice.textContent = '2025.10.01 기준';

  mapCard.append(mapTitle, mapImage, mapNotice);
  facilityList.appendChild(mapCard);
}
  if (!category.items.length) {
    const message = document.createElement('p');
    message.className = 'facility-empty';
    message.textContent = '시설 사진과 위치 정보를 준비 중입니다.';
    facilityList.appendChild(message);
  }
  category.items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'facility-card';
    const name = document.createElement('h3');
    name.textContent = item.name;
    const location = document.createElement('p');
    location.textContent = item.location;
    card.appendChild(name);
    if (item.image) {
      const photo = document.createElement('img');
      photo.alt = `${item.name} 사진`;
      photo.addEventListener('error', () => {
        const note = document.createElement('p');
        note.textContent = '사진을 불러올 수 없습니다.';
        photo.replaceWith(note);
      }, { once: true });
      photo.src = item.image;
      card.appendChild(photo);
    }
    card.appendChild(location);
    if (item.hours) {
      const hours = document.createElement('p');
      hours.textContent = `운영시간: ${item.hours}`;
      hours.style.whiteSpace = 'pre-wrap';
      card.appendChild(hours);
    }
    if (item.phone) {
      const phone = document.createElement('p');
      phone.textContent = `전화번호: ${item.phone}`;
      card.appendChild(phone);
    }
    facilityList.appendChild(card);
  });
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

// Campus shortcuts: percentage coordinates on the full, uncropped map.
const shortcutRoutes = [
  {
    "id": "n-easy",
    "buildingId": 7,
    "type": "easy",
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
    "points": [
      [
        21.947,
        67.176
      ],
      [
        23.805,
        65.458
      ],
      [
        24.159,
        63.004
      ],
      [
        23.805,
        61.593
      ],
      [
        22.566,
        60.673
      ],
      [
        20.619,
        60.121
      ],
      [
        20.088,
        59.262
      ],
      [
        20.354,
        57.053
      ],
      [
        20.973,
        54.538
      ],
      [
        21.681,
        52.145
      ],
      [
        22.389,
        49.691
      ],
      [
        23.894,
        48.771
      ],
      [
        26.549,
        48.219
      ],
      [
        29.469,
        48.158
      ],
      [
        33.451,
        48.403
      ],
      [
        37.434,
        48.465
      ],
      [
        38.584,
        48.096
      ],
      [
        38.673,
        46.808
      ],
      [
        38.496,
        44.109
      ],
      [
        38.673,
        41.532
      ],
      [
        38.761,
        39.078
      ],
      [
        39.646,
        36.563
      ],
      [
        40.265,
        33.312
      ],
      [
        40.619,
        30.428
      ],
      [
        41.593,
        28.895
      ],
      [
        42.832,
        28.404
      ],
      [
        47.257,
        28.404
      ],
      [
        52.124,
        28.711
      ],
      [
        57.434,
        29.324
      ],
      [
        61.416,
        29.815
      ],
      [
        66.726,
        30.06
      ],
      [
        72.124,
        30.306
      ],
      [
        73.894,
        29.631
      ],
      [
        74.336,
        28.22
      ],
      [
        74.159,
        26.993
      ],
      [
        73.097,
        26.134
      ],
      [
        71.239,
        25.152
      ],
      [
        70.442,
        24.232
      ],
      [
        70.531,
        21.41
      ],
      [
        69.823,
        20.92
      ],
      [
        68.407,
        20.613
      ]
    ],
    "stops": [15]
  }
];
// Step guides shown while the cat walks a shortcut.
// Contract: keyed by shortcutRoutes[].id. Each step becomes current when the cat reaches point index `from`
// of that route; the first step starts at 0 and `from` values increase. `tip` appears on arrival.
const shortcutGuides = {
  "n-easy": {
    "tip": "계단을 이용하지 않고\n엘리베이터와 외부 도로를 따라 이동하는 편한 길이에요!",
    "steps": [
      { "from": 0, "title": "정문에서 김수환관으로", "description": "정문으로 들어와 김수환관(K관) 1층으로 이동해요.", "diagram": "./assets/shortcuts/guide/n-easy-1.webp" },
      { "from": 5, "title": "엘리베이터로 4층까지", "description": "김수환관 1층에서 엘리베이터를 타고 4층에서 내려요.", "diagram": "./assets/shortcuts/guide/n-easy-2.webp" },
      { "from": 6, "title": "외부 길을 따라 니콜스관으로", "description": "김수환관 4층에서 밖으로 나와 표시된 길을 따라 니콜스관(N관)으로 이동해요.", "diagram": "./assets/shortcuts/guide/n-easy-3.webp" }
    ]
  },
  "n-fast": {
    "tip": "신데렐라 계단을 다 오르면\n안드레아 기숙사와 니콜스관 사이 길로 가요!",
    "steps": [
      { "from": 0, "title": "정문에서 김수환관으로", "description": "정문으로 들어와 김수환관(K관)을 향해 걸어가요. 건물 중간에 있는 신데렐라 계단 쪽으로 가요.", "diagram": "./assets/shortcuts/guide/n-fast-1.webp" },
      { "from": 5, "title": "신데렐라 계단 오르기", "description": "김수환관 중간의 신데렐라 계단을 끝까지 올라가요. 계단 위에서 안드레아 기숙사 옆길로 이어져요.", "diagram": "./assets/shortcuts/guide/n-fast-2.webp" },
      { "from": 7, "title": "기숙사 옆길로 니콜스관까지", "description": "안드레아 기숙사를 오른쪽에 두고 걸어요. 기숙사 모퉁이에서 오른쪽으로 돌아 두 건물 사이 길을 따라가요. 왼쪽으로 꺾으면 니콜스관에 도착해요.", "diagram": "./assets/shortcuts/guide/n-fast-3.webp" }
    ]
  },
  "l-easy": {
    "tip": "김수환관과 마리아관에서 한 번씩,\n엘리베이터를 두 번 타는 길이에요!",
    "steps": [
      { "from": 0, "title": "정문에서 김수환관으로", "description": "정문으로 들어와 김수환관(K관) 1층에서 엘리베이터를 타고 4층으로 올라가요.", "diagram": "./assets/shortcuts/guide/l-easy-1.webp" },
      { "from": 4, "title": "김수환관 4층에서 마리아관 1층으로", "description": "밖으로 나와 안드레아 기숙사 옆길을 따라 마리아관(M관) 1층으로 들어가요.", "diagram": "./assets/shortcuts/guide/l-easy-2.webp" },
      { "from": 15, "title": "마리아관 4층 연결통로", "description": "마리아관 1층에서 엘리베이터를 타고 4층으로 올라가요. 연결통로를 건너면 니콜스관(N관) 4층이에요.", "diagram": "./assets/shortcuts/guide/l-easy-3.webp" },
      { "from": 16, "title": "니콜스관 4층 복도 끝으로", "description": "카페 하랑 쪽 홀에서 N430과 N439 사이 복도로 들어가요. 그대로 직진해 N421과 N431 사이 출구로 나가요.", "diagram": "./assets/shortcuts/guide/l-easy-4.webp" },
      { "from": 18, "title": "경사로를 올라 우회전", "description": "다솔관과 학생미래인재관 사이의 경사로를 올라가요. 경사로 끝에서 오른쪽으로 꺾어 쭉 가면 도서관이에요.", "diagram": "./assets/shortcuts/guide/l-easy-5.webp" }
    ]
  },
  "l-fast": {
    "tip": "정문에서는 오른쪽 인도로,\n학생미래인재관부터는 왼쪽 인도로 걸어요!",
    "steps": [
      { "from": 0, "title": "정문에서 오른쪽 인도로", "description": "정문으로 들어와 중앙도서관 방향으로 올라가요. 이때 차도를 왼쪽에 두고 오른쪽 인도를 따라 걸어요.", "diagram": "./assets/shortcuts/guide/l-fast-1.webp" },
      { "from": 10, "title": "학생미래인재관부터 왼쪽 인도로", "description": "학생미래인재관이 보이면, 이곳부터는 차도 왼쪽 인도를 따라 올라가요.", "diagram": "./assets/shortcuts/guide/l-fast-2.webp" },
      { "from": 14, "title": "중앙도서관까지 직진", "description": "학생미래인재관을 지나 차도를 오른쪽에 두고 인도를 쭉 따라 올라가면 중앙도서관에 도착해요.", "diagram": "./assets/shortcuts/guide/l-fast-3.webp" }
    ]
  },
  "np-easy": {
    "tip": "중앙도서관이 보이면 조금 더 걸어가요.\n도서관 오른편 사이길이 약학관으로 이어져요!",
    "steps": [
      { "from": 0, "title": "정문에서 김수환관으로", "description": "정문으로 들어와 김수환관(K관) 1층에서 엘리베이터를 타고 4층으로 올라가요.", "diagram": "./assets/shortcuts/guide/np-easy-1.webp" },
      { "from": 5, "title": "김수환관 4층에서 마리아관 1층으로", "description": "밖으로 나와 안드레아 기숙사 옆길을 따라 마리아관(M관) 1층으로 들어가요.", "diagram": "./assets/shortcuts/guide/np-easy-2.webp" },
      { "from": 15, "title": "마리아관 4층 연결통로", "description": "마리아관 1층에서 엘리베이터를 타고 4층으로 올라가요. 연결통로를 건너면 니콜스관(N관) 4층이에요.", "diagram": "./assets/shortcuts/guide/np-easy-3.webp" },
      { "from": 18, "title": "니콜스관 4층 복도 끝으로", "description": "카페 하랑 쪽 홀에서 N430과 N439 사이 복도로 들어가요. 그대로 직진해 N421과 N431 사이 출구로 나가요.", "diagram": "./assets/shortcuts/guide/np-easy-4.webp" },
      { "from": 20, "title": "경사로를 올라 우회전", "description": "다솔관과 학생미래인재관 사이의 경사로를 올라가요. 경사로 끝에서 오른쪽으로 꺾어 중앙도서관 쪽으로 가요.", "diagram": "./assets/shortcuts/guide/np-easy-5.webp" },
      { "from": 28, "title": "중앙도서관 옆길로 약학관까지", "description": "중앙도서관 앞을 지나 건물 오른편 사이길을 따라가요. 주차장(P) 옆을 지나면 약학관에 도착해요.", "diagram": "./assets/shortcuts/guide/np-easy-6.webp" }
    ]
  },
  "np-fast": {
    "tip": "김수환관에서는 신데렐라 계단을,\n마리아관에서는 4층행 엘리베이터를 이용해요!",
    "steps": [
      { "from": 0, "title": "김수환관 신데렐라 계단", "description": "정문에서 김수환관 쪽으로 걸어가요. 건물 중간에 있는 신데렐라 계단을 끝까지 올라가요.", "diagram": "./assets/shortcuts/guide/np-fast-1.webp" },
      { "from": 8, "title": "기숙사 옆길을 따라 마리아관 1층으로", "description": "계단 위에서 안드레아 기숙사를 오른쪽에 두고 걸어요. 기숙사를 끼고 오른쪽으로 돌아 마리아관 1층으로 들어가요.", "diagram": "./assets/shortcuts/guide/np-fast-2.webp" },
      { "from": 15, "title": "마리아관에서 니콜스관으로", "description": "마리아관 1층에서 엘리베이터를 타고 4층에서 내려요. 같은 층의 연결통로를 건너면 니콜스관 4층이에요.", "diagram": "./assets/shortcuts/guide/np-fast-3.webp" },
      { "from": 18, "title": "니콜스관 4층 복도 끝으로", "description": "카페 하랑 쪽 홀에서 N430과 N439 사이 복도로 들어가요. 그대로 직진해 N421과 N431 사이 출구로 나가요.", "diagram": "./assets/shortcuts/guide/np-fast-4.webp" },
      { "from": 20, "title": "경사로를 올라 우회전", "description": "출구를 나와 다솔관은 왼쪽, 학생미래인재관은 오른쪽에 두고 경사로를 올라요. 끝에서 우회전해요.", "diagram": "./assets/shortcuts/guide/np-fast-5.webp" },
      { "from": 28, "title": "중앙도서관 옆길로 약학관까지", "description": "중앙도서관 앞을 지나 오른편 사이길로 들어가요. 도서관을 왼쪽에 두고 주차장 옆길을 따라가면 약학관이에요.", "diagram": "./assets/shortcuts/guide/np-fast-6.webp" }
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
let activeGuide = null, guideReached = -1;
function guideStepAt(pointIndex) { let k = 0; activeGuide.steps.forEach((s, i) => { if (s.from <= pointIndex) k = i; }); return k; }
function showGuideStep(i) {
  const step = activeGuide.steps[i], total = activeGuide.steps.length, pad = n => String(n).padStart(2, '0');
  shortcutGuideCount.textContent = `STEP ${pad(i + 1)} / ${pad(total)}`;
  shortcutGuideTitle.textContent = step.title;
  shortcutGuideDesc.textContent = step.description;
  shortcutGuideDiagram.src = step.diagram;
  shortcutGuideDiagram.alt = `${step.title} 경로 그림`;
  shortcutGuideSteps.querySelectorAll('button').forEach((b, n) => {
    b.classList.toggle('is-done', n <= guideReached);
    if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
}
function setGuideExpanded(open) {
  shortcutGuideToggle.setAttribute('aria-expanded', String(open));
  shortcutGuideToggle.textContent = open ? '안내 접기' : '안내 펼치기';
  shortcutGuideRoot.classList.toggle('is-collapsed', !open);
}
function reachGuidePoint(pointIndex) {
  if (!activeGuide) return;
  const k = guideStepAt(pointIndex);
  if (k !== guideReached) { guideReached = k; showGuideStep(k); }
}
function startGuide(route) {
  activeGuide = shortcutGuides[route.id] || null;
  guideReached = -1;
  shortcutGuideRoot.hidden = !activeGuide;
  shortcutGuideToggle.hidden = !activeGuide;
  shortcutGuideTip.hidden = true;
  if (!activeGuide) return;
  setGuideExpanded(true);
  shortcutGuideSteps.replaceChildren(...activeGuide.steps.map((s, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'shortcut-guide-dot'; b.textContent = String(i + 1);
    b.setAttribute('aria-label', `${i + 1}단계: ${s.title}`);
    b.addEventListener('click', () => showGuideStep(i));
    li.append(b); return li;
  }));
  shortcutGuideTipText.textContent = activeGuide.tip;
  reachGuidePoint(0);
}
function finishGuide() {
  if (!activeGuide) return;
  guideReached = activeGuide.steps.length - 1;
  shortcutGuideSteps.querySelectorAll('button').forEach(b => b.classList.add('is-done'));
  shortcutGuideTip.hidden = false;
}
function clearGuide() {
  activeGuide = null; guideReached = -1;
  shortcutGuideRoot.hidden = true; shortcutGuideToggle.hidden = true;
  shortcutGuideSteps.replaceChildren(); shortcutGuideDiagram.removeAttribute('src');
}
shortcutGuideToggle.addEventListener('click', () => setGuideExpanded(shortcutGuideToggle.getAttribute('aria-expanded') !== 'true'));
// Boundary check between route geometry and guide data: warns during development if they drift apart.
shortcutRoutes.forEach(r => {
  const g = shortcutGuides[r.id];
  if (!g) { console.warn(`[지름길 안내] ${r.id}: 단계 데이터가 없습니다.`); return; }
  g.steps.forEach((s, i) => {
    const prev = i ? g.steps[i - 1].from : -1;
    if (!Number.isInteger(s.from) || s.from <= prev || s.from >= r.points.length - 1 || (i === 0 && s.from !== 0))
      console.warn(`[지름길 안내] ${r.id} ${i + 1}단계: from(${s.from})이 경로 지점 순서·범위와 맞지 않습니다.`);
  });
});
const shortcutDialog = document.querySelector('#shortcut-dialog');
const shortcutLayer = document.querySelector('#shortcut-layer');
const shortcutLine = document.querySelector('#shortcut-line');
const shortcutMarkers = document.querySelector('#shortcut-markers');
const shortcutNote = document.querySelector('#shortcut-note');
const shortcutSummary = document.querySelector('#shortcut-summary');
const shortcutStatus = document.querySelector('#shortcut-status');
const shortcutStage = document.querySelector('#map-stage');
const shortcutTypeLabel = { fast: '빠른 길', easy: '편한 길' };
// Shortcut walking pace: milliseconds per 1% of map distance. Larger = slower cat.
const SHORTCUT_MS_PER_MAP_PERCENT = 130;
let activeShortcut = null, shortcutFrame = 0;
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
function clearShortcut() {
  if (!activeShortcut) return;
  cancelAnimationFrame(shortcutFrame); shortcutFrame = 0;
  activeShortcut = null;
  walkingCat.classList.remove('shortcut-walking','is-moving','shortcut-mascot-active');
  shortcutCatImage.src=originalCatSrc; shortcutOutline.removeAttribute('points');
  shortcutLine.removeAttribute('points'); shortcutMarkers.replaceChildren();
  shortcutNote.hidden = true; shortcutSummary.hidden = true;
  clearGuide();
}
function playShortcut(route) {
  clearShortcut();
  if (pendingArrival !== null) { clearTimeout(pendingArrival); pendingArrival = null; }
  activeShortcut = route;
  if (shortcutDialog.open) shortcutDialog.close();
  const name = buildings.find(b=>b.id===route.buildingId).alias;
  const type = shortcutTypeLabel[route.type];
  shortcutSummary.hidden=false;
  shortcutSummary.dataset.type=route.type;
  startGuide(route);
  document.querySelector('#shortcut-current').textContent=`정문 → ${name} ( ${type} )`;
  shortcutStatus.textContent='고양이가 경로를 안내하고 있어요.';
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
  function finish(){walkingCat.classList.remove('is-moving');shortcutNote.hidden=true;finishGuide();shortcutStatus.textContent=`${name} 도착!`;shortcutFrame=0;}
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
      if(route.stops.includes(segment)){pauseUntil=now+1000;walkingCat.classList.remove('is-moving');shortcutNote.textContent='엘리베이터 이용';shortcutNote.style.left=`${b[0]}%`;shortcutNote.style.top=`${b[1]}%`;shortcutNote.hidden=false;}
    }
    shortcutFrame=requestAnimationFrame(tick);
  }
  shortcutFrame=requestAnimationFrame(tick);
}
// The card picks the route type; the dialog lists every destination that has a route of that type.
const shortcutList=document.querySelector('#shortcut-list');
const shortcutTitle=document.querySelector('#shortcut-title');
function renderShortcutList(type){
  shortcutList.replaceChildren();
  shortcutList.dataset.type=type;
  shortcutRoutes.filter(r=>r.type===type).forEach(r=>{
    const b=buildings.find(b=>b.id===r.buildingId);
    const btn=document.createElement('button');btn.type='button';btn.className='shortcut-destination';
    const label=document.createElement('span');
    const name=document.createElement('strong');name.textContent=b.alias||b.name;
    const sub=document.createElement('small');sub.textContent=`${b.id}번 · ${b.name}`;
    label.append(name,sub);
    const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent='›';
    btn.append(label,arrow);
    btn.addEventListener('click',()=>playShortcut(r));
    shortcutList.appendChild(btn);
  });
}
function openShortcutDialog(type){
  if(!shortcutTypeLabel[type])return;
  clearShortcut();
  if(pendingArrival!==null){clearTimeout(pendingArrival);pendingArrival=null;walkingCat.classList.remove('is-moving');}
  shortcutTitle.textContent=`${shortcutTypeLabel[type]} 안내`;
  renderShortcutList(type);
  shortcutDialog.showModal();
}
document.querySelectorAll('[data-shortcut-type]').forEach(btn=>btn.addEventListener('click',()=>openShortcutDialog(btn.dataset.shortcutType)));
document.querySelector('#shortcut-close').addEventListener('click',()=>shortcutDialog.close());
shortcutDialog.addEventListener('click',e=>{if(e.target===shortcutDialog)shortcutDialog.close();});
document.querySelector('#shortcut-replay').addEventListener('click',()=>{if(activeShortcut)playShortcut(activeShortcut);});
document.querySelector('#shortcut-clear').addEventListener('click',clearShortcut);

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
  const steps = [
    { title:'가대 ZIP에 오신 것을 환영해요!', text:'건물별 층별 도면부터 교내 편의시설까지, 가대 ZIP에서 한눈에 확인해 보세요.' },
    { target:'.map-hotspot:not(:disabled)', title:'캠퍼스 전체 지도', text:'지도에 표시된 건물 번호를 누르면 고양이가 이동하고, 이용 가능한 건물의 층별 도면이 열려요.' },
    { target:'#floor-tabs', demo:true, title:'층별 도면 확인', text:'팝업 상단에서 원하는 층을 선택하면 강의실과 시설 위치를 확인할 수 있어요. 도면 확대도 가능해요.' },
    { target:'.facility-menu', title:'교내 편의시설', text:'지도 아래 아이콘을 누르면 카페, 식당, 다회용컵 반납함, 편의점의 사진과 위치, 등록된 운영시간을 확인할 수 있어요.' },
    { target:'#shortcut-card', title:'캠퍼스 지름길', text:'빠른 길 또는 편한 길 고양이를 고른 뒤 목적지를 선택하면 지도 위에서 고양이가 경로를 안내해요.' },
    { target:'.search-field', title:'건물 검색', text:'건물 이름이나 약어를 입력하면 원하는 건물을 빠르게 찾을 수 있어요.' },
    { target:'.directory-item:not(:disabled)', title:'건물 목록', text:'건물 목록에서도 원하는 건물을 선택할 수 있어요. 안내가 다시 필요하면 상단의 ? 버튼을 눌러 주세요!' }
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
  function show(i) {
    unlock(); leaveDemo(); index=i;
    const step=steps[i];
    if(step.demo) {
      const example=buildings.find(b=>!b.nonInteractive && b.plans['1F']);
      if(example) { openBuilding(example); demoOpen=true; dialog.appendChild(root); lock([...dialog.children].filter(el=>el!==root)); }
    }
    if(!demoOpen) lock([document.querySelector('.site-header'),document.querySelector('.page-shell')]);
    root.hidden=false;
    document.querySelector('#tour-title').textContent=step.title;
    document.querySelector('#tour-description').textContent=step.text;
    document.querySelector('#tour-count').textContent=`${i+1} / ${steps.length}`;
    document.querySelector('#tour-progress').replaceChildren(...steps.map((_,n)=>{const el=document.createElement('span');if(n<=i)el.className='current';return el;}));
    prev.hidden=i===0; next.textContent=i===steps.length-1?'완료':'다음';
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
  function autoStart(){let seen=false;try{seen=localStorage.getItem(key)==='true';}catch{}if(!seen)start();}
  if(document.readyState==='complete')autoStart();else window.addEventListener('load',autoStart,{once:true});
})();
