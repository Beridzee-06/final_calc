const main = document.getElementById("main");
const body = document.body;
const footer = document.getElementById("section");

const white = document.querySelectorAll(".white");

const button0 = document.getElementById("button0");
const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");
const button3 = document.getElementById("button3");
const button4 = document.getElementById("button4");
const button5 = document.getElementById("button5");
const button6 = document.getElementById("button6");
const button7 = document.getElementById("button7");
const button8 = document.getElementById("button8");
const button9 = document.getElementById("button9");

const buttonPlus = document.getElementById("buttonPlus");
const buttonMinus = document.getElementById("buttonMinus");
const buttonMultiply = document.getElementById("buttonMultiply");
const buttonDivide = document.getElementById("buttonDivide");

const buttonPoint = document.getElementById("buttonPoint");
const buttonDel = document.getElementById("buttonDel");
const buttonReset = document.getElementById("buttonReset");
const buttonEqual = document.getElementById("buttonEqual");

const changeTheme = document.getElementById("changeTheme");
const ball = document.getElementById("ball");

let count = 0;

changeTheme.addEventListener("click", function () {
  count++;

  if (count % 3 == 0) {
    ball.style = "";
    changeTheme.style = "";
    main.style = "";
    body.style = "";
    footer.style = "";

    white.forEach(function (item) {
      item.style.color = "";
    });
  } else if (count % 3 == 1) {
    ball.style.marginLeft = "2.3rem";
    ball.style.background = "#C85402";

    changeTheme.style.background = "#D2CDCD";
    main.style.background = "#EEEEEE";
    body.style.background = "#E6E6E6";
    footer.style.background = "#D2CDCD";

    white.forEach(function (item) {
      item.style.color = "#36362C";
    });
  } else {
    ball.style.marginLeft = "4.5rem";
    ball.style.background = "#00DED0";

    changeTheme.style.background = "#1E0936";
    main.style.background = "#1E0936";
    body.style.background = "#17062A";
    footer.style.background = "#1E0936";
  }

  localStorage.setItem("theme", count);
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  count = Number(savedTheme);

  if (count % 3 == 1) {
    ball.style.marginLeft = "2.3rem";
    ball.style.background = "#C85402";

    changeTheme.style.background = "#D2CDCD";
    main.style.background = "#EEEEEE";
    body.style.background = "#E6E6E6";
    footer.style.background = "#D2CDCD";

    white.forEach(function (item) {
      item.style.color = "#36362C";
    });
  } else if (count % 3 == 2) {
    ball.style.marginLeft = "4.5rem";
    ball.style.background = "#00DED0";

    changeTheme.style.background = "#1E0936";
    main.style.background = "#1E0936";
    body.style.background = "#17062A";
    footer.style.background = "#1E0936";
  }
}

function addNumber(num) {
  main.textContent += num;
}

button0.onclick = function () {
  addNumber(0);
};
button1.onclick = function () {
  addNumber(1);
};
button2.onclick = function () {
  addNumber(2);
};
button3.onclick = function () {
  addNumber(3);
};
button4.onclick = function () {
  addNumber(4);
};
button5.onclick = function () {
  addNumber(5);
};
button6.onclick = function () {
  addNumber(6);
};
button7.onclick = function () {
  addNumber(7);
};
button8.onclick = function () {
  addNumber(8);
};
button9.onclick = function () {
  addNumber(9);
};

function addOperator(op) {
  if (main.textContent.length == 0) return;

  const last = main.textContent[main.textContent.length - 1];

  if (last == "+" || last == "-" || last == "*" || last == "/" || last == ".") {
    main.textContent = main.textContent.slice(0, -1) + op;
  } else {
    main.textContent += op;
  }
}

buttonPlus.onclick = function () {
  addOperator("+");
};

buttonMinus.onclick = function () {
  addOperator("-");
};

buttonMultiply.onclick = function () {
  addOperator("*");
};

buttonDivide.onclick = function () {
  addOperator("/");
};

buttonPoint.onclick = function () {
  const text = main.textContent;

  const lastPlus = text.lastIndexOf("+");
  const lastMinus = text.lastIndexOf("-");
  const lastMultiply = text.lastIndexOf("*");
  const lastDivide = text.lastIndexOf("/");

  const lastOperator = Math.max(lastPlus, lastMinus, lastMultiply, lastDivide);

  const currentNumber = text.slice(lastOperator + 1);

  if (!currentNumber.includes(".")) {
    main.textContent += ".";
  }
};

buttonDel.onclick = function () {
  main.textContent = main.textContent.slice(0, -1);
};

buttonReset.onclick = function () {
  main.textContent = "";
};

buttonEqual.onclick = function () {
  if (main.textContent == "") return;

  try {
    main.textContent = eval(main.textContent);
  } catch {
    main.textContent = "Error";
  }
};

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    addNumber(key);
    return;
  }

  if (key == "+" || key == "-" || key == "*" || key == "/") {
    addOperator(key);
    return;
  }

  if (key == ".") {
    buttonPoint.click();
    return;
  }

  if (key == "Backspace") {
    buttonDel.click();
    return;
  }

  if (key == "Delete") {
    buttonReset.click();
    return;
  }

  if (key == "Enter" || key == "=") {
    buttonEqual.click();
    return;
  }
});
