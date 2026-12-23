"use strict";

/**
 * Kiểm tra dữ liệu biểu mẫu đăng ký phía trình duyệt.
 * Mỗi trường có một hàm kiểm tra trả về chuỗi lỗi (hoặc "" nếu hợp lệ).
 */
(function () {
  var form = document.getElementById("signup-form");
  var result = document.getElementById("form-result");

  var fullname = document.getElementById("fullname");
  var email = document.getElementById("email");
  var password = document.getElementById("password");
  var confirmPassword = document.getElementById("confirm-password");

  var EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  function validateFullname(value) {
    var name = value.trim();
    if (name === "") {
      return "Họ và tên không được để trống";
    }
    if (name.length < 2) {
      return "Họ và tên phải có ít nhất 2 ký tự";
    }
    return "";
  }

  function validateEmail(value) {
    var text = value.trim();
    if (text === "") {
      return "Email không được để trống";
    }
    var at = text.indexOf("@");
    if (at === -1) {
      return "Email không hợp lệ (thiếu ký tự @)";
    }
    if (at === 0) {
      return "Email không hợp lệ (thiếu tên người dùng trước @)";
    }
    if (at === text.length - 1) {
      return "Email không hợp lệ (thiếu tên miền)";
    }
    if (!EMAIL_PATTERN.test(text)) {
      return "Email không hợp lệ (tên miền hoặc ký tự không đúng định dạng)";
    }
    return "";
  }

  function validatePassword(value) {
    if (value === "") {
      return "Mật khẩu không được để trống";
    }
    if (value.length < 6) {
      return "Mật khẩu phải có ít nhất 6 ký tự";
    }
    return "";
  }

  function validateConfirmPassword(value) {
    if (value === "") {
      return "Vui lòng nhập lại mật khẩu";
    }
    if (value !== password.value) {
      return "Mật khẩu xác nhận không khớp";
    }
    return "";
  }

  var fields = [
    { input: fullname, validate: validateFullname },
    { input: email, validate: validateEmail },
    { input: password, validate: validatePassword },
    { input: confirmPassword, validate: validateConfirmPassword }
  ];

  function showState(input, error) {
    var message = document.getElementById(input.id + "-message");
    var isValid = error === "";

    input.classList.toggle("ok", isValid);
    input.classList.toggle("loi", !isValid);
    input.setAttribute("aria-invalid", String(!isValid));

    message.className = "tb " + (isValid ? "ok" : "loi");
    message.textContent = isValid ? "✓ Hợp lệ" : "✗ " + error;
    return isValid;
  }

  function checkField(field) {
    return showState(field.input, field.validate(field.input.value));
  }

  function hasBeenChecked(input) {
    return input.classList.contains("ok") || input.classList.contains("loi");
  }

  fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      result.textContent = "";
      checkField(field);
      // Đổi mật khẩu thì phải đối chiếu lại ô xác nhận (nếu đã kiểm tra trước đó).
      if (field.input === password && hasBeenChecked(confirmPassword)) {
        checkField(fields[3]);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var firstInvalid = null;
    fields.forEach(function (field) {
      if (!checkField(field) && firstInvalid === null) {
        firstInvalid = field.input;
      }
    });

    if (firstInvalid !== null) {
      result.textContent = "";
      firstInvalid.focus();
      return;
    }

    result.textContent = "Đăng ký thành công! Chào mừng " + fullname.value.trim() + ".";
  });
})();
