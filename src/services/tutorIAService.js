export async function buscarRespostaTutorIA(usuarioGithub) {
  // Pequeno delay só para o estado de "carregando" ficar visível na demonstração
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const resposta = await fetch(`https://api.github.com/users/${usuarioGithub}`);

  if (!resposta.ok) {
    throw new Error("Usuário não encontrado no GitHub. Verifique o nome digitado.");
  }

  const dados = await resposta.json();
  return dados;
}