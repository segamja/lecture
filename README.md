# 강의 접속 안내

강사와 학생이 각각의 접속 링크를 쉽게 찾을 수 있는 안내 페이지입니다.

**접속 페이지:** https://lecture-portal-three.vercel.app/

---

## 진행 중인 강의

### 서울대학교 영재키움프로젝트

**나만의 레벨업 프로젝트** · Room: `ZUU7GL`

| 구분 | 접속 링크 |
|------|-----------|
| 👨‍🏫 강사 | https://my-levelup-ai.vercel.app/admin/auth?room=ZUU7GL |
| 🎓 학생 | https://my-levelup-ai.vercel.app/join?room=ZUU7GL |

---

## 강의 추가 방법

`lectures.js`에 강의 정보를 추가한 뒤, 이 README의 **진행 중인 강의** 섹션도 함께 업데이트하세요.

```js
{
  id: "unique-id",
  title: "강의 제목",
  subtitle: "부제목 (선택)",
  room: "ROOM_CODE",
  links: {
    instructor: "강사 접속 URL",
    student: "학생 접속 URL",
  },
}
```

## 배포

- **Vercel (운영)**: https://lecture-portal-three.vercel.app/
- **GitHub 저장소**: https://github.com/segamja/lecture

GitHub Pages를 사용하려면 [저장소 Settings → Pages](https://github.com/segamja/lecture/settings/pages)에서 **Source: GitHub Actions**를 선택한 뒤, Actions 워크플로우를 다시 실행하세요.
