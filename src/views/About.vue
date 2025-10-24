<script>
export default {
  data(){

  }
}
</script>
<template>
  <h1 class="font-bold m-2">A propos</h1>
  <section class="max-w-4xl mx-auto p-6 space-y-8">
  <h1 class="text-3xl font-bold text-gray-800">🧾 À propos de ce site</h1>
  <p class="text-gray-600">
    Ce site a été conçu pour offrir une expérience rapide, réactive et agréable à l’utilisateur, grâce à une combinaison moderne d’outils de développement web performants.
    Voici un aperçu des principales technologies utilisées :
  </p>

  <div class="space-y-6">
    <div>
      <h2 class="text-2xl font-semibold text-blue-700">⚙️ Vue.js — Le moteur du site</h2>
      <p class="text-gray-600">
        <a href="https://vuejs.org/" class="text-blue-500 underline" target="_blank">Vue.js</a> est un framework JavaScript progressif utilisé pour construire des interfaces utilisateur dynamiques et modulaires.
      </p>
      <ul class="list-disc list-inside text-gray-600 mt-2 space-y-1">
        <li>💡 <strong>Réactif</strong> : Vue met automatiquement à jour le DOM quand les données changent.</li>
        <li>⚛️ <strong>Composantiel</strong> : Chaque partie de l’interface est un composant réutilisable.</li>
        <li>📦 <strong>Écosystème riche</strong> : Intégration facile avec d'autres bibliothèques ou outils.</li>
      </ul>
    </div>

    <div>
      <h2 class="text-2xl font-semibold text-yellow-600">🗂️ Pinia — La gestion d’état centralisée</h2>
      <p class="text-gray-600">
        <a href="https://pinia.vuejs.org/" class="text-blue-500 underline" target="_blank">Pinia</a> est la bibliothèque officielle de gestion d’état pour Vue 3.
      </p>
      <ul class="list-disc list-inside text-gray-600 mt-2 space-y-1">
        <li>🧠 <strong>Simple à utiliser</strong> : Une syntaxe claire basée sur les fonctions.</li>
        <li>🔄 <strong>Réactif</strong> : Tout changement est automatiquement reflété dans l’interface.</li>
        <li>🧪 <strong>Compatible avec les outils de développement</strong> : Vue Devtools, hot-reload, etc.</li>
      </ul>
    </div>

    <div>
      <h2 class="text-2xl font-semibold text-green-700">🎨 Tailwind CSS — Le style sans douleur</h2>
      <p class="text-gray-600">
        <a href="https://tailwindcss.com/" class="text-blue-500 underline" target="_blank">Tailwind CSS</a> est un framework CSS utilitaire qui permet de construire des interfaces rapidement sans quitter le HTML.
      </p>
      <ul class="list-disc list-inside text-gray-600 mt-2 space-y-1">
        <li>⚡ <strong>Rapide à prototyper</strong> : Des classes prêtes à l’emploi pour la mise en page, les couleurs, les animations, etc.</li>
        <li>🧩 <strong>Composabilité</strong> : On assemble des petites classes pour créer des designs uniques.</li>
        <li>🎯 <strong>Responsive-first</strong> : Adapté à tous les formats d’écran sans effort.</li>
      </ul>
    </div>

    <div>
      <h2 class="text-xl font-semibold text-gray-800">🚀 Pourquoi ces choix ?</h2>
      <p class="text-gray-600 mt-2">
        Ces outils ont été choisis pour leur simplicité, leur communauté active et leur capacité à construire des applications performantes avec un code moderne, maintenable et évolutif.
      </p>
      <blockquote class="border-l-4 border-blue-400 pl-4 italic text-gray-700 mt-4">
        Le but est de proposer une interface fluide, accessible et agréable à utiliser, tout en assurant une base technique robuste et évolutive.
      </blockquote>
    </div>
  </div>
  <p class="text-gray-800">(merci chatGpt)</p>
</section>
</template>
