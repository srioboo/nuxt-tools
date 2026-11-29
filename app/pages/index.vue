<template>
  <main class="w-full mt-4">
    <Hx msg="bookmarks" />
    <div class="filtro">
      <label for="">
        busqueda
        <input
          v-model="search"
          type="text"
          @keyup.enter="filterElements"
        />
      </label>
      <button class="btn-primary" @click="clearFiltros">limpiar filtros</button>
      <div v-for="filtro in filtrado" :key="filtro">
        <button class="btn-filtro">{{ filtro }} x</button>
      </div>
    </div>

    <div
      v-for="grupo in bookmarks"
      :key="grupo.id"
      class="flex-content"
    >
      <Acordeon :grp="grupo.nombre">
        <div class="grupo">
          <div v-for="bkm in grupo.direcciones" :key="bkm.name">
            <a v-if="esBuscado(bkm.name)" :href="bkm.url">
              <div class="name">
                {{ bkm.name }}
              </div>
              <div class="url">{{ bkm.url }}</div>
            </a>
          </div>
        </div>
      </Acordeon>
    </div>
  </main>
</template>

<script setup lang="ts">
import bookmarksData from '~~/content/db.json'

interface Direccion {
  name: string
  url: string
}

interface Grupo {
  id: number
  nombre: string
  direcciones: Direccion[]
}

const bookmarks = bookmarksData.bookmarks as Grupo[]

const search = ref('')
const filtrado = ref<string[]>([])

function filterElements() {
  filtrado.value = []
  bookmarks.forEach((grupo) => {
    const direccion = grupo.direcciones.filter((dir) =>
      dir.name.toLowerCase().includes(search.value.toLowerCase())
    )
    if (direccion.length > 0) {
      filtrado.value.push(direccion[0].name)
    }
  })
}

function clearFiltros() {
  filtrado.value = []
  search.value = ''
}

function esBuscado(name: string) {
  if (filtrado.value.length > 0 && filtrado.value.includes(name)) {
    return true
  }
  return filtrado.value.length === 0
}
</script>

<style lang="scss" scoped>
.filtro {
  display: flex;
  justify-items: flex-start;
  margin-left: 10px;
  align-items: center;

  label,
  input {
    padding: 5px 10px;
    margin-right: 5px;
  }

  .btn-primary {
    border-radius: 5px;
    height: 30px;
    font-weight: 900;
    padding: 5px 10px;
    margin: 0 5px;
  }

  .btn-filtro {
    margin: 0 5px;
    padding: 0 10px;
    border: 0px;
    border-radius: 5px;
  }
}
</style>
