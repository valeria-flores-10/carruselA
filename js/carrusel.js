var imagenes =[
    "img/charles.jpg",
    "img/ferrari.webp",
    "img/carlos.webp",
    "img/carlos2.jpg",
    "img/team.jpg",
];
var i =0;

document.getElementById("siguiente").addEventListener("click", () =>{
    if(i < 4){
        i++;
    }
   document.getElementById("img").setAttribute("src", imagenes[i])
})

document.getElementById("anterior").addEventListener("click", () =>{
    if(i > 0){
        i--;
    }
    document.getElementById("img").setAttribute("src", imagenes[i])
})