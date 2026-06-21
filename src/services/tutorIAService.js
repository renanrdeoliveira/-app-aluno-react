export async function buscarRespostaTutorIA(usuarioGithub) {
  const resposta = await fetch(`https://api.github.com/users/${usuarioGithub}`);

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os dados agora.");
  }

  const dados = await resposta.json();
  return dados;
}