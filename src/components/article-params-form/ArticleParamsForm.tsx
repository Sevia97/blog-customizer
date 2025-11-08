import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { useArticleState } from 'src/context/ArticleStateContext';
import { 
  fontFamilyOptions, 
  fontColors, 
  backgroundColors, 
  contentWidthArr, 
  fontSizeOptions 
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

export const ArticleParamsForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { formState, setFormState, applyStyles, resetStyles } = useArticleState();

  const handleToggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleCloseSidebar = () => {
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
      handleCloseSidebar();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleApply = (event: React.FormEvent) => {
    event.preventDefault();
    applyStyles(formState);
    handleCloseSidebar();
  };

  const handleReset = (event: React.FormEvent) => {
    event.preventDefault();
    resetStyles();
    handleCloseSidebar();
  };

  const handleFontFamilyChange = (option: typeof fontFamilyOptions[0]) => {
    setFormState(prev => ({ ...prev, fontFamilyOption: option }));
  };

  const handleFontColorChange = (option: typeof fontColors[0]) => {
    setFormState(prev => ({ ...prev, fontColor: option }));
  };

  const handleBackgroundColorChange = (option: typeof backgroundColors[0]) => {
    setFormState(prev => ({ ...prev, backgroundColor: option }));
  };

  const handleContentWidthChange = (option: typeof contentWidthArr[0]) => {
    setFormState(prev => ({ ...prev, contentWidth: option }));
  };

  const handleFontSizeChange = (option: typeof fontSizeOptions[0]) => {
    setFormState(prev => ({ ...prev, fontSizeOption: option }));
  };

  return (
    <>
      <ArrowButton isOpen={isOpen} onClick={handleToggleSidebar} />
      <aside 
        ref={sidebarRef}
        className={clsx(
          styles.container,
          { [styles.container_open]: isOpen }
        )}
      >
        <form className={styles.form} onSubmit={handleApply} onReset={handleReset}>
          <div className={styles.formTitle}>
            <Text as="h2" size={31} weight={800} uppercase>
              Задайте параметры
            </Text>
          </div>
          
          {/* Контейнер для элементов формы с отступами 50px */}
          <div className={styles.formContent}>
            {/* Шрифт */}
            <div className={styles.formGroup}>
              <Select
                title="Шрифт"
                selected={formState.fontFamilyOption}
                options={fontFamilyOptions}
                onChange={handleFontFamilyChange}
              />
            </div>
            
            {/* Размер шрифта */}
            <div className={styles.formGroup}>
              <RadioGroup
                title="Размер шрифта"
                name="fontSize"
                options={fontSizeOptions}
                selected={formState.fontSizeOption}
                onChange={handleFontSizeChange}
              />
            </div>
            
            {/* Цвет шрифта */}
            <div className={styles.formGroup}>
              <Select
                title="Цвет шрифта"
                selected={formState.fontColor}
                options={fontColors}
                onChange={handleFontColorChange}
              />
            </div>
            
            {/* Hазделитель между цветом шрифта и цветом фона */}
            <Separator />
            
            {/* Цвет фона */}
            <div className={styles.formGroup}>
              <Select
                title="Цвет фона"
                selected={formState.backgroundColor}
                options={backgroundColors}
                onChange={handleBackgroundColorChange}
              />
            </div>
            
            {/* Ширина контента */}
            <div className={styles.formGroup}>
              <Select
                title="Ширина контента"
                selected={formState.contentWidth}
                options={contentWidthArr}
                onChange={handleContentWidthChange}
              />
            </div>
          </div>
          
          <div className={styles.bottomContainer}>
            <Button title='Сбросить' htmlType='reset' type='clear' />
            <Button title='Применить' htmlType='submit' type='apply' />
          </div>
        </form>
      </aside>
    </>
  );
};