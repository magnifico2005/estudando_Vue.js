<template>
  <div>
    <h5>Componente Indicadores</h5>
    <h3>poderiamos recuperar os indicadores do servíco id{{ id }}</h3>
  </div>
</template>

<script>
export default {
  name: "Indicadores",
  props: ["id"],
  created() {
    console.log("Indicadores", this.id);
  },
};
</script>
