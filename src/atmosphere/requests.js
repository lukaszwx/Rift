// Só a seleção mais recente pode entrar na tela, mesmo com decodificações fora de ordem.
export function createSceneRequests(load, commit, failed = () => {}) {
  let revision = 0;
  return {
    async select(id) {
      const ticket = ++revision;
      try { await load(id); if (ticket === revision) commit(id); }
      catch (error) { if (ticket === revision) failed(id, error); }
    },
    cancel() { revision++; },
  };
}
