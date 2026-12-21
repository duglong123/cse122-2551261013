(function () {
  "use strict";

  var h1 = document.getElementById("h1");
  var h2 = document.getElementById("h2");
  var m1 = document.getElementById("m1");
  var m2 = document.getElementById("m2");
  var s1 = document.getElementById("s1");
  var s2 = document.getElementById("s2");
  var colons = document.querySelectorAll(".colon-img");
  var greetingEl = document.getElementById("greeting");
  var srText = document.getElementById("clock-sr-text");

  function digitFile(digit) {
    return "images/0" + digit + ".gif";
  }

  function setDigit(imgEl, digit, label) {
    var src = digitFile(digit);
    if (imgEl.getAttribute("src") !== src) {
      imgEl.setAttribute("src", src);
    }
    imgEl.setAttribute("alt", label + ": " + digit);
  }

  function padTwo(value) {
    return value < 10 ? "0" + value : String(value);
  }

  function getGreeting(hours) {
    if (hours < 12) {
      return "Chào buổi sáng";
    }
    if (hours < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function capNhat() {
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();

    setDigit(h1, Math.floor(hours / 10), "Chữ số hàng chục của giờ");
    setDigit(h2, hours % 10, "Chữ số hàng đơn vị của giờ");
    setDigit(m1, Math.floor(minutes / 10), "Chữ số hàng chục của phút");
    setDigit(m2, minutes % 10, "Chữ số hàng đơn vị của phút");
    setDigit(s1, Math.floor(seconds / 10), "Chữ số hàng chục của giây");
    setDigit(s2, seconds % 10, "Chữ số hàng đơn vị của giây");

    var isDim = seconds % 2 === 1;
    colons.forEach(function (colon) {
      colon.classList.toggle("is-dim", isDim);
    });

    greetingEl.textContent = getGreeting(hours);
    srText.textContent = padTwo(hours) + ":" + padTwo(minutes) + ":" + padTwo(seconds);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
