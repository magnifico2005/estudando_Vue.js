// --- Início das rotas
import HomeView from './views/HomeView.vue'
import LoginView from './views/LoginView.vue'
import Contratos from './components/vendas/Contratos.vue'
import Leads from './components/vendas/Leads.vue'
import Lead from './components/vendas/Lead.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Site from './views/SiteView.vue'
import VendasComponent from '@/components/vendas/VendasComponent.vue'
import ServicosComponent from '@/components/servicos/ServicosComponent.vue'
import Dashboard from './components/dashboard/Dashboard.vue'
import VendasPadrao from './components/vendas/VendasPadrao.vue'
import Servico from './components/servicos/Servico.vue'
import Indicadores from './components/servicos/Indicadores.vue'
import Opcoes from './components/servicos/Opcoes.vue'
import DashboardRodape from '@/components/dashboard/DashboardRodape.vue'
import PaginaNaoEncontrada from './views/PaginaNaoEncontrada.vue'



const routes = [
  {
    path: '/',
    component: Site,
    meta:{requerAutorizacao: false},
      alias: '/app', 
      name:'home'
  },

  {
    path: '/home', // localhost:8080/home
    meta:{requerAutorizacao: true},
    component: HomeView,
    children:[
   {path:'vendas' , component: VendasComponent , name:'vendas',
    children:[
      {
        path: 'leads',
        component: Leads,
         name:'leads',
      }, // localhost:8080/home/vendas/leads
      {
        path: 'leads/:id/:outroParametro',
         props: true ,
         /*
         route =>{
            console.log("rotaAtiva" , route)

            let teste = route.query.idioma ? route.query.idioma : route.params.outroParametro
            // implemantando uma logica para definir as props que serão submetidas para o componente routeado
          return{
            id:parseInt(route.params.id) +1,
            outroParametro:teste
          }

         },*/
          component: Lead, name: 'lead', alias :[ '/l/:id/:outroParametro','/pessoa/:id/:outroParametro', '/:id/:outroParametro']
      }, // localhost:8080/home/vendas/leads/lead
        {
        path: 'contratos', component: Contratos , name:'contratos'
      }, // localhost:8080/home/vendas/contratos
             {
        path: '', component: VendasPadrao, name: 'vendaPadrao',
      } // localhost:8080/home/vendas
    ]
   },
   { path: 'servicos', component:ServicosComponent, name:'servicos',
    children:[
      {path: ':id',
        props:{
          default: true,
          indicadores: true,
          opcoes: true,
        } ,
         alias:'/s/:id',
          components:
          {
             default:Servico,
             indicadores: Indicadores,
             opcoes: Opcoes
           },
          name:'servico'
      }]
   },
 { path: 'dashboard', components: 
  {
  default: Dashboard,
  rodape: DashboardRodape
  }, name:'dashboard'
    }


    ]
  },
  {
    path: '/login', // localhost:8080/login
    meta:{requerAutorizacao: false, campo2: 'teste2', campo3:50},
    component: LoginView
  },
  {path: '/redirecionamento-1', redirect: '/home/servicos'},
  {path: '/redirecionamento-2', redirect: {name: 'leads'}},
  {path: '/redirecionamento-3', redirect: '/home/vendas'},
  {path: '/redirecionamento-4', redirect: {name: 'VendasComponent'}},
  {path: '/redirecionamento-5', redirect: to => {
    console.log(to)
    return {name: 'vendasComponente'}
  }
},
{path: '/:catchAll(.*)*', component: PaginaNaoEncontrada}
]

const router = createRouter({
  history: createWebHistory(), // 👈 precisa dos parênteses
  scrollBehavior(to){
   /* return {
      left: 0 , top: 250
    }*/
   console.log("to hash  :  ",to.hash)

    if(to.hash){
      return{ el:  to.hash} // to.hash tem que corresponder há um elemento html
      // fragmento de hash  = #secap_1 => id = secao_1


    }
    return{left:0 , top:0}
  },
  routes
})

router.beforeEach((to)=>{
if(to.meta.requerAutorizacao){
//  console.log("Validar acesso")
}else{
  //console.log("Apenas seguir a navegação")
}
//console.log("destino", to.meta)

})

router.afterEach(()=>{
//  console.log("Rota executada, apoós a conclusão da navegação")
//  console.log("TO : " , to)
  //console.log("FROM : ",from)
})
router.beforeResolve(()=>{
//console.log("Guarda global beforeResolve")
})
export default router