// 견적 테이블 연결 확인 스크립트
// 비밀정보를 소스에 기록하지 말고 실행 환경에서만 주입하세요.
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error(
    'NEXT_PUBLIC_SUPABASE_URL과 SUPABASE_SERVICE_ROLE_KEY 환경변수가 필요합니다.'
  )
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function verifyQuotesTable() {
  const { error } = await supabase.from('quotes').select('id').limit(1)

  if (error) {
    throw new Error(`quotes 테이블 확인 실패: ${error.message}`)
  }

  console.log('quotes 테이블 연결 확인 완료')
}

verifyQuotesTable().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
