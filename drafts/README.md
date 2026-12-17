# Verdant Bench — 대기 원고 (발행 보류)

이 폴더는 **빌드·배포 대상이 아닙니다**(`src/` 밖). Astro는 `src/content/posts/`만 읽으므로 여기 있는 원고는 라이브에 올라가지 않습니다.

## 현재 대기 원고

없음. (2026-12-16 저녁 보류분 `2026-12-16-white-mold-on-houseplant-soil.md`는 2026-12-17 오전 회차에 이미지 크레딧 복구 후 발행 완료 — 대기 목록에서 제외.)

## 2026-12-16 저녁(2/2) 회차 — 발행 보류 → 2026-12-17 오전 발행 완료

- **원고**: `white-mold-on-houseplant-soil` (`Troubleshooting` 4번째, 누적 13편)
- **보류 사유**: `images` CLI `429 insufficient_quota`(credit_balance_exhausted) — 이미지 생성 크레딧 소진.
- **해소**: 2026-12-17 08:44 크레딧 복구 확인, 16:9(1672×941 원본 → 1280×720) 실제 JPEG(q88, progressive) 생성·검수 후 `public/images/posts/white-mold-on-houseplant-soil.jpg`로 배치, `pubDate`를 2026-12-17로 조정해 발행.
