# 모두의 지압 소개 페이지 (tentmakerapps.com/massage/)

링크 하나로 앱을 알리는 한 장짜리 페이지다. 파일은 이 저장소의 `site/massage/`이고 `https://tentmakerapps.com/massage/`로 연다. 빌드 단계는 없다. 앱은 jaeho-jinju/rn-apps의 `apps/massage`다.

## 정한 것 (2026-12-16)

1. 틀은 돈 버는 퀴즈 정답 소개 페이지(`docs/quiz-answers.md`)를 그대로 쓰고 색만 앱에 맞췄다. 앱 색은 테라코타 `#B4532E`, 바탕 `#F6F2EE`, 글자 `#1F1A17`이다(rn-apps `apps/massage/src/core/palette.json`). 글자·알약에는 조금 짙은 `#A84A27`(흰 바탕 5.7:1)을 쓴다. 형광펜 밑줄은 살구색 `#F6CDB5`다.
2. 글은 스토어 문안(massage `docs/store-listing.md` §2)에서 가져왔다. 화면 말을 따르고(massage `CONTEXT.md`), '혈자리'는 검색어라 제목·설명·첫 화면에만 쓴다.
3. **'치료·완치·특효·효과 보장·1위·최고·무료'와 이용자 후기를 쓰지 않는다**(같은 문서 §원칙). 예외는 면책 문장이다. "모두의 지압은 의료기기가 아니며, 어떤 질환도 진단·치료·완치·예방하지 않습니다."를 첫 화면 배지 아래, '꼭 읽어 주세요' 첫 줄, 하단에 둔다.
4. '꼭 읽어 주세요' 상자는 스토어 설명의 같은 이름 묶음을 옮겼다.
5. **App Store 배지는 링크 없이 흐리게 두고 '준비 중' 알약을 붙였다.** 2026-12-16에 iOS는 심사 중이고 Google Play만 나와 있다. 출시되면 첫 화면과 받기 카드 두 곳의 `.soon`을 `https://apps.apple.com/kr/app/id6846228400` 링크로 바꾸고, `.stores .soon` 스타일을 지운다. `apps/massage/facts.yaml`의 `app_store`도 함께 채운다.
6. 화면 그림은 스토어 iOS 원본 5장(26.50.1)이다. 테마 화면(`02.png`)은 쓰지 않았다. 26.51.0에서 더한 '이 테마의 근거 자료' 줄이 없는 옛 화면이다.
7. 구성: 첫 화면(제목·설명·알약 세 개·스토어 배지·면책 문장·휴대폰 01과 04) → 기능 세 칸(따라 하기 03과 테마 11개 알약, 부위로 찾기 07과 부위 넷 알약, 근거 자료 05) → 그 밖에도 6칸 → 꼭 읽어 주세요 → 받기 카드(배지와 영상) → 하단(면책 문장·데이터 한 줄·블로그·방침·문의).
8. 테마 수(11)·자리 수(19)는 앱이 늘면 함께 고친다. 19곳에는 마사지 자리 2곳이 들어 있다.
9. 영상은 표지 그림만 두고, 누를 때 YouTube 플레이어(`mx9lROwJ0o4`, 14초 Shorts, 테마 추천)를 불러온다. 영상은 tentmakerapps-marketing이 만든다.

## 올리는 법

`site/massage/`를 고쳐 `main`에 푸시하면 Cloudflare Pages가 배포한다. 올린 뒤 휴대폰 폭으로 열어 보고, 메신저에 링크를 붙여 미리보기를 본다.

## 이미지 다시 만들기

재료는 `~/Documents/workspace_rn/_assets/massage/store/`(massage `docs/store-listing.md` §5·§6.6)다.

| 파일 | 재료 | 만드는 법 |
| --- | --- | --- |
| `img/01·03·04·05·07.webp` | `raw/ios/<번호>.png`(1320×2868, 글 띠 없는 원본) | `cwebp -q 80 -resize 540 0` |
| `img/appstore-ko.svg`·`img/googleplay-ko.webp` | `site/hotkey/img/`의 공식 배지 | 그대로 복사 |
| `img/icon.webp` | massage `assets/icon.png` | `cwebp -q 85 -resize 256 0` |
| `img/icon-180.png` | massage `assets/icon.png` | `sips -Z 180` |
| `img/poster.webp` | tentmakerapps-marketing `out/massage/recommend-themes.mp4` 4초 장면 | `ffmpeg -ss 4 -i … -frames:v 1 -vf scale=300:-1` 뒤 `cwebp -q 75` |
| `img/og.jpg` | `feature-graphic.png`(1024×500) | `sips -s format jpeg -s formatOptions 85` |
