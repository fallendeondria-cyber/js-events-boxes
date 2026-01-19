/* =====================================================
   1️⃣ Run code after DOM is fully loaded
===================================================== */
document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     2️⃣ Get DOM elements
  ===================================================== */
  const boxContainer = document.getElementById("box-container");
  const newBoxButton = document.getElementById("new-box-button");
  const colorForm = document.getElementById("color-form");
  const colorInput = document.getElementById("color-input");

  /* =====================================================
     3️⃣ Variables for box color & unique ID counter
  ===================================================== */
  let boxColor = "gray";
  let boxIdCounter = 1;

  /* =====================================================
     4️⃣ Handle color form submission
     - Sets color for ALL boxes
     - Saves color for future boxes
  ===================================================== */
  colorForm.addEventListener("submit", function (e) {
    e.preventDefault();

    boxColor = colorInput.value;

    document.querySelectorAll(".box").forEach(box => {
      box.style.backgroundColor = boxColor;
    });

    colorInput.value = "";
  });

  /* =====================================================
     5️⃣ Function to create a new box
  ===================================================== */
  function addNewBox() {
    const box = document.createElement("div");

    box.classList.add("box");
    box.style.backgroundColor = boxColor;

    box.textContent = boxIdCounter;
    box.dataset.id = boxIdCounter;

    boxContainer.appendChild(box);
    boxIdCounter++;
  }

  /* =====================================================
     6️⃣ Add box on button click
  ===================================================== */
  newBoxButton.addEventListener("click", addNewBox);

  /* =====================================================
     7️⃣ Remove box on double click
  ===================================================== */
  document.addEventListener("dblclick", function (e) {
    if (e.target.classList.contains("box")) {
      e.target.remove();
    }
  });

  /* =====================================================
     8️⃣ Show page coordinates on hover
  ===================================================== */
  document.addEventListener("mouseover", function (e) {
    if (e.target.classList.contains("box")) {
      e.target.textContent = `X: ${e.pageX}, Y: ${e.pageY}`;
    }
  });

  /* =====================================================
     9️⃣ Restore box ID when mouse leaves
  ===================================================== */
  document.addEventListener("mouseout", function (e) {
    if (e.target.classList.contains("box")) {
      e.target.textContent = e.target.dataset.id;
    }
  });

  /* =====================================================
     🔟 Add box when "N" key is pressed
     - Ignore if typing in color input
  ===================================================== */
  document.addEventListener("keydown", function (e) {
    if (
      (e.key === "n" || e.key === "N") &&
      document.activeElement !== colorInput
    ) {
      addNewBox();
    }
  });

});
