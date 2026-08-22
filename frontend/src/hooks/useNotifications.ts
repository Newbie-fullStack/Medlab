import { useEffect, useCallback } from 'react'
import { useNotificationStore } from '@/stores/notificationStore'
import { apiClient } from '@/api/client'

export function useNotifications() {
  const { notifications, unreadCount, setNotifications, markAllAsRead } = useNotificationStore()

  const fetchNotifications = useCallback(async () => {
    try {
      const response = await apiClient.get('/notifications')
      if (response.data.success) {
        setNotifications(response.data.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    }
  }, [setNotifications])

  const markAsRead = useCallback(async (id: number) => {
    try {
      await apiClient.post(`/notifications/${id}/read`)
    } catch (error) {
      console.error('Failed to mark notification as read:', error)
    }
  }, [])

  const markAllRead = useCallback(async () => {
    try {
      await apiClient.post('/notifications/mark-all-read')
      markAllAsRead()
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error)
    }
  }, [markAllAsRead])

  // Poll for new notifications every 30 seconds
  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [fetchNotifications])

  return {
    notifications,
    unreadCount,
    fetchNotifications,
    markAsRead,
    markAllRead,
  }
}
