"use strict";

/**
 * Xử lý gửi và đặt lại biểu mẫu đăng ký Câu lạc bộ Lập trình Web.
 */
(function () {
  var form = document.getElementById("frmClb");
  var resultBox = document.getElementById("ketQua");
  var fullNameInput = document.getElementById("hoTen");
  var studentIdInput = document.getElementById("maSv");
  var classSelect = document.getElementById("lop");

  if (!form || !resultBox) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      resultBox.classList.add("d-none");
      resultBox.textContent = "";
      form.reportValidity();
      return;
    }

    var selectedSkill = form.querySelector('input[name="kn"]:checked');
    var skillText = selectedSkill ? selectedSkill.value : "";
    var fullName = fullNameInput.value.trim();
    var studentId = studentIdInput.value.trim();
    var className = classSelect.value;

    resultBox.textContent =
      "Đăng ký thành công: " +
      fullName +
      " (" +
      studentId +
      " - " +
      className +
      ") | Kỹ năng: " +
      skillText;
    resultBox.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
  });
})();
