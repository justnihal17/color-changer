const bodyData = document.querySelector("body")
const presentData = document.querySelector(".bg")
const colorData = document.querySelector(".color")
const randomBtn = document.querySelector(".btn1")
const submitBtn = document.querySelector(".btn2")



function colorChanger(clr) {
   bodyData.style.backgroundColor = clr
   presentData.innerText = clr
}


submitBtn.addEventListener("click", () => {
   colorChanger(colorData.value)
})

const colors = ["#FF5733", "#33FF57", "#3357FF", "#F1C40F", "#9B59B6",
   "#1ABC9C", "#E74C3C", "#2ECC71", "#3498DB", "#F39C12",
   "#8E44AD", "#16A085", "#D35400", "#27AE60", "#2980B9",
   "#C0392B", "#7D3C98", "#17A589", "#E67E22", "#2E86C1",
   "#AF7AC5", "#52BE80", "#5DADE2", "#F5B041", "#BB8FCE",
   "#48C9B0", "#DC7633", "#45B39D", "#85929E", "#F4D03F",
   "#A569BD", "#73C6B6", "#E59866", "#7FB3D5", "#D98880",
   "#82E0AA", "#C39BD3", "#AAB7B8", "#F7DC6F", "#73C6B6",
   "#B03A2E", "#229954", "#1F618D", "#CA6F1E", "#884EA0",
   "#148F77", "#BA4A00", "#2471A3", "#D4AC0D", "#566573"
]

randomBtn.addEventListener("click", () => {
   colorChanger(colors[Math.floor(Math.random() * colors.length)])
})