<template>
  <div class="d-flex flex-wrap justify-center ga-4 pa-4">
    <v-card
      v-for="body in celestialBodies"
      :key="body.name"
      :to="body.path"
      hover
      width="400"
    >
      <v-img
        :src="body.imageSrc"
        height="200px"
        cover
      ></v-img>

      <v-card-title class="text-center">
        {{ body.name }}
      </v-card-title>
    </v-card>
  </div>
</template>

<script setup>
const celestialBodies = [
  { name: 'Sol', path: '/sistemaSOP/sol', imageSrc: 'https://tse2.mm.bing.net/th/id/OIP.5M8ggJsJkTq_JByjtHKIpAHaHH?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { name: 'Mercurio', path: '/sistemaSOP/mercurio', imageSrc: 'https://cdn.pixabay.com/photo/2016/02/28/02/27/mercury-1226433_1280.jpg' },
  { name: 'Venus', path: '/sistemaSOP/venus', imageSrc: 'https://cdn.mos.cms.futurecdn.net/BSPnH7exyqzuxPxtyt3bbh.jpg' },
  { name: 'Tierra', path: '/sistemaSOP/tierra', imageSrc: 'https://tse2.mm.bing.net/th/id/OIP.qVViaiga9Vkb27rYXcpU4QHaD9?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { name: 'Marte', path: '/sistemaSOP/marte', imageSrc: 'https://th.bing.com/th/id/R.e472bcaf9c0c6d80856862bed075288b?rik=%2bHd0MTROEBI7Rw&riu=http%3a%2f%2fmisistemasolar.com%2fwp-content%2fuploads%2f2017%2f09%2fplaneta-marte-o-planeta-rojo.jpg&ehk=izhorSqkPui%2bV8tyHxRSJyjuT2fQchTHjGjjhwxeFpI%3d&risl=&pid=ImgRaw&r=0' },
  { name: 'Jupiter', path: '/sistemaSOP/jupiter', imageSrc: 'https://tse3.mm.bing.net/th/id/OIP.SLVK5_TDBx7hq8-3iPhihwHaFL?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { name: 'Saturno', path: '/sistemaSOP/saturno', imageSrc: 'https://tse3.mm.bing.net/th/id/OIP.bB4Ii9y1o_xHTlzgnAfFewHaFL?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { name: 'Urano', path: '/sistemaSOP/urano', imageSrc: 'https://th.bing.com/th/id/R.9980e851987b43a66cffbe29890da83a?rik=jELXTJ58ckBhIA&riu=http%3a%2f%2fmisistemasolar.com%2fwp-content%2fuploads%2f2017%2f08%2fplaneta-urano-1-1024x576.jpg&ehk=Hcgc23DNTBAWwm4QcdALaEs1pQGmI9Y3M%2fTDdTGyozs%3d&risl=&pid=ImgRaw&r=0' },
  { name: 'Neptuno', path: '/sistemaSOP/neptuno', imageSrc: 'https://www.lifeder.com/wp-content/uploads/2020/02/ilustracion-de-Neptuno.jpg' },
];
</script>

<style scoped>
/* Puedes añadir estilos específicos aquí si lo necesitas */
</style>
