# Lecture Portal

강의 접속 안내 페이지입니다. 강사와 학생이 각각의 접속 링크를 쉽게 찾을 수 있습니다.

## 배포 URL

- **Vercel (운영)**: https://lecture-portal-three.vercel.app/
- **GitHub 저장소**: https://github.com/segamja/lecture

### GitHub Pages 활성화 (선택)

GitHub Pages를 사용하려면 [저장소 Settings → Pages](https://github.com/segamja/lecture/settings/pages)에서 **Source: GitHub Actions**를 선택한 뒤, Actions 워크플로우를 다시 실행하세요.

## 강의 추가 방법

`lectures.js` 파일에 강의 정보를 추가하세요.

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
