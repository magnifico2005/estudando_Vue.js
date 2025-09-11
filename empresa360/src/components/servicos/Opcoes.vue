<template>
  <div>
    <h5>Componente opções</h5>
    <h3>poeriamos recuperar os opções do servíço id {{ id }}</h3>
  </div>
</template>

<script>
export default {
  name: "Opcoes",
  props: ["id"],
  created() {
    console.log("parametro via props Opcoes", this.id);
  },
};
</script>
