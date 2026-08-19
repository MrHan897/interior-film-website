# 배포 가이드

## 필수 환경변수

배포 플랫폼의 암호화된 환경변수 저장소에 다음 값을 직접 등록합니다. 실제 값은 소스, 문서, 채팅, 배포 압축파일에 기록하지 않습니다.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (서버 전용)
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD` (12자 이상 권장)
- `JWT_SECRET` (32바이트 이상의 무작위 값)

키를 설정한 뒤 `npm run build`를 실행하고 `/api/health`가 민감한 값을 노출하지 않는지 확인합니다.

## 노출 사고 대응

1. Supabase에서 노출된 서비스 역할 키를 즉시 폐기하고 새 키를 발급합니다.
2. 접근 로그와 데이터 변경 내역을 감사합니다.
3. 새 키는 배포 플랫폼에만 등록합니다.
4. 이전 키가 포함된 Git 기록은 협업자에게 공지한 후 별도 승인된 절차로 정리합니다.

`.env*`, 로그인 요청 샘플, 빌드·배포 압축파일은 Git에 커밋하지 않습니다.
