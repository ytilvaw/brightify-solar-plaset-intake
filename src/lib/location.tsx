import { createContext, useContext, type ReactNode } from 'react'

export interface AppLocation {
  pathname: string
  search: string
}

const LocationContext = createContext<AppLocation | null>(null)

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function readBrowserLocation(): AppLocation {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '' }
  }
  return {
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search,
  }
}

export function LocationProvider({
  value,
  children,
}: {
  value?: AppLocation
  children: ReactNode
}) {
  const resolved = value ?? readBrowserLocation()
  return (
    <LocationContext.Provider
      value={{
        pathname: normalizePathname(resolved.pathname),
        search: resolved.search,
      }}
    >
      {children}
    </LocationContext.Provider>
  )
}

export function useAppLocation(): AppLocation {
  const ctx = useContext(LocationContext)
  return ctx ?? readBrowserLocation()
}
