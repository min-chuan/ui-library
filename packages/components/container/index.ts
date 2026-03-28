import Container from './src/container.vue'
import Header from './src/header.vue'
import Aside from './src/aside.vue'
import Main from './src/main.vue'
import Footer from './src/footer.vue'
import { componentInstall } from '@ui-library/utils'

export const AContainer = componentInstall(Container)
export const AHeader = componentInstall(Header)
export const AAside = componentInstall(Aside)
export const AMain = componentInstall(Main)
export const AFooter = componentInstall(Footer)

export default { AContainer, AHeader, AAside, AMain, AFooter }
