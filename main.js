let controlButton = document.querySelector(".control-buttons");
document.querySelector(".control-buttons").onclick = function () {
  let name = prompt("Please Enter Your Name");
  document.getElementById("wellcome").play();
  if (name === "") {
    document.querySelector(".name span").innerHTML = "UK";
  } else {
    document.querySelector(".name span").innerHTML = name;
  }
  controlButton.remove();
  blocksArray.filter((E) => E.classList.add("is-flipped"));
  mmfunc();
};

function mmfunc() {
  setTimeout(() => {
    blocksArray.filter((E) => E.classList.remove("is-flipped"));
  }, 4000);
}

//part Two
let duration = 1000;

let memoryGameBlock = document.querySelector(".memory-game-block");
console.log(memoryGameBlock);

let blocksArray = [...Array.from(memoryGameBlock.children)];
console.log(blocksArray);

let orderRange = [...Array.from(memoryGameBlock.children).keys()]; // Iwant To Make This Array Suffle
console.log(orderRange);
suffle(orderRange); // shuffled

blocksArray.forEach((block, index) => {
  // Add Order After Imake Suffle
  block.style.order = orderRange[index];

  //The Click Function
  block.addEventListener("click", function () {
    flippedFunc(block);
  });
});

function suffle(array) {
  let current = array.length;
  let temp;
  let random;

  while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;

    temp = array[current];
    array[current] = array[random];
    array[random] = temp;
  }
  return array;
}

function flippedFunc(selectedBlock) {
  selectedBlock.classList.add("is-flipped");

  let allflippedBlocks = blocksArray.filter((Ele) =>
    Ele.classList.contains("is-flipped")
  );
  if (allflippedBlocks.length === 2) {
    stopCliking();
    matchedBlockFunction(allflippedBlocks[0], allflippedBlocks[1]);
  }
  // else {
  //   matchedBlockFunction(allflippedBlocks[0], allflippedBlocks[1]);
  // }
}

function stopCliking() {
  memoryGameBlock.classList.add("no-clicking");

  setTimeout(() => {
    memoryGameBlock.classList.remove("no-clicking");
  }, duration);
}

function matchedBlockFunction(eleOne, eleTwo) {
  let trieshtml = document.querySelector(".tries span");
  if (eleOne.dataset.tecnology === eleTwo.dataset.tecnology) {
    eleOne.classList.remove("is-flipped");
    eleTwo.classList.remove("is-flipped");
    eleOne.classList.add("has-match");
    eleTwo.classList.add("has-match");
    document.getElementById("success").play();
    let newArray = blocksArray.filter((E) => E.classList.contains("has-match"));
    if (newArray.length === 16) {
      submit();
    }
  } else {
    trieshtml.innerHTML = parseInt(trieshtml.innerHTML) + 1;
    setTimeout(() => {
      eleOne.classList.remove("is-flipped");
      eleTwo.classList.remove("is-flipped");
    }, 1300);
    document.getElementById("fail").play();
  }
}

//Submit The Game
let end = document.getElementById("end");
function submit() {
  end.style.display = "block";
  document.getElementById("finalaoudio").play();
  end.addEventListener("click", function () {
    end.style.display = "none";
    window.location.reload();
  });
}
