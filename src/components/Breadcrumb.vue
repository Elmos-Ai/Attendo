<script>


export default {
  methods: {
    initBreadcrumb() {
      let breadcrumb = []
      let paths = this.$route.fullPath.split("/")
      let route = ""
      let routeNames = this.$router.getRoutes().map((route) => route.name)

      paths.map((path) => {
        if (path != "") {
          route += "/" + path
          let resolvedRoute = this.$router.resolve(route)
          if (resolvedRoute.name) {
            let routeItem = { label: resolvedRoute.meta.breadcrumb || resolvedRoute.name, to: resolvedRoute.fullPath }
            breadcrumb.push(routeItem)
          }
        }
      })

      return breadcrumb
    },
  },
  data() {
    return {
      breadcrumb: []
    }
  },
  mounted() {
    this.breadcrumb = this.initBreadcrumb()
  }
};
</script>

<template>
  <nav class="flex ml-3 mr-3 border-solid border-b-2 pt-2 pb-2 border-gray-500">
    <div v-for="(route, index) in breadcrumb" class="flex">
      <div v-if="index != 0" class="font-bold ml-2 mr-2">
        >
      </div>
      <div class="font-bold text-green-600 ">
        <router-link :to=route.to>{{ route.label }}</router-link>
      </div>
    </div>
  </nav>
</template>
