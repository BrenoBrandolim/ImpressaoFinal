document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("darkModeToggle");

    if (!btn) {
        console.error("Botão Dark Mode não encontrado!");
        return;
    }

    // Aplicar tema salvo
    if (localStorage.getItem("darkMode") === "on") {
        document.body.classList.add("dark-mode");
    }

    // Clique no botão
    btn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "on");
        } else {
            localStorage.setItem("darkMode", "off");
        }
    });
});
