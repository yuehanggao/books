import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // 运行时提示，便于排查 .env 未生效或变量名错误
  // eslint-disable-next-line no-console
  console.error('Supabase environment variables missing or not loaded', {
    supabaseUrl,
    hasAnonKey: Boolean(supabaseAnonKey),
  })
  // 仅提示一次即可，防止扰民
  if (typeof window !== 'undefined' && !window.__SUPABASE_ENV_WARNED__) {
    window.__SUPABASE_ENV_WARNED__ = true
    alert('Supabase 环境变量未配置或未生效：请在项目根目录配置 .env 并重启开发服务器。')
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)




