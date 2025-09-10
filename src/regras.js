export function verificarElegibilidade(animal, brinquedosPessoa, adocoesAtuais) {
  if (animal.nome.toLowerCase() === 'loco') {
    if (adocoesAtuais === 0) return false;
    return animal.brinquedos.every(brinquedo => brinquedosPessoa.includes(brinquedo));
  }

  let indiceUltimoBrinquedoEncontrado = -1;
  for (const brinquedoAnimal of animal.brinquedos) {
    const indiceAtual = brinquedosPessoa.indexOf(brinquedoAnimal, indiceUltimoBrinquedoEncontrado + 1);
    if (indiceAtual === -1) {
      return false;
    }
    indiceUltimoBrinquedoEncontrado = indiceAtual;
  }
  return true;
}