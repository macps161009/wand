function mudarTema(tema) {
  if (tema === "claro") {
    document.documentElement.style.setProperty("--bg", "#ffffff");
    document.documentElement.style.setProperty("--text", "#222222");
    document.documentElement.style.setProperty("--primary", "#0077cc");
    document.documentElement.style.setProperty("--secondary", "#f0f0f0");
  } else if (tema === "escuro") {
    document.documentElement.style.setProperty("--bg", "#121212");
    document.documentElement.style.setProperty("--text", "#f0f0f0");
    document.documentElement.style.setProperty("--primary", "#bb86fc");
    document.documentElement.style.setProperty("--secondary", "#1e1e1e");
  } else {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      mudarTema("escuro");
    } else {
      mudarTema("claro");
    }
  }
}

function buscarProblema() {
  const termo = document.getElementById("buscaInput").value.toLowerCase();
  const problemas = { "hardware": "hardware.html", "software": "software.html", "usabilidade": "usabilidade.html", "segurança": "seguranca.html" };
  let resultado = "Nenhum problema encontrado.";
  for (let chave in problemas) {
    if (chave.includes(termo)) {
      resultado = `<p>Encontrado: <a href="${problemas[chave]}">${chave}</a></p>`;
      break;
    }
  }
  document.getElementById("resultadoBusca").innerHTML = resultado;
}

function toggleMenu() {
  document.querySelector("nav").classList.toggle("active");
}
