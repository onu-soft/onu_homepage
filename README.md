# 온유소프트 (OnuSoft) 홈페이지

(주)온유소프트 공식 홈페이지 및 모바일 앱 서비스 지원 웹페이지 리포지토리입니다.

## 📂 프로젝트 구조

### 메인 홈페이지
*   **`index.html`**: 회사 공식 홈페이지 메인 (소개, 포트폴리오, 연락처 등)
*   **`style.css` / `script.js`**: 메인 홈페이지 스타일 및 인터랙션 스크립트
*   **`privacy_*.html`**: 서비스 개인정보 처리방침 (국문/영문/일문)
*   **`favicons/`**: 디바이스별 파비콘 아이콘 리소스
*   **`images/`**: 로고, 앱 화면

프로젝트를 추가할 때는 `index.html` 목록에 한 줄을 넣고 이름에 `class="job"` 을 준다. 히어로의 그림이 그 이름들의 비트로 그려진다.

### 📱 `app/` 디렉토리
온유소프트 배포 모바일 앱에서 참조하는 웹페이지(앱 소개, 웹뷰 리소스 등)입니다.

*   **`cloud_p/`**: Cloud P 앱 페이지
*   **`habitnote/`**: Habit Note 앱 페이지
*   **`lpkmusic/`**: LPK Music 앱 페이지
*   **`lpkplayer/`**: LPK Player 앱 페이지
*   **`push_cat/`**: Push Cat 앱 페이지

### ⚙️ 설정 파일
*   **`app-ads.txt`**: 모바일 광고 플랫폼(AdMob) 인증 파일
*   **`robots.txt` / `sitemap.xml`**: 검색 엔진 최적화(SEO) 설정