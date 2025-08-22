// API service for Laravel backend integration

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export interface ContactMessage {
  id: number
  name: string
  email: string
  message: string
  created_at: string
  read_at: string | null
  ip_address?: string
}

export interface Stats {
  total: number
  unread: number
  today: number
  this_week: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
}

class ApiService {
  private getHeaders(): HeadersInit {
    const token = localStorage.getItem('admin_token')
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    }
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }
    return response.json()
  }

  // Contact Messages API
  async getContacts(params?: { unread?: boolean; date_from?: string; date_to?: string }): Promise<ApiResponse<PaginatedResponse<ContactMessage>>> {
    const url = new URL(`${API_BASE}/admin/contacts`)
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.append(key, value.toString())
        }
      })
    }

    const response = await fetch(url.toString(), {
      headers: this.getHeaders()
    })
    return this.handleResponse<ApiResponse<PaginatedResponse<ContactMessage>>>(response)
  }

  async getContactStats(): Promise<ApiResponse<Stats>> {
    const response = await fetch(`${API_BASE}/admin/contacts/stats`, {
      headers: this.getHeaders()
    })
    return this.handleResponse<ApiResponse<Stats>>(response)
  }

  async getContact(id: number): Promise<ApiResponse<ContactMessage>> {
    const response = await fetch(`${API_BASE}/admin/contacts/${id}`, {
      headers: this.getHeaders()
    })
    return this.handleResponse<ApiResponse<ContactMessage>>(response)
  }

  async markContactAsRead(id: number): Promise<ApiResponse<ContactMessage>> {
    const response = await fetch(`${API_BASE}/admin/contacts/${id}/read`, {
      method: 'PATCH',
      headers: this.getHeaders()
    })
    return this.handleResponse<ApiResponse<ContactMessage>>(response)
  }

  async deleteContact(id: number): Promise<ApiResponse<{ message: string }>> {
    const response = await fetch(`${API_BASE}/admin/contacts/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    })
    return this.handleResponse<ApiResponse<{ message: string }>>(response)
  }

  // Public Contact Form API
  async submitContact(data: { name: string; email: string; message: string }): Promise<ApiResponse<ContactMessage>> {
    const response = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    return this.handleResponse<ApiResponse<ContactMessage>>(response)
  }

  // Authentication API (placeholder for future implementation)
  async login(credentials: { email: string; password: string }): Promise<ApiResponse<{ token: string; user: any }>> {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    })
    return this.handleResponse<ApiResponse<{ token: string; user: any }>>(response)
  }

  async logout(): Promise<ApiResponse<{ message: string }>> {
    const response = await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: this.getHeaders()
    })
    return this.handleResponse<ApiResponse<{ message: string }>>(response)
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE}/health`, {
        method: 'GET',
        headers: this.getHeaders()
      })
      return response.ok
    } catch {
      return false
    }
  }
}

export const apiService = new ApiService() 