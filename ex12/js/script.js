(function () {
  "use strict";

  var form = document.getElementById("formlich");
  var result = document.getElementById("ketqua");
  var greeting = document.getElementById("loi-chao");
  var errorBox = document.getElementById("form-error");
  var dayInput = document.getElementById("input-day");
  var monthInput = document.getElementById("input-month");
  var yearInput = document.getElementById("input-year");

  var yearEl = result.querySelector(".nam");
  var monthEl = result.querySelector(".thang");
  var dayEl = result.querySelector(".ngay");
  var weekdayEl = result.querySelector(".thu");

  var weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

  function buildDate(year, month, day) {
    var date = new Date(2000, 0, 1);
    date.setFullYear(year, month - 1, day);
    var isReal = date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;
    return isReal ? date : null;
  }

  function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function getGreeting(hours) {
    if (hours < 12) {
      return "Chào buổi sáng!";
    }
    if (hours < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function showError(message, invalidInputs) {
    errorBox.textContent = message;
    errorBox.hidden = false;
    [dayInput, monthInput, yearInput].forEach(function (input) {
      input.setAttribute("aria-invalid", invalidInputs.indexOf(input) !== -1 ? "true" : "false");
    });
  }

  function clearError() {
    errorBox.textContent = "";
    errorBox.hidden = true;
    [dayInput, monthInput, yearInput].forEach(function (input) {
      input.removeAttribute("aria-invalid");
    });
  }

  function renderCalendar(date) {
    yearEl.textContent = date.getFullYear();
    monthEl.textContent = "Tháng " + (date.getMonth() + 1);
    dayEl.textContent = date.getDate();
    weekdayEl.textContent = capitalize(weekdayFormatter.format(date));
  }

  function parseField(input) {
    var raw = input.value.trim();
    return /^\d+$/.test(raw) ? parseInt(raw, 10) : NaN;
  }

  function handleSubmit(event) {
    event.preventDefault();

    var day = parseField(dayInput);
    var month = parseField(monthInput);
    var year = parseField(yearInput);

    if (isNaN(day) || isNaN(month) || isNaN(year)) {
      showError("Vui lòng nhập đủ Ngày, Tháng, Năm bằng số nguyên.", [dayInput, monthInput, yearInput]);
      return;
    }
    if (year < 1 || year > 9999) {
      showError("Năm phải nằm trong khoảng từ 1 đến 9999.", [yearInput]);
      return;
    }
    if (month < 1 || month > 12) {
      showError("Tháng phải nằm trong khoảng từ 1 đến 12.", [monthInput]);
      return;
    }

    var date = buildDate(year, month, day);
    if (!date) {
      showError("Ngày " + day + "/" + month + "/" + year + " không tồn tại trong lịch.", [dayInput, monthInput, yearInput]);
      return;
    }

    clearError();
    renderCalendar(date);
  }

  greeting.textContent = getGreeting(new Date().getHours());

  var today = new Date();
  dayInput.value = today.getDate();
  monthInput.value = today.getMonth() + 1;
  yearInput.value = today.getFullYear();
  renderCalendar(today);

  form.addEventListener("submit", handleSubmit);
})();