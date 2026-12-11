import Students from './pages/Students'
import Sidebar from './components/layout/Sidebar'

function App() {
  return(
    <div className="flex min-h-screen">
    <Sidebar />
    <main className="flex-1">
       <Students />
    </main>
    </div>
  )
}


export default App