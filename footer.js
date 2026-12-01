
document.addEventListener("DOMContentLoaded", function () {
  const footer = document.querySelector("footer");
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer-logo">LUMION</div>
    <p>나를 알아가는 배움, 함께 성장하는 시간.</p>
    <p>부산·경남 지역 강연 프로젝트</p>
    <p style="margin-top:16px;">
      <a href="mailto:Cohort.schedule@gmail.com"
         style="color:inherit; text-decoration:none;">
        ✉ Cohort.schedule@gmail.com
      </a>
    </p>
    <div class="footer-line"></div>
    <small>© ${new Date().getFullYear()} LUMION. All rights reserved.</small>
  `;
});
