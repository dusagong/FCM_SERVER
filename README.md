# Push Notification Server

FCM 푸시알림을 위한 간단한 테스트용 Node.js 서버

## 설정

1. 의존성 설치:
```bash
npm install
```

2. Firebase 서비스 계정 키 파일을 `firebase-service-account.json`으로 저장

3. 서버 실행:
```bash
npm start
# 또는 개발모드로
npm run dev
```

## API 엔드포인트

- `GET /` - API 문서
- `POST /send-notification` - 특정 토큰으로 알림 전송
- `POST /send-topic-notification` - 토픽으로 알림 전송
- `POST /subscribe-to-topic` - 토픽 구독
- `POST /unsubscribe-from-topic` - 토픽 구독 해제
- `GET /health` - 서버 상태 확인

## 사용 예시

```bash
# 특정 디바이스로 알림 전송
curl -X POST http://localhost:3000/send-notification \
  -H "Content-Type: application/json" \
  -d '{
    "token": "DEVICE_TOKEN",
    "title": "테스트 알림",
    "body": "푸시알림 테스트입니다",
    "data": {"key": "value"}
  }'

# 토픽으로 알림 전송
curl -X POST http://localhost:3000/send-topic-notification \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "general",
    "title": "공지사항",
    "body": "모든 사용자에게 전송되는 알림",
    "data": {"type": "announcement"}
  }'
```
