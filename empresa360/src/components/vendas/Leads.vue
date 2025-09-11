<template>
  <h5>Leads</h5>

  <div class="row mt-5">
    <table class="table table-hover">
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">NOME</th>
          <th scope="col">TELEFONE</th>
          <th scope="col"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="d in dadosRecebidos" :key="d.id">
          <td>{{ d.id }}</td>
          <td>{{ d.nome }}</td>
          <td>{{ d.telefone }}</td>
          <td>
            <router-link
              :to="{
                name: 'lead',
                params: { id: d.id, outroParametro: 'Teste-Outro-Parametro' },
              }"
              clas="btn btn-sm btn-primary"
            >
              <i class="bi bi-pencil-square" style="cursor: pointer"></i
            ></router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import ApiMixin from "@/mixins/ApiMixin";

export default {
  name: "Leads",
  mixins: [ApiMixin],
  created() {
    this.getDadosApi("http://localhost:3000/leads");
  },
  beforeRouteEnter() {
    console.log("Guarda de componente beforerouteEnter");
  },
  beforeRouteLeave() {
    console.log("Guarda de componente beforRouteLeave");
  },
};
</script>
