window.addEventListener("load", () => {
    /* "load" zum Sicherstellen, dass Browser geladen */
    const canvas = document.getElementById("gameCanvas");

    /* virtuelle Größe, damit Größenverhältnisse beibehalten werden */
    canvas.width = 800;
    canvas.height = 500;

    const ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = "deeppink";
    ctx.rect(10, 20, 500, 300);
    ctx.fill();

})