import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import WorkingPlace from "./pages/WorkingPlace";
import { TabsProvider } from './context/TabsContext';
import './App.css'

function App() {
  return (
    <TabsProvider>
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
      {/* Анимированный фон */}
      <div
        className="fixed inset-0 -z-10 animate-gradient"
        style={{
          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24)',
          backgroundSize: '400% 400%',
        }}
      />

      <Header />

      {/* Основная сетка: боковая панель + контент */}
      <div className="grid grid-cols-[auto_1fr] pt-4 items-start">   {/* ← отступ сверху 1rem */}
        <Sidebar />
        <main className="text-white">   {/* ← без margin-top, наследует pt-4 от родителя */}
          <WorkingPlace />
        </main>
      </div>

      <Footer />
    </div>
    </TabsProvider>
  )
}

export default App
