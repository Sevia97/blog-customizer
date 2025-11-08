import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  ArticleStateType, 
  defaultArticleState, 
  fontFamilyOptions, 
  fontColors, 
  backgroundColors, 
  contentWidthArr, 
  fontSizeOptions 
} from 'src/constants/articleProps';

interface ArticleStateContextType {
  articleState: ArticleStateType;
  formState: ArticleStateType;
  setFormState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
  applyStyles: (newState: ArticleStateType) => void;
  resetStyles: () => void;
}

const ArticleStateContext = createContext<ArticleStateContextType | undefined>(undefined);

export const ArticleStateProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [articleState, setArticleState] = useState<ArticleStateType>(defaultArticleState);
  const [formState, setFormState] = useState<ArticleStateType>(defaultArticleState);

  const applyStyles = (newState: ArticleStateType) => {
    setArticleState(newState);
  };

  const resetStyles = () => {
    setFormState(defaultArticleState);
    setArticleState(defaultArticleState);
  };

  return (
    <ArticleStateContext.Provider value={{
      articleState,
      formState,
      setFormState,
      applyStyles,
      resetStyles
    }}>
      {children}
    </ArticleStateContext.Provider>
  );
};

export const useArticleState = () => {
  const context = useContext(ArticleStateContext);
  if (context === undefined) {
    throw new Error('useArticleState must be used within an ArticleStateProvider');
  }
  return context;
};