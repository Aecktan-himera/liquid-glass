import { LiquidGlass } from '../components/LiquidGlass';

function WorkingPlace() {
  return (
    <LiquidGlass className='pd-4'>
    <h2 className="text-2xl">Контент страницы</h2>
    <input type='search' />
    <p className="mt-4 opacity-70">
      Прокрутите страницу, чтобы увидеть эффект размытия позади стеклянных
      блоков.
    </p>
    {/* Много контента для демонстрации скролла */}
    <div className="h-[200vh]" />
    </LiquidGlass>
  )
}

export default WorkingPlace;