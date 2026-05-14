

$(document).ready(function(){




// selectores
let caja = $("#caja");
let texto = $("#texto");
let otra = $("#otra");

caja.text("pirulin");

otra.text("Otra pagina");

caja.css({
    "padding": "20px",
    "background-color": "brown",  
    "font-size": "30px",
    "color": "white",
    "width": "150px",
    "display": "flex",
    "content": "hidden",
    "border-radius": "15px",
    "justify-content": "center",
    "cursor": "pointer"
});


texto.css({
    "font-size": "30px"
})

otra.css({
        "padding": "20px",
    "background-color": "brown",  
    "font-size": "30px",
    "color": "white",
    "width": "150px",
    "display": "flex",
    "content": "hidden",
    "border-radius": "15px",
    "justify-content": "center",
    "cursor": "pointer"

})

//EVENTO
caja.click(function(){
    alert("EPA");



})

$("button").click(function(){
    caja.fadeOut();
    texto.text("AY DIOS MIO MI MENTE");


})

otra.click(function(){

    window.location.href = "controller/c.html";


})



});

//AJAX
