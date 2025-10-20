import React from 'react'
import { ThemeProvider as NextThemeProvider } from "next-themes";
import { type ThemeProviderProps } from 'next-themes';

interface IProps extends ThemeProviderProps {
    children: React.ReactNode;
}


const ThemeProvider = ({ children , ...props }: IProps ) => {
  return (
    <NextThemeProvider {...props}>
      {children}    
    </NextThemeProvider>
  )
}

export default ThemeProvider
