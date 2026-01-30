import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { ArticleStateProvider, useArticleState } from './context/ArticleStateContext';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const AppContent = () => {
  const { articleState } = useArticleState();

  return (
    <main
      className={clsx(styles.main)}
      style={
        {
          '--font-family': articleState.fontFamilyOption.value,
          '--font-size': articleState.fontSizeOption.value,
          '--font-color': articleState.fontColor.value,
          '--container-width': articleState.contentWidth.value,
          '--bg-color': articleState.backgroundColor.value,
        } as CSSProperties
      }>
      <ArticleParamsForm />
      <Article />
    </main>
  );
};

const App = () => {
  return (
    <ArticleStateProvider>
      <AppContent />
    </ArticleStateProvider>
  );
};

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);