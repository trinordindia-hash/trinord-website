import { createContext, useContext } from 'react'
export const Content = createContext(null)
export function useSiteContent() { return useContext(Content) }
