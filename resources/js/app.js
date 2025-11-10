import './bootstrap';
import '../css/app.css'; 
import '../assets/plugins/chartist/dist/chartist.min.css'
import '../assets/css/style.min.css'
import '../assets/plugins/jquery/dist/jquery.min'
import '../assets/plugins/bootstrap/dist/js/bootstrap.bundle.min'
import '../assets/js/app-style-switcher'
import '../assets/js/waves'
import '../assets/js/sidebarmenu'
import '../assets/js/custom'
import '../assets/plugins/flot/jquery.flot'
import '../assets/plugins/flot.tooltip/js/jquery.flot.tooltip.min'
import '../assets/js/pages/dashboards/dashboard1'
import ViewUIPlus from 'view-ui-plus'
import 'view-ui-plus/dist/styles/viewuiplus.css'

//import common from './common'

import { createApp } from 'vue';

import router from './router';
// import Store from './store';

// import app from './admin/layout/layout.vue';
//import app from './components/pages/basic/hooks.vue';

import app from './components/mainapp.vue';

// createApp(app).use(router).use(Store).use(ViewUIPlus).mixin(common).mount('#app');
 createApp(app).use(router).use(ViewUIPlus).mount('#app');