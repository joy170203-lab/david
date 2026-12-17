# 홈페이지 딱깍 주문서

가게 정보 몇 가지만 적으면, 우리 가게 홈페이지를 만들어 줄 프롬프트가 바로 나오는 웹 페이지입니다.
나온 프롬프트를 복사해 ChatGPT · Claude · Gemini에 붙여 넣으면 홈페이지가 만들어집니다.

- 설치 없음, 무료
- 입력한 내용은 서버로 전송되지 않습니다 (모두 브라우저 안에서만 처리)
- 사이트: https://joy170203-lab.github.io/david/

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면 (HTML + CSS + 스크립트) |
| `data.js` | 업종별 예시 데이터 |
| `gen.js` | 프롬프트 생성 로직 |
| `img/` | 업종별 예시 이미지 |

## 배포

- GitHub 저장소: `joy170203-lab/david` (public)
- GitHub Pages는 `gh-pages` 브랜치를 그대로 배포합니다. `main`을 고친 뒤 아래처럼 밀면 사이트가 갱신됩니다.

      git push origin main
      git push origin main:gh-pages

