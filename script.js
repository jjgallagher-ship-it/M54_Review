const characters = [

 { name: "Steve", img: "assets/Steve.png" },
 { name: "El Primo", img: "assets/El_Primo.png" },
];

const el = {
 c1Img: document.getElementById("char1-img"),
 c1Name: document.getElementById("char1-name"),
 c2Img: document.getElementById("char2-img"),
 c2Name: document.getElementById("char2-name"),
 vote1: document.getElementById("vote1"),
 vote2: document.getElementById("vote2"),     
};

function render() {
 el.c1Img.src = characters[0].img;
 el.c1Name.innerText = characters[0].name;
 el.c2Img.src = characters[1].img;
 el.c2Name.innerText = characters[1].name;
}

el.vote1.addEventListener("click", () => alert(characters[0].name + " got your vote!"));
el.vote2.addEventListener("click", () => alert(characters[1].name + " got your vote!"));

render();