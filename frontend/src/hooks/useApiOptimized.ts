import { useState, useEffect, useCallback, useRef } from 'react'
import { apiClient } from '@/api/client'

interface UseApiOptimizedOptions {
  cacheTime?: number // milliseconds
  staleTime?: number
  retryCount?: number
  retryDelay?: number
}

interface CacheEntry<T> {
  data: T
  timestamp: number
}

const cache = new Map<string, CacheEntry<any>>()

export function useApiOptimized<T>(
  url: string | null,
  options: UseApiOptimizedOptions = {}
) {
  const {
    cacheTime = 5 * 60 * 1000, // 5 minutes
    staleTime = 30 * 1000, // 30 seconds
    retryCount = 3,
    retryDelay = 1000,
  } = options

  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const fetchData = useCallback(async () => {
    if (!url) return

    // Check cache
    const cached = cache.get(url)
    const now = Date.now()
    if (cached && now - cached.timestamp < cacheTime) {
      if (now - cached.timestamp < staleTime) {
        setData(cached.data)
        setLoading(false)
        return
      }
      // Serve stale data while fetching fresh
      setData(cached.data)
    }

    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    abortControllerRef.current = new AbortController()

    setLoading(true)
    setError(null)

    let attempts = 0
    while (attempts < retryCount) {
      try {
        const response = await apiClient.get(url, {
          signal: abortControllerRef.current.signal,
        })
        
        const result = response.data?.data ?? response.data
        setData(result)
        
        // Update cache
        cache.set(url, { data: result, timestamp: now })
        
        setLoading(false)
        return
      } catch (err: any) {
        if (err.name === 'AbortError') return
        
        attempts++
        if (attempts >= retryCount) {
          setError(err)
          setLoading(false)
          return
        }
        
        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, retryDelay * attempts))
      }
    }
  }, [url, cacheTime, staleTime, retryCount, retryDelay])

  useEffect(() => {
    fetchData()
    
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [fetchData])

  // Auto-refresh when window becomes visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && url) {
        fetchData()
      }
    }
    
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [url, fetchData])

  const refetch = useCallback(() => {
    if (url) {
      cache.delete(url)
      fetchData()
    }
  }, [url, fetchData])

  const mutate = useCallback((newData: T) => {
    setData(newData)
    if (url) {
      cache.set(url, { data: newData, timestamp: Date.now() })
    }
  }, [url])

  return { data, loading, error, refetch, mutate }
}

// Clear cache utility
export const clearApiCache = () => cache.clear()
export const clearApiCacheByPattern = (pattern: RegExp) => {
  for (const key of cache.keys()) {
    if (pattern.test(key)) cache.delete(key)
  }
}
