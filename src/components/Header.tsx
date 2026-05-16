import { LiquidGlass } from "./LiquidGlass";
//import { Link } from "react-router-dom"
import {
  UserIcon,
  MoonIcon,
} from '@heroicons/react/24/outline';

export const Header = () => {
  return (
    <LiquidGlass
      as="header"
      className="
    sticky top-0 z-20
    mx-4 mt-4    
    p-4 flex items-center justify-between h-20 align-start" //sticky top-4 mx-4
    >
      <h1 className="text-blue-900 font-bold text-xl">Трекер задач</h1>
      <nav className="space-x-4 text-white/80">
        <a href="#">Проекты</a>
        <a href="#">Календарь</a>
        <a href="#">Контакты</a>
      </nav>
      {/* Правая часть: Профиль и настройки */}
          <div className="flex items-center">
            {/* Переключение темы */}
            <button
              className={`p-2 rounded-full mr-3 bg-gray-100 hover:bg-gray-200 transition`}
            >
                <MoonIcon className="h-5 w-5 text-indigo-700" />
            </button>

            {/* Профиль пользователя */}
              <div className="ml-4 relative flex items-center group">
                <button className="flex text-sm rounded-full focus:outline-none">
                  <div className='h-8 w-8 rounded-full flex items-center justify-center bg-emerald-100'>
                    <UserIcon className="h-5 w-5 text-emerald-600" />
                  </div>
                </button>


                {/* Выпадающее меню профиля */}
                <div className='origin-top-right absolute right-0 top-full mt-2 w-48 rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white
                   ring-1 ring-black ring-opacity-5 focus:outline-none z-50'>
                  <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-medium truncate">Name</p>
                    <p className="text-xs text-gray-500 truncate">Email</p>
                  </div>
                  <button
                    className={`block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100`}
                  >
                    Выйти
                  </button>
                </div>
              </div>
          </div>
    </LiquidGlass>
  );
};
