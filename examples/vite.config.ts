import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    // 优化HMR配置
    hmr: {
      overlay: true, // 显示HMR错误覆盖层
      clientPort: 5173, // 显式指定HMR客户端端口
    },
    // 显式配置文件监视
    watch: {
      // 包含工作区包目录
      ignored: ['!**/packages/**'],
      // Windows系统可能需要调整轮询间隔
      usePolling: process.platform === 'win32',
      interval: 100,
    },
  },
  // 优化依赖预构建
  optimizeDeps: {
    exclude: [
      // 排除工作区包，让Vite直接使用源码
      '@ui-library/components',
      '@ui-library/icons',
      '@ui-library/theme',
      '@ui-library/hooks',
      '@ui-library/utils',
    ],
  },
  // 配置别名，确保正确解析工作区包
  resolve: {
    alias: {
      '@ui-library': path.resolve(__dirname, '../packages'),
    },
  },
  // CSS配置，确保CSS/SCSS热更新正常工作
  css: {
    devSourcemap: true, // 开发环境下生成sourcemap，便于调试
    preprocessorOptions: {
      scss: {
        // 可以在这里添加全局SCSS变量等
      },
    },
  },
})
