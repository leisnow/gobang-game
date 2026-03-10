import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

// 获取根元素
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('根元素未找到');
}

// 渲染应用
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
