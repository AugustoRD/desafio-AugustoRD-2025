import { RepositorioDeAnimais } from './repositorio.js';
import { verificarElegibilidade } from './regras.js';
import { prepararEntradas, validarEntradas } from './validacao.js';

class AbrigoAnimais {
  repositorio;

  constructor() {
    this.repositorio = new RepositorioDeAnimais();
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const { listaBrinquedos1, listaBrinquedos2, listaAnimais } = prepararEntradas(
      brinquedosPessoa1, brinquedosPessoa2, ordemAnimais
    );

    const erroValidacao = validarEntradas(
      { listaBrinquedos1, listaBrinquedos2, listaAnimais },
      this.repositorio.idPorNome 
    );
    if (erroValidacao) {
      return erroValidacao;
    }

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    let brinquedosDisponiveis1 = [...listaBrinquedos1];
    let brinquedosDisponiveis2 = [...listaBrinquedos2];
    const resultados = [];

    for (const nomeAnimal of listaAnimais) {
      const id = this.repositorio.buscarIdPorNome(nomeAnimal);
      const animal = this.repositorio.buscarPorId(id);
      
      let donoFinal = 'abrigo';
      const pessoa1PodeAdotar = (adocoesPessoa1 < 3) && verificarElegibilidade(animal, brinquedosDisponiveis1, adocoesPessoa1);
      const pessoa2PodeAdotar = (adocoesPessoa2 < 3) && verificarElegibilidade(animal, brinquedosDisponiveis2, adocoesPessoa2);

      if (pessoa1PodeAdotar && !pessoa2PodeAdotar) {
        donoFinal = 'pessoa 1';
        adocoesPessoa1++;
        if (animal.tipo === 'gato') {
          brinquedosDisponiveis1 = brinquedosDisponiveis1.filter(b => !animal.brinquedos.includes(b));
        }
      } else if (!pessoa1PodeAdotar && pessoa2PodeAdotar) {
        donoFinal = 'pessoa 2';
        adocoesPessoa2++;
        if (animal.tipo === 'gato') {
          brinquedosDisponiveis2 = brinquedosDisponiveis2.filter(b => !animal.brinquedos.includes(b));
        }
      }
      
      resultados.push({ nome: animal.nome, dono: donoFinal });
    }

    resultados.sort((a, b) => a.nome.localeCompare(b.nome));
    const listaFinal = resultados.map(res => `${res.nome} - ${res.dono}`);
    return { lista: listaFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };