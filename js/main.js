// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var menuBtn = document.getElementById("menuBtn");
var notif = document.getElementById("notif");
var notifBtn = document.getElementById("notifBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
notifBtn.onclick = function () {
  notif.classList.toggle("active");
  notifBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.addEventListener("click", function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
  if (event.target == notif) {
    notif.classList.remove("active");
    notifBtn.classList.remove("active");
    body.classList.remove("active");
  }
});
// menu end

const sidebarTabs = document.querySelectorAll(".sidebarTab");
sidebarTabs.forEach((sidebarTab) => {
  const sidebarBtn = sidebarTab.querySelector(".sidebarTab__btn");
  sidebarBtn.onclick = () => {
    sidebarTab.classList.toggle("active");
  };
});
