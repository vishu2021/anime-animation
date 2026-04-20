var animation = anime
  .timeline({
    easing: "easeInOutExpo",
    direction: "alternate",
    loop: true
  })
  .add(
    {
      targets: ".animate-box ",
      background: "#424242",
      borderRadius: ["10%", "50%"]
    },
    0
  )
  .add({ targets: ".sun-circle", fill: "#e8eaf6" }, 0)
  .add({ targets: ".sun-rays", stroke: "#424242" }, 0)
  .add(
    {
      targets: ".moon-shadow",
      fill: "#424242",
      translateX: [108, 0],
      translateY: [-8, 0],
      scale: [0, 1]
    },
    0
  )
  .add({ targets: ".svg-container", rotate: [40, 0] }, 0)
  .add({ targets: "body", background: "#212121" }, 0);
