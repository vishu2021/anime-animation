const controls = document.querySelector(".controls");

const loadinAction = document.querySelector("#loadingAction");
const loadingValue = document.querySelector("#loadingValue");

const startAnimeBtn = document.querySelector("#startAnime");
const pausePlayBtn = document.querySelector("#pausePlay");

const mint = "#18FF92";
const lightBlue = "#a4def6";
const blue = "#2d83a8";
const black = "#01070d";

let tl;

controls.addEventListener("click", (e) => {
  const trg = e.target;
  if (trg.id === "startAnime") {
    const action = trg.dataset.value;
    const tl = createTimeline(action);
    starterConfig(action, tl);
    drawing(action, tl);
    tl.play();
  }
  if (trg.id === "pausePlay") {
    const currAction = trg.dataset.value;
    currAction === "pause" ? tl.pause() : tl.play();
    pausePlayBtn.classList.toggle("fa-play");
    pausePlayBtn.classList.toggle("fa-pause");
    startAnimeBtn.classList.toggle("btn-muted");
    currAction === "pause"
      ? (pausePlayBtn.dataset.value = "play")
      : (pausePlayBtn.dataset.value = "pause");
  }
});

function createTimeline(action) {
  const isLoading = action === "load";
  tl = anime.timeline({
    easing: "linear",
    autoplay: false,
    begin: function (anim) {
      isLoading
        ? (loadinAction.innerHTML = "loading: ")
        : (loadinAction.innerHTML = "unloading: ");
      isLoading
        ? startAnimeBtn.classList.add("btn-load-active")
        : startAnimeBtn.classList.add("btn-unload-active");

      pausePlayBtn.classList.remove("btn-muted");
    },
    update: function (anim) {
      isLoading
        ? (loadingValue.textContent = `${Math.round(anim.progress)}%`)
        : (loadingValue.textContent = `${100 - Math.round(anim.progress)}%`);
    },
    loopComplete: function (anim) {
      isLoading
        ? (loadingValue.textContent = `completed!`)
        : (loadinAction.innerHTML = "loading: ");
      isLoading
        ? (startAnimeBtn.dataset.value = "unload")
        : (startAnimeBtn.dataset.value = "load");
      isLoading
        ? (startAnimeBtn.textContent = "unload")
        : (startAnimeBtn.textContent = "load");

      startAnimeBtn.classList.remove("btn-load-active");
      startAnimeBtn.classList.remove("btn-unload-active");

      pausePlayBtn.classList.add("btn-muted");
    }
  });
  return tl;
}
function starterConfig(action, tl) {
  const isLoading = action === "load";
  tl.set("path", {
    fill: isLoading ? black : blue,
    stroke: isLoading ? mint : lightBlue
  })
    .set("#line", {
      scale: isLoading ? 1 : 0,
      borderColor: isLoading ? mint : blue
    })
    .set(".char", {
      opacity: isLoading ? 1 : 0,
      color: isLoading ? mint : blue
    });
}
function drawing(action, tl) {
  const isLoading = action === "load";

  tl.add({
    duration: 4500,
    targets: "path",
    strokeDashoffset: [anime.setDashoffset, 0],
    delay: function (el, i) {
      return i * 200;
    },
    fill: isLoading ? blue : black,
    stroke: isLoading ? lightBlue : mint
  })
    .add(
      {
        duration: 7000,
        targets: ".loading",
        color: isLoading ? lightBlue : mint
      },
      0
    )
    .add(
      {
        duration: 1200,
        targets: ".char",
        opacity: isLoading ? 0 : 1,
        color: isLoading ? blue : mint
      },
      0
    )
    .add(
      {
        duration: 5000,
        targets: "#line",
        scale: isLoading ? 0 : 1,
        borderColor: isLoading ? blue : mint
      },
      2300
    );
}