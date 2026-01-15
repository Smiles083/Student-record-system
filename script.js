const nameInput = document.getElementById("studentName");
const mathInput = document.getElementById("mathScore");
const engInput = document.getElementById("englishScore");
const sciInput = document.getElementById("scienceScore");

const outName = document.getElementById("outName");
const outMath = document.getElementById("outMath");
const outEng = document.getElementById("outEng");
const outSci = document.getElementById("outSci");

const submitBtn = document.getElementById("submitBtn");
const viewBtn = document.getElementById("viewBtn");
const avgBtn = document.getElementById("avgBtn");

const status = document.getElementById("status");

let student = {};

function clearStatus() {
  setTimeout(() => (status.textContent = ""), 2000);
}

function getGrade(avg) {
  if (avg >= 70) return "A";
  if (avg >= 60) return "B";
  if (avg >= 50) return "C";
  if (avg >= 40) return "D";
  return "F";
}

submitBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const math = Number(mathInput.value);
  const eng = Number(engInput.value);
  const sci = Number(sciInput.value);

  if (
    !name ||
    math < 1 ||
    math > 100 ||
    eng < 1 ||
    eng > 100 ||
    sci < 1 ||
    sci > 100
  ) {
    status.textContent = "Please fill all fields correctly.";
    status.style.color = "red";
    clearStatus();
    return;
  }

  student = { name, math, eng, sci };

  outName.textContent = name;
  outMath.textContent = math;
  outEng.textContent = eng;
  outSci.textContent = sci;

  status.textContent = `Record for ${name} saved successfully.`;
  status.style.color = "green";

  nameInput.value = "";
  mathInput.value = "";
  engInput.value = "";
  sciInput.value = "";

  clearStatus();
});

viewBtn.addEventListener("click", function () {
  if (!student.name) {
    status.textContent = "No record found. Submit info first.";
    status.style.color = "red";
    clearStatus();
    return;
  }

  status.textContent = `Student: ${student.name} | Math: ${student.math} | English: ${student.eng} | Science: ${student.sci}`;
  status.style.color = "blue";
  clearStatus();
});

avgBtn.addEventListener("click", function () {
  if (!student.name) {
    status.textContent = "No record found. Submit info first.";
    status.style.color = "red";
    clearStatus();
    return;
  }

  const average = ((student.math + student.eng + student.sci) / 3).toFixed(2);
  const grade = getGrade(average);

  status.textContent = `Average Score: ${average} | Grade: ${grade}`;
  status.style.color = "purple";
  clearStatus();
});
