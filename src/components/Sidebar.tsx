import { LiquidGlass } from './LiquidGlass';

export const Sidebar = () => {
  return (
    <LiquidGlass as="aside" className="
    sticky top-36            // ниже хедера (примерно 96px, если header ~80px)
        self-start               // обязательно для flex-контейнера!
        w-64 min-h-[80vh]
        m-4 p-4">
      <ul className="space-y-3 text-blue-900">
        <li>Мои проекты</li>
        <li>Мои команды</li>
        <li>Пользователи</li>
      </ul>
    </LiquidGlass>
  );
};