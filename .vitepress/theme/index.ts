import DefaultTheme from 'vitepress/theme'
import { h, defineAsyncComponent } from 'vue'
import MusicToggle from './MusicToggle.vue'
const BreakGames = defineAsyncComponent(() => import('./BreakGames.vue'))
import CourseMatrix from './CourseMatrix.vue'
import AsideOutlineTracker from './AsideOutlineTracker.vue'
import CollegeLogoFilter from './CollegeLogoFilter.vue'
import './custom.css'
import './garden-refinements.css'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(CollegeLogoFilter),
      'nav-bar-content-after': () => h(MusicToggle),
      'aside-top': () => h(AsideOutlineTracker)
    })
  },
  enhanceApp({ app }) {
    app.component('BreakGames', BreakGames)
    app.component('CourseMatrix', CourseMatrix)
  }
}
