import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import WorkingPlace from "./pages/WorkingPlace";
import './App.css'


function App() {
  

  return (
    <>
     {/*<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">*/}
      <div className="min-h-screen "> {/*relative overflow-hidden*/}
      {/* Анимированный фон */}
      <div
        className="fixed inset-0 -z-10 animate-gradient"
        style={{
          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24)',
          backgroundSize: '400% 400%',
        }}
      />
      
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 text-white">
          <WorkingPlace />
        </main>
      </div>
      <Footer />
    </div>
       
    </>
  )
}

export default App
