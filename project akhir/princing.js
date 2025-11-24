// const tabReg = document.getElementById("tab-reguler");
// const tabPre = document.getElementById("tab-premiere");

// const contentReg = document.getElementById("content-reguler");
// const contentPre = document.getElementById("content-premiere");

// tabReg.addEventListener("click", () => {
//   tabReg.classList.add("active");
//   tabPre.classList.remove("active");

//   contentReg.classList.remove("hidden");
//   contentPre.classList.add("hidden");
// });

// tabPre.addEventListener("click", () => {
//   tabPre.classList.add("active");
//   tabReg.classList.remove("active");

//   contentPre.classList.remove("hidden");
//   contentReg.classList.add("hidden");
// });

const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {

    // remove active on btns
    tabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tabTarget = btn.getAttribute("data-tab");

    // hide other tabs
    contents.forEach(content => {
      content.classList.remove("active");
      if (content.id === tabTarget) {
        content.classList.add("active");
      }
    });

  });
});


// Badge hover effect
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const b = card.querySelector('.badge');
    if (b) b.style.transform = 'translateY(-2px) scale(1.02)';
  });

  card.addEventListener('mouseleave', () => {
    const b = card.querySelector('.badge');
    if (b) b.style.transform = '';
  });
});
