"use strict";

/**
 * Máy tính bỏ túi đơn giản.
 * Biểu thức được phân tích bằng bộ phân tích cú pháp đệ quy (không dùng eval)
 * nên chỉ chấp nhận số, + − × ÷ % và dấu ngoặc.
 */
(function () {
  var ERROR_TEXT = "Lỗi";
  var OPERATORS = ["+", "−", "×", "÷"];
  var KEY_TO_OPERATOR = { "+": "+", "-": "−", "*": "×", "x": "×", "X": "×", "/": "÷" };

  var expressionEl = document.getElementById("expression");
  var resultEl = document.getElementById("result");
  var keypad = document.querySelector(".keypad");

  var expression = "";
  var justEvaluated = false;
  var hasError = false;

  /* ---------- Bộ phân tích biểu thức ---------- */

  function tokenize(source) {
    var tokens = [];
    var index = 0;
    while (index < source.length) {
      var char = source.charAt(index);
      if (/[0-9.]/.test(char)) {
        var start = index;
        while (index < source.length && /[0-9.]/.test(source.charAt(index))) {
          index++;
        }
        var text = source.slice(start, index);
        if (text.split(".").length > 2 || text === ".") {
          throw new Error("Số không hợp lệ");
        }
        tokens.push({ type: "number", value: parseFloat(text) });
      } else if (OPERATORS.indexOf(char) !== -1 || char === "%" || char === "(" || char === ")") {
        tokens.push({ type: char });
        index++;
      } else {
        throw new Error("Ký tự không hợp lệ");
      }
    }
    return tokens;
  }

  function evaluateExpression(source) {
    var tokens = tokenize(source);
    var position = 0;

    function peek() {
      return position < tokens.length ? tokens[position].type : null;
    }

    function parseSum() {
      var value = parseProduct();
      while (peek() === "+" || peek() === "−") {
        var operator = tokens[position++].type;
        var right = parseProduct();
        value = operator === "+" ? value + right : value - right;
      }
      return value;
    }

    function parseProduct() {
      var value = parseUnary();
      while (peek() === "×" || peek() === "÷") {
        var operator = tokens[position++].type;
        var right = parseUnary();
        if (operator === "÷" && right === 0) {
          throw new Error("Không thể chia cho 0");
        }
        value = operator === "×" ? value * right : value / right;
      }
      return value;
    }

    function parseUnary() {
      if (peek() === "−") {
        position++;
        return -parseUnary();
      }
      if (peek() === "+") {
        position++;
        return parseUnary();
      }
      return parsePercent();
    }

    function parsePercent() {
      var value = parsePrimary();
      while (peek() === "%") {
        position++;
        value = value / 100;
      }
      return value;
    }

    function parsePrimary() {
      var token = tokens[position];
      if (!token) {
        throw new Error("Biểu thức chưa đầy đủ");
      }
      if (token.type === "number") {
        position++;
        return token.value;
      }
      if (token.type === "(") {
        position++;
        var value = parseSum();
        if (peek() !== ")") {
          throw new Error("Thiếu dấu ngoặc đóng");
        }
        position++;
        return value;
      }
      throw new Error("Biểu thức không hợp lệ");
    }

    var total = parseSum();
    if (position !== tokens.length) {
      throw new Error("Biểu thức không hợp lệ");
    }
    if (!isFinite(total)) {
      throw new Error("Kết quả vượt giới hạn");
    }
    return total;
  }

  /* ---------- Hỗ trợ định dạng & kiểm tra ---------- */

  function formatNumber(value) {
    var rounded = parseFloat(value.toPrecision(12));
    if (Object.is(rounded, -0)) {
      rounded = 0;
    }
    return String(rounded);
  }

  function lastChar() {
    return expression.charAt(expression.length - 1);
  }

  function endsWithOperand() {
    return /[0-9.)%]$/.test(expression);
  }

  function currentNumber() {
    var match = expression.match(/[0-9.]+$/);
    return match ? match[0] : "";
  }

  function countOf(char) {
    return expression.split(char).length - 1;
  }

  /** Tính kết quả tạm thời: bỏ toán tử thừa ở cuối và tự đóng ngoặc còn thiếu. */
  function previewValue() {
    var draft = expression.replace(/[+−×÷(]+$/, "");
    if (draft === "") {
      return null;
    }
    var missing = countOf("(") - countOf(")");
    for (var i = 0; i < missing; i++) {
      draft += ")";
    }
    try {
      return evaluateExpression(draft);
    } catch (error) {
      return null;
    }
  }

  /* ---------- Hiển thị ---------- */

  function formatExpression(source) {
    return source.replace(/([0-9.)%])([+−×÷])/g, "$1 $2 ");
  }

  function render() {
    expressionEl.textContent = expression === "" ? "" : formatExpression(expression) + (justEvaluated ? " =" : "");
    if (hasError) {
      resultEl.textContent = ERROR_TEXT;
      return;
    }
    if (expression === "") {
      resultEl.textContent = "0";
      return;
    }
    var preview = previewValue();
    if (preview !== null) {
      resultEl.textContent = formatNumber(preview);
    }
  }

  /* ---------- Thao tác nhập ---------- */

  function resetIfNeeded(keepResult) {
    if (hasError) {
      expression = "";
      hasError = false;
      justEvaluated = false;
      return;
    }
    if (justEvaluated) {
      expression = keepResult ? resultEl.textContent : "";
      justEvaluated = false;
    }
  }

  function inputDigit(digit) {
    resetIfNeeded(false);
    if (/[)%]$/.test(expression)) {
      expression += "×";
    }
    if (currentNumber() === "0") {
      expression = expression.slice(0, -1);
    }
    expression += digit;
    render();
  }

  function inputDecimal() {
    resetIfNeeded(false);
    if (/[)%]$/.test(expression)) {
      expression += "×";
    }
    var number = currentNumber();
    if (number.indexOf(".") !== -1) {
      return;
    }
    expression += number === "" ? "0." : ".";
    render();
  }

  function inputOperator(operator) {
    resetIfNeeded(true);
    if (expression === "" || lastChar() === "(") {
      if (operator === "−") {
        expression += operator;
      }
    } else if (OPERATORS.indexOf(lastChar()) !== -1) {
      var beforeLast = expression.charAt(expression.length - 2);
      if (beforeLast === "" || beforeLast === "(") {
        expression = expression.slice(0, -1);
        if (operator === "−") {
          expression += operator;
        }
      } else {
        expression = expression.slice(0, -1) + operator;
      }
    } else {
      expression += operator;
    }
    render();
  }

  function inputPercent() {
    resetIfNeeded(true);
    if (endsWithOperand()) {
      expression += "%";
    }
    render();
  }

  function inputParenthesis() {
    resetIfNeeded(false);
    var canClose = countOf("(") > countOf(")") && endsWithOperand();
    if (canClose) {
      expression += ")";
    } else {
      if (endsWithOperand()) {
        expression += "×";
      }
      expression += "(";
    }
    render();
  }

  function clearAll() {
    expression = "";
    justEvaluated = false;
    hasError = false;
    render();
  }

  function backspace() {
    if (hasError || justEvaluated) {
      clearAll();
      return;
    }
    expression = expression.slice(0, -1);
    render();
  }

  function calculate() {
    if (hasError || expression === "" || justEvaluated) {
      return;
    }
    var draft = expression.replace(/[+−×÷]+$/, "");
    var missing = countOf("(") - countOf(")");
    for (var i = 0; i < missing; i++) {
      draft += ")";
    }
    try {
      var value = evaluateExpression(draft);
      expression = draft;
      resultEl.textContent = formatNumber(value);
      justEvaluated = true;
      expressionEl.textContent = formatExpression(expression) + " =";
    } catch (error) {
      hasError = true;
      expressionEl.textContent = formatExpression(expression);
      resultEl.textContent = ERROR_TEXT;
    }
  }

  /* ---------- Sự kiện ---------- */

  keypad.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }
    var value = button.getAttribute("data-value");
    switch (button.getAttribute("data-action")) {
      case "digit":
        inputDigit(value);
        break;
      case "decimal":
        inputDecimal();
        break;
      case "operator":
        inputOperator(value);
        break;
      case "percent":
        inputPercent();
        break;
      case "parenthesis":
        inputParenthesis();
        break;
      case "clear":
        clearAll();
        break;
      case "equals":
        calculate();
        break;
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    var key = event.key;
    var handled = true;
    if (/^[0-9]$/.test(key)) {
      inputDigit(key);
    } else if (key === "." || key === ",") {
      inputDecimal();
    } else if (KEY_TO_OPERATOR.hasOwnProperty(key)) {
      inputOperator(KEY_TO_OPERATOR[key]);
    } else if (key === "%") {
      inputPercent();
    } else if (key === "(" || key === ")") {
      inputParenthesis();
    } else if (key === "Enter" || key === "=") {
      calculate();
    } else if (key === "Backspace") {
      backspace();
    } else if (key === "Escape" || key === "Delete" || key === "c" || key === "C") {
      clearAll();
    } else {
      handled = false;
    }
    if (handled) {
      event.preventDefault();
    }
  });

  render();
})();
