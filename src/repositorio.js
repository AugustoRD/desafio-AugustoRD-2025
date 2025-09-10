import { randomUUID } from 'crypto'; 
import { DADOS_BRUTOS_ANIMAIS } from './dados.js';

export class RepositorioDeAnimais {
  animaisPorId = new Map();
  idPorNome = new Map();

  constructor() {
    for (const animalData of DADOS_BRUTOS_ANIMAIS) {
      const id = randomUUID(); 
      const animalCompleto = { id, ...animalData };

      this.animaisPorId.set(id, animalCompleto);
      this.idPorNome.set(animalCompleto.nome.toLowerCase(), id);
    }
  }

  buscarPorId(id) {
    return this.animaisPorId.get(id);
  }

  buscarIdPorNome(nome) {
    return this.idPorNome.get(nome);
  }
}