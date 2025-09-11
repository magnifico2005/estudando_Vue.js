<template>
  <div>
    <nav class="navbar navbar-light bg-light menu-superior">
      <div id="botao_1" class="container">
        <a class="navbar-brand" href="#">Empresa 360</a>

        <ul class="navbar-nav links">
          <li class="nav-item">
            <router-link class="nav-link" to="#secao_1">Seção 1</router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="nav-link"
              :to="{ path: '/', hash: '#secao_2' }"
              id="botao_2"
              >Seção 2</router-link
            >
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="#secao_3" id="botao_3"
              >Seção 3</router-link
            >
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/login">Acessar</router-link>
          </li>
        </ul>
      </div>
    </nav>

    <div class="container mt-5">
      <div class="row">
        <div class="col">
          <div class="destaque">
            <h4 class="text-primary text-center">
              Descubra as vantagens em utilizar o Empresa 360 para gerenciar
              seus negócios!
            </h4>
          </div>
        </div>
        <div class="col">
          <p class="text-center">Inscreva-se e veja a nossa demonstração</p>
          <div class="card">
            <div class="card-body">
              <div class="mb-3">
                <input type="text" class="form-control" placeholder="Nome" />
              </div>
              <div class="mb-3">
                <input type="email" class="form-control" placeholder="E-mail" />
              </div>
              <button class="btn btn-primary">Me inscrever</button>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-5 p-5 bg-light">
        <div class="col">
          <h3>Seção 1</h3>
          <p v-pre id="secao_1">
            O Vue Router permite criar rotas aninhadas, onde componentes filhos
            são renderizados dentro de componentes pais usando
            &lt;router-view&gt;. Isso é útil para criar layouts complexos, como
            dashboards, onde diferentes seções compartilham o mesmo menu ou
            cabeçalho. Além disso, é possível aplicar lazy loading nos
            componentes de rota, carregando-os apenas quando a rota é acessada,
            melhorando o desempenho da aplicação. Combinando rotas aninhadas,
            lazy loading e parâmetros dinâmicos, é possível construir aplicações
            Vue.js escaláveis, organizadas e altamente responsivas, mantendo o
            código modular e de fácil manutenção
          </p>
          <p>
            As rotas dinâmicas no Vue Router permitem capturar valores variáveis
            na URL e passá-los para componentes como props. Por exemplo, ao
            criar uma rota como /usuario/:id, o parâmetro id pode ser acessado
            no componente correspondente usando this.$route.params.id. Isso é
            útil para criar páginas de detalhe, perfis ou qualquer conteúdo
            dependente de dados específicos. Além disso, é possível combinar
            rotas dinâmicas com query strings e programar a navegação de forma
            reativa, mantendo o histórico de forma consistente e permitindo
            funcionalidades como “voltar” e “avançar” no navegador.
          </p>
        </div>
      </div>

      <div class="row mt-5 p-5">
        <div class="col">
          <h3>Seção 2</h3>
          <p id="secao_2">
            O Vue Router é a biblioteca oficial de roteamento do Vue.js,
            permitindo criar aplicações de página única (SPA) com múltiplas
            rotas. Com ele, é possível definir caminhos, componentes associados
            e parâmetros dinâmicos, garantindo navegação suave sem recarregar a
            página. Além disso, suporta navegação programática, rotas nomeadas,
            rotas aninhadas e redirecionamentos, tornando a gestão de URLs muito
            mais organizada. Integrar o Vue Router em uma aplicação Vue é
            simples: basta instalar o pacote, criar o histórico de navegação e
            registrar as rotas no router principal.
          </p>
        </div>
      </div>

      <div class="row mt-5 p-5 bg-light">
        <div class="col">
          <h3>Seção 3</h3>
          <p id="secao_3">
            O Vue Router permite controlar a navegação por meio de métodos como
            router.push e router.replace, permitindo mudanças de rota
            programaticamente. Além disso, guardas de rotas (beforeEach,
            beforeEnter) oferecem controle sobre o acesso a certas páginas, como
            verificar autenticação ou permissões antes de renderizar um
            componente. Essa funcionalidade é essencial para criar aplicações
            seguras e dinâmicas, garantindo que apenas usuários autorizados
            acessem determinadas rotas. Combinando guardas, rotas aninhadas e
            parâmetros dinâmicos, é possível construir aplicações Vue.js
            complexas e escaláveis.
          </p>
        </div>
      </div>
      <div>
        <router-link class="btn btn-danger m-b-5" to="#botao_1"
          >Voltar</router-link
        >
      </div>
    </div>

    <div class="container-fluid mt-5">
      <div class="row bg-secondary">
        <div class="col">
          <p>Rodapé</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu-superior {
  box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 5%), inset 0 -1px 0 rgb(0 0 0 / 15%);
}
.destaque {
  padding: 60px 15px;
}
.links {
  flex-direction: row;
}
.links a {
  margin-right: 20px;
}
</style>
