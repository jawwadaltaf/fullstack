<template>
    <div v-if="!isLoggedIn">
        <router-view></router-view>
    </div>
     <div v-else>
        <body>
            <div class="preloader">
                <div class="lds-ripple">
                    <div class="lds-pos"></div>
                    <div class="lds-pos"></div>
                </div>
            </div>
            <!-- ============================================================== -->
            <!-- Main wrapper - style you can find in pages.scss -->
            <!-- ============================================================== -->
            <div
            id="main-wrapper"
            data-layout="vertical"
            data-navbarbg="skin6"
            data-sidebartype="full"
            data-sidebar-position="absolute"
            data-header-position="absolute"
            data-boxed-layout="full"
            >
                <Menu/>
                <div class="page-wrapper">
                    <router-view></router-view>
                    <Footer/>
                </div>
            </div>
        </body>
    </div>
</template>
<script>
  import Footer from '../admin/components/footer.vue'
  import Menu from '../admin/components/menu.vue'
  import { useRouter } from 'vue-router'
  import { Auth } from 'view-ui-plus'
  
  export default {
    data(){
      return {
       isLoggedIn: true,
      }
    },
   async created() {
        const router = useRouter()
        await router.isReady()
        const routerPath = router.currentRoute.value.path
        if(!this.isLoggedIn){
          router.push('/login')
        }else if(routerPath=='/login'){
          router.push('/home')
        }     
    },
    components : {Menu,Footer}
  }
</script>


