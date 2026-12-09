import { supabase } from './services/supabase'

async function testConnection() {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .limit(5)

  if (error) {
    console.error('Connection failed:', error.message)
    return
  }

  console.log('Connection successful!')
  console.log('Students:', data)
}

testConnection()