function abrir(pagina) {
  const titulo = document.getElementById("titulo");
  const conteudo = document.getElementById("conteudo");

  titulo.textContent = pagina;

  const paginas = {
    "Início": `
      <h2>Bem-vindo ao Torishi! 💜</h2>
      <p>Conecte • Converse • Faça parte</p>
    `,
    "Explorar Comunidades": `
      <h2>Explorar Comunidades 🌐</h2>
      <p>Descubra novas comunidades no Torishi.</p>
    `,
    "Amigos": `
      <h2>Meus Amigos 👥</h2>
      <p>Em breve você poderá adicionar amigos.</p>
    `,
    "Mensagens": `
      <h2>Mensagens 💬</h2>
      <p>Suas conversas aparecerão aqui.</p>
    `,
    "Notificações": `
      <h2>Notificações 🔔</h2>
      <p>Você não tem notificações novas.</p>
    `,
    "Chamadas de Voz": `
      <h2>Chamadas de Voz 📞</h2>
      <p>Área de chamadas do Torishi.</p>
    `,
    "Salvos": `
      <h2>Salvos 📌</h2>
      <p>Seus conteúdos salvos aparecerão aqui.</p>
    `,
    "Favoritos": `
      <h2>Favoritos ⭐</h2>
      <p>Seus favoritos aparecerão aqui.</p>
    `,
    "Comunidade Cristã": `
      <h2>Comunidade Cristã ✝️</h2>
      <p>Bem-vindo à comunidade!</p>
    `,
    "Perfil": `
      <h2>Meu Perfil 👤</h2>
      <p>Perfil do usuário SilvaniaCampis.</p>
    `
  };

  conteudo.innerHTML = paginas[pagina] || "<h2>Página não encontrada</h2>";
}

function tema() {
  document.body.classList.toggle("claro");
}
