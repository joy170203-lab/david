/* 주문서 생성기 — 아카이브한 사이트(ddakkak.daperm.com)의 주문서 규칙을 그대로 옮긴 것.
   네트워크를 쓰지 않는다. 입력값(f)과 고른 디자인/분위기만으로 주문서 글을 만든다. */
(function (global) {
  'use strict';
  var D = global.DDAK;
  var U = 'https://images.unsplash.com/photo-';
  var FIELDS = ['name', 'kind', 'tel', 'addr', 'pride', 'menu', 'hours', 'book', 'sns', 'park', 'place', 'store', 'photos'];

  function v(f, id) { return ((f && f[id]) || '').trim(); }

  function indOf(f) {
    var k = v(f, 'kind') + ' ' + v(f, 'name');
    for (var i = 0; i < D.inds.length; i++) {
      if (new RegExp(D.inds[i].re.s, D.inds[i].re.f).test(k)) return D.inds[i];
    }
    return D.indEtc;
  }

  function photoList(f) {
    return v(f, 'photos').split(/\s+/).filter(function (u) { return /^https:\/\/\S+$/i.test(u); }).slice(0, 8);
  }

  function moodOf(key) {
    for (var i = 0; i < D.moods.length; i++) if (D.moods[i].k === key) return D.moods[i];
    return D.moods[0];
  }

  function designOf(key) {
    for (var i = 0; i < D.designs.length; i++) if (D.designs[i].k === key) return D.designs[i];
    return null;
  }

  function tplOf(key) {
    var s = designOf(key);
    if (!s || !s.tpl) return null;
    var p = s.tpl;
    return {
      nm: p.nm,
      secs: p.secs.map(function (x) { return x.split('HERO').join(p.hero); }),
      d2: { concept: '「' + p.nm + '」 디자인을 그대로 따라 만들어. ' + p.concept, ref: p.ref, img: p.img, plus: [], minus: p.minus || [] },
      m2: { say: '', pal: p.pal, gf: p.gf, font: p.font, hero: p.hero }
    };
  }

  function rulesText(f, mood, tpl) {
    var ph = photoList(f), T = tpl ? tplOf(tpl) : null, d = T ? T.d2 : indOf(f), n = 0, L = [];
    if (T) mood = T.m2;
    function s(t) { n++; L.push(n + '. ' + t); }
    if (T) {
      T.secs.forEach(function (x) { s(x); });
    } else {
      s('맨 위 메뉴줄(화면 위에 고정): 왼쪽 가게 이름, 오른쪽 「소개·메뉴·오시는 길」과 「전화하기」 단추. 처음엔 투명, 내리면 바탕색과 옅은 그림자. 휴대폰에서는 가게 이름과 전화 아이콘만');
      s('첫 화면(높이 100vh): ' + (ph.length ? '가게 사진 1번' : '아래 「첫 화면」 분위기 사진') + '을 화면 가득(object-fit:cover) 깔고 아래로 갈수록 어두워지는 그라데이션. 가게 이름은 컴퓨터 72~96px·휴대폰 44px 이상 아주 굵게, 위에 업종을 나타내는 작은 영어 대문자 장식 글씨(글자 사이 넓게), 아래 한 줄 소개와 단추 2개(전화하기·길찾기), 맨 아래 「아래로」 표시');
      s(d.story);
      s('강점 띠: [가게 정보] 속에 있는 숫자가 있으면 골라(예: 3대째·정원 4명·주차 2시간) 큰 숫자 3칸으로, 숫자가 없으면 가게 자랑에서 뽑은 강점 3가지를 선 아이콘이 달린 카드 3칸으로(적힌 내용만, 새 숫자 지어내지 마). 숫자는 화면에 들어오면 0부터 올라가게');
      if (/손님 리뷰에서 많이 나온 말/.test(v(f, 'pride'))) s('손님들이 많이 한 말: 가게 자랑에 적힌 손님 리뷰 말을 큰 따옴표가 달린 카드로(적힌 말만, 별점·이름 지어내지 마)');
      else s('이런 분께 추천해요: 업종과 가게 정보에 어울리는 손님 3가지(예: 가족 모임·혼밥·데이트처럼 업종에 맞게)를 큰 아이콘 카드 3장으로, 카드마다 한 줄 설명. 할인·혜택·약속은 지어내지 마');
      s(d.menu + '. 컴퓨터에서는 2칸 배치');
      s('사진 띠: ' + (ph.length > 1 ? '가게 사진' : '분위기 사진') + '을 크게 이어 붙여 가로로 천천히 흐르게(마우스를 올리면 멈춤), 사진 사이 16px 틈, 둥근 모서리');
      if (v(f, 'store')) s('인기 상품: 온라인 스토어 주소에 들어가 볼 수 있으면 대표 상품 이름과 가격으로 카드를 만들고 「구매하기」 단추를 그 주소로. 들어가 보지 못한 상품은 지어내지 마');
      if (ph.length > 1) s('가게 둘러보기: 가게 사진 2번부터. 컴퓨터는 크고 작은 사진을 섞은 격자(첫 사진 2칸 크기), 휴대폰은 옆으로 넘기는 사진첩');
      s('오시는 길·영업시간: 컴퓨터 2칸. 왼쪽에 주소·영업시간·주차·전화를 선 아이콘과 함께, 오른쪽에 포인트 색 큰 카드(가게 이름·주소 + 「네이버 지도에서 보기」 단추). 지도 iframe은 넣지 마');
      s('마지막 띠: 진한 바탕에 흰 큰 문장(예: 오늘, 한번 들러 주세요) + 큰 전화 단추');
      s('바닥글: 가게 이름·주소·전화·영업시간·SNS 작게');
    }
    var im = [];
    if (ph.length) im.push('- 가게 사진이 먼저야. 위 [가게 정보]의 사진 주소를 그대로 img로 써.');
    im.push('- ' + (ph.length ? '가게 사진이 모자란 자리에만 ' : '') + '아래 unsplash 무료 사진 주소를 그대로 써(분위기 사진이니 「우리 매장」「우리 메뉴」라고 적지는 마):');
    if (!ph.length) im.push('  · 첫 화면: ' + U + d.img[0][1] + '?w=1600&q=80');
    d.img.forEach(function (x, i) { if (ph.length || i > 0) im.push('  · ' + x[0] + ': ' + U + x[1] + '?w=1000&q=80'); });
    im.push('- 모든 img에 onerror를 달아 안 불러와지면 숨기고, 그 자리(부모 칸)에 분위기 색 그라데이션과 선 그림(SVG) 무늬가 보이게 해. 첫 화면은 사진이 안 나와도 이렇게 멋져야 해: ' + mood.hero);
    im.push('- 회색 빈 상자나 「사진 넣을 자리」 칸은 절대 만들지 마.');
    var plus = ['스크롤하면 구역이 아래에서 살짝 떠오르며 나타나기(IntersectionObserver). 글은 처음부터 숨기지 말고 스크립트가 돌 때만 숨겼다가 보여 줘', '카드에 마우스를 올리면 살짝 떠오르고 그림자가 짙어지기', '휴대폰 화면 아래에 늘 보이는 「전화하기」 단추(포인트 색, 꽉 찬 폭, tel: 연결)', '구역 머리 = 작은 영어 대문자 장식 글씨(STORY·MENU·VISIT 등) + 큰 제목(컴퓨터 40~48px) + 한 줄 설명. 구역 위아래 여백 컴퓨터 120px·휴대폰 80px'].concat(d.plus);
    var minus = ['폰 폭의 좁은 기둥 하나만 가운데 둔 컴퓨터 화면(컴퓨터는 내용 폭 1200px까지, 2~3칸)', '이모지(아이콘은 모두 선 그림 SVG, 선 굵기 1.6)', '굵기 300 이하의 가는 글씨', '글자 하나만 크게 새긴 장식'].concat(d.minus);
    return '【디자인 콘셉트】\n' + d.concept + (mood.say ? ' ' + mood.say : '') + '\n목표: 이름난 브랜드의 공식 홈페이지 수준. 대충 만든 연습 페이지처럼 보이면 실패야. 컴퓨터와 휴대폰 둘 다 멋져야 해.\n\n'
      + '【색상 & 폰트】\n- 색(이 값만 써): ' + mood.pal.split(' · ').join(', ') + '\n- 글꼴: 구글 폰트를 <link>로 불러와(https://fonts.googleapis.com/css2?family=' + mood.gf + '&display=swap). ' + mood.font + '\n- 모든 font-family 끝에 \'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif 를 붙여.\n\n'
      + '【페이지 구성 — 총 ' + n + '구역(맨 위 메뉴줄·바닥글 빼고 본문 ' + (n - 2) + '구역)】\n' + L.join('\n') + '\n- 구역은 하나도 빼거나 합치지 말고 이 순서 그대로 모두 만들어. 구역마다 위아래 여백을 넉넉히(컴퓨터 120px 안팎) 주고, 화면에 들어올 때 부드럽게 나타나게.\n- 내가 안 준 정보(예: 영업시간)는 그 줄만 빼. 없는 사실·숫자·리뷰는 지어내지 마.\n\n'
      + '【이미지 처리】\n' + im.join('\n') + '\n\n'
      + '【고급 연출 — 이게 있어야 비싼 홈페이지처럼 보여】\n'
      + '- 첫 화면 사진은 12초 동안 아주 천천히 확대(켄 번즈), 제목은 줄마다 0.15초 간격으로 아래에서 올라오며 나타나게.\n'
      + '- 첫 화면 바로 아래에 끝없이 옆으로 흐르는 얇은 글씨 띠: 가게 자랑의 핵심 단어와 업종 영어 단어를 「·」로 이어서.\n'
      + '- 소개 구역은 잡지처럼: 큰 사진 위에 작은 사진이 모서리에 겹친 두 장 배치, 뒤에는 아주 큰 영어 단어를 외곽선 글씨(투명도 6%)로 깔아 깊이를 줘.\n'
      + '- 숫자 강조 띠는 화면에 들어오면 0부터 올라가게.\n'
      + '- 구역 바탕을 두 가지 색으로 번갈아 쓰고, 사진에는 분위기 색을 아주 옅게 덧칠해 전체 색감을 하나로.\n'
      + '- 마감: 제목은 word-break:keep-all(한글 단어가 중간에 안 끊기게)·글자 사이 -0.02em, 본문 줄 간격 1.7, 그림자는 두 겹(가깝고 옅게 + 멀고 아주 옅게), 단추 높이 52px 이상, 화면 맨 위에 포인트 색 2px 스크롤 진행 막대.\n\n'
      + '【넣어 주세요】\n- ' + plus.join('\n- ') + '\n\n'
      + '【넣지 마세요】\n- ' + minus.join('\n- ') + '\n\n'
      + '【참고 스타일】\n' + d.ref + '\n\n'
      + '【꼭 지킬 것】\n'
      + '- 내가 주지 않은 사실은 절대 지어내지 마. 손님 후기·별점·수상·손님 수·가격·경력·직원 이름은 내가 적은 것만.\n'
      + '- 길찾기·지도 단추는 ' + (v(f, 'place') ? '위 네이버 플레이스 주소로' : 'https://map.naver.com/p/search/ 뒤에 가게 이름과 주소를 붙인 주소로') + ' 연결. 전화번호는 tel: 로 바로 걸리게.\n'
      + '- 글은 사장님이 손님에게 말하듯 쉽고 따뜻하게(장식 글씨 말고는 한글).\n'
      + '- 페이지 제목과 설명에 가게 이름·지역·업종을 넣어 검색에 잘 나오게.\n'
      + '- HTML 파일 하나에 모두 넣고(바깥에서 불러오는 건 구글 폰트와 사진 주소만), 코드를 중간에 끊지 말고 끝까지 한 번에 써 줘. 설명은 맨 끝에 세 줄 이내.';
  }

  function build(f, moodKey, tplKey) {
    var name = v(f, 'name'), mood = moodOf(moodKey);
    var info = [], any = false;
    function add(label, val) { if (val) { any = true; info.push('- ' + label + ': ' + val); } }
    add('가게 이름', name);
    add('업종', v(f, 'kind'));
    add('전화번호', v(f, 'tel'));
    add('주소', v(f, 'addr'));
    add('가게 자랑', v(f, 'pride').replace(/\n+/g, ' / '));
    var menu = v(f, 'menu');
    if (menu) {
      any = true;
      info.push('- 대표 메뉴·서비스:');
      menu.split(/\n+/).forEach(function (l) { l = l.trim(); if (l) info.push('  · ' + l); });
    }
    add('영업시간·쉬는 날', v(f, 'hours'));
    add('예약·문의 주소', v(f, 'book'));
    add('인스타그램·블로그', v(f, 'sns'));
    add('주차·찾아오는 길', v(f, 'park'));
    add('네이버 플레이스(길찾기·리뷰 단추 연결)', v(f, 'place'));
    add('온라인 스토어(「구매하기」 단추 연결)', v(f, 'store'));
    var ph = photoList(f);
    if (ph.length) {
      any = true;
      info.push('- 가게 사진(이 주소 그대로 img로 써 줘):');
      ph.forEach(function (u, i) { info.push('  ' + (i + 1) + '. ' + u); });
    }
    var head = '너는 동네 가게 홈페이지를 아주 잘 만드는 웹 디자이너야.\n';
    var body;
    if (!any) {
      body = head + '우리 가게 홈페이지를 만들고 싶어. 먼저 아래 6가지를 한 번에 물어봐 줘. 내가 답하면 바로 만들어 줘.\n'
        + '가게 이름 / 업종 / 전화번호 / 주소 / 우리 가게 자랑 한두 줄 / 대표 메뉴·서비스(가격 있으면)\n\n';
    } else {
      body = head + '아래 가게 정보로 ' + indOf(f).n + ' 홈페이지를 HTML 한 장으로 만들어 줘. 컴퓨터와 휴대폰 모두에서 멋져야 해.\n\n[가게 정보]\n' + info.join('\n') + '\n\n';
    }
    body += rulesText(f, mood, tplKey);
    return { text: body, any: any, name: name, mood: mood, ind: indOf(f).n };
  }

  global.DDAKGen = { build: build, fields: FIELDS, indOf: indOf, tplOf: tplOf, moodOf: moodOf };
})(window);
