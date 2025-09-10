import { brinquedosValidos } from './dados.js';

export function prepararEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
  const listaBrinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase());
  const listaBrinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase());
  const listaAnimais = ordemAnimais.split(',').map(a => a.trim().toLowerCase());
  return { listaBrinquedos1, listaBrinquedos2, listaAnimais };
}

export function validarEntradas({ listaBrinquedos1, listaBrinquedos2, listaAnimais }, idPorNome) {
  const validaBrinquedos = (brinquedos) => {
    if (new Set(brinquedos).size !== brinquedos.length) return true;
    return !brinquedos.every(b => brinquedosValidos.has(b));
  };

  if (validaBrinquedos(listaBrinquedos1) || validaBrinquedos(listaBrinquedos2)) {
    return { erro: 'Brinquedo inválido' };
  }
  
  if (new Set(listaAnimais).size !== listaAnimais.length) {
    return { erro: 'Animal inválido' };
  }

  for (const nomeAnimal of listaAnimais) {
    if (!idPorNome.has(nomeAnimal)) {
      return { erro: 'Animal inválido' };
    }
  }

  return null;
}