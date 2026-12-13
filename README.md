# TDD, Coverage & Playwright E2E Practice

- **Unit Test & Coverage:** Jest 80% 이상 커버리지 임계치 강제 및 CI 자동 실행
- **TDD History:** 핵심 기능 5종 `test: [RED]` -> `feat: [GREEN]` -> `refactor: [REFACTOR]` 커밋 기록 (`git log --oneline`)
- **Legacy Refactoring:** `src/legacyDiscount.js` 특성화 테스트 보강 후 구조 개선 검증
- **Playwright E2E:** 정상 E2E 검증 및 실패 시 `playwright-failure-screenshot` CI 아티팩트 자동 저장
