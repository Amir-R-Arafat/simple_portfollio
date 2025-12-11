// Mobile menu toggle
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// Close menu when a link is clicked (on mobile)
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Enable smooth scrolling (supported in modern browsers)
document.documentElement.style.scrollBehavior = "smooth";

// ----- Simple calendar (current month) -----
const calMonthName = document.getElementById("cal-month-name");
const calYearNum = document.getElementById("cal-year-num");
const calDaysContainer = document.getElementById("cal-days");

if (calMonthName && calYearNum && calDaysContainer) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-11

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  calMonthName.textContent = monthNames[month].toUpperCase();
  calYearNum.textContent = year;

  // First day of month (0 = Sun)
  const firstDay = new Date(year, month, 1).getDay();
  // Number of days in month
  const lastDate = new Date(year, month + 1, 0).getDate();

  let cells = [];

  // Leading empty cells
  for (let i = 0; i < firstDay; i++) {
    cells.push('<span class="empty"></span>');
  }

  // Actual days
  for (let d = 1; d <= lastDate; d++) {
    const isToday =
      d === now.getDate() &&
      year === now.getFullYear() &&
      month === now.getMonth();

    cells.push(
      `<span class="${isToday ? "today" : ""}">${d}</span>`
    );
  }

  calDaysContainer.innerHTML = cells.join("");
}
