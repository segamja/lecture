# Lecture Portal

강의 접속 안내 페이지입니다. 강사와 학생이 각각의 접속 링크를 쉽게 찾을 수 있습니다.

## 배포 URL

GitHub Pages: https://segamja.github.io/lecture/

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
