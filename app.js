function renderLectures() {
  const container = document.getElementById("lecture-list");

  container.innerHTML = lectures
    .map(
      (lecture) => `
      <article class="lecture-card" id="${lecture.id}">
        <div class="lecture-card-header">
          <h2>${lecture.title}</h2>
          ${lecture.subtitle ? `<p class="lecture-subtitle">${lecture.subtitle}</p>` : ""}
          ${lecture.room ? `<span class="room-badge">Room: ${lecture.room}</span>` : ""}
        </div>
        <div class="lecture-links">
          <a href="${lecture.links.instructor}" class="link-btn link-btn-instructor" target="_blank" rel="noopener noreferrer">
            <span class="link-icon">👨‍🏫</span>
            <span class="link-text">
              <strong>강사 접속</strong>
              <small>관리자 페이지로 이동</small>
            </span>
            <span class="link-arrow">→</span>
          </a>
          <a href="${lecture.links.student}" class="link-btn link-btn-student" target="_blank" rel="noopener noreferrer">
            <span class="link-icon">🎓</span>
            <span class="link-text">
              <strong>학생 접속</strong>
              <small>참여 페이지로 이동</small>
            </span>
            <span class="link-arrow">→</span>
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

renderLectures();
