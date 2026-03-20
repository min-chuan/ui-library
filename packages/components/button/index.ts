import Button from './src/index.vue'
import { componentInstall } from '@ui-library/utils'

// 按需导出
export const AButton = componentInstall(Button)
// 默认导出
export default AButton
