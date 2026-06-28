const botao = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

botao.addEventListener("click", () => {

    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");

    if(sidebar.classList.contains("active")){
        botao.textContent = "✕";
    }else{
        botao.textContent = "☰";
    }

});

overlay.addEventListener("click", () => {

    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    botao.textContent = "☰";

});