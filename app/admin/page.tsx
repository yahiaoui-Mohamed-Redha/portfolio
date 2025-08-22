"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Mail, 
  User, 
  Calendar, 
  MessageSquare, 
  Eye, 
  Trash2, 
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Search,
  Filter,
  LogOut,
  Settings
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ContactMessage {
  id: number
  name: string
  email: string
  message: string
  created_at: string
  read_at: string | null
  ip_address?: string
}

interface Stats {
  total: number
  unread: number
  today: number
  this_week: number
}

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export default function AdminPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [stats, setStats] = useState<Stats>({ total: 0, unread: 0, today: 0, this_week: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterUnread, setFilterUnread] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const { toast } = useToast()

  // API configuration
  const API_BASE = '/api'

  useEffect(() => {
    // Check authentication status
    checkAuth()
    loadMessages()
  }, [])

  const checkAuth = async () => {
    // In a real app, you'd check for a valid JWT token or session
    // For now, we'll simulate authentication
    const token = localStorage.getItem('admin_token')
    if (token) {
      setIsAuthenticated(true)
    } else {
      // For demo purposes, auto-authenticate
      setIsAuthenticated(true)
      localStorage.setItem('admin_token', 'demo_token')
    }
  }

  const loadMessages = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filterUnread) params.append('unread', 'true')
      
      console.log('Loading messages from:', `${API_BASE}/admin/contacts?${params}`)
      const response = await fetch(`${API_BASE}/admin/contacts?${params}`)
      
      if (response.ok) {
        const result: ApiResponse<{ data: ContactMessage[] }> = await response.json()
        console.log('API Response:', result)
        console.log('Messages data:', result.data.data)
        setMessages(result.data.data || [])
        await loadStats()
      } else {
        console.error('Failed to load messages:', response.status, response.statusText)
        throw new Error('Failed to load messages')
      }
    } catch (error) {
      console.error('Error loading messages:', error)
      console.log('Backend not available, using localStorage demo data')
      loadFromLocalStorage()
    }
    setLoading(false)
  }

  const loadFromLocalStorage = () => {
    const stored = localStorage.getItem('contactMessages')
    if (stored) {
      const messages = JSON.parse(stored)
      setMessages(messages)
      calculateStats(messages)
    } else {
      // Create some demo data
      const demoMessages: ContactMessage[] = [
        {
          id: 1,
          name: "John Doe",
          email: "john@example.com",
          message: "Hi! I really liked your portfolio. Would you be interested in working on a project together?",
          created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          read_at: null
        },
        {
          id: 2,
          name: "Jane Smith",
          email: "jane@company.com",
          message: "Your work looks amazing! We're looking for a developer for our startup. Are you available?",
          created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          read_at: new Date().toISOString()
        },
        {
          id: 3,
          name: "Mike Johnson",
          email: "mike@tech.com",
          message: "Great portfolio! I'd like to discuss a potential collaboration opportunity.",
          created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          read_at: null
        }
      ]
      setMessages(demoMessages)
      localStorage.setItem('contactMessages', JSON.stringify(demoMessages))
      calculateStats(demoMessages)
    }
  }

  const loadStats = async () => {
    try {
      console.log('Loading stats from:', `${API_BASE}/admin/contacts/stats`)
      const response = await fetch(`${API_BASE}/admin/contacts/stats`)
      if (response.ok) {
        const result: ApiResponse<Stats> = await response.json()
        console.log('Stats Response:', result)
        setStats(result.data)
      } else {
        console.error('Failed to load stats:', response.status, response.statusText)
      }
    } catch (error) {
      console.error('Error loading stats:', error)
      console.log('Could not load stats from backend')
    }
  }

  const calculateStats = (messages: ContactMessage[]) => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    const stats = {
      total: messages.length,
      unread: messages.filter(m => !m.read_at).length,
      today: messages.filter(m => new Date(m.created_at) >= today).length,
      this_week: messages.filter(m => new Date(m.created_at) >= weekAgo).length
    }
    setStats(stats)
  }

  const deleteMessage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this message?')) return

    try {
      const response = await fetch(`${API_BASE}/admin/contacts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`,
          'Content-Type': 'application/json'
        }
      })
      if (response.ok) {
        setMessages(messages.filter(m => m.id !== id))
        calculateStats(messages.filter(m => m.id !== id))
        toast({
          title: "Message deleted",
          description: "The message has been deleted successfully.",
        })
      } else {
        throw new Error('Failed to delete')
      }
    } catch (error) {
      // Fallback to localStorage
      const updatedMessages = messages.filter(m => m.id !== id)
      setMessages(updatedMessages)
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages))
      calculateStats(updatedMessages)
      toast({
        title: "Message deleted",
        description: "The message has been deleted successfully.",
      })
    }
  }

  const markAsRead = async (message: ContactMessage) => {
    if (message.read_at) return

    try {
      const response = await fetch(`${API_BASE}/admin/contacts/${message.id}/read`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`,
          'Content-Type': 'application/json'
        }
      })
      if (response.ok) {
        const updatedMessage = { ...message, read_at: new Date().toISOString() }
        const updatedMessages = messages.map(m => m.id === message.id ? updatedMessage : m)
        setMessages(updatedMessages)
        localStorage.setItem('contactMessages', JSON.stringify(updatedMessages))
        calculateStats(updatedMessages)
      } else {
        throw new Error('Failed to mark as read')
      }
    } catch (error) {
      // Fallback to localStorage
      const updatedMessage = { ...message, read_at: new Date().toISOString() }
      const updatedMessages = messages.map(m => m.id === message.id ? updatedMessage : m)
      setMessages(updatedMessages)
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages))
      calculateStats(updatedMessages)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.message.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = !filterUnread || !message.read_at
    
    return matchesSearch && matchesFilter
  })

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    setIsAuthenticated(false)
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="admin@example.com" />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>
              <Button className="w-full" onClick={() => setIsAuthenticated(true)}>
                Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Portfolio Admin</h1>
              <p className="text-sm text-gray-500">Contact Messages Management</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={loadMessages} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button onClick={handleLogout} variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unread</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.unread}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.today}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.this_week}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search messages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant={filterUnread ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterUnread(!filterUnread)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Unread Only
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Messages List */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Messages ({filteredMessages.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No messages</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || filterUnread 
                    ? "No messages match your search criteria." 
                    : "No contact messages have been received yet."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((message) => (
                  <div key={message.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-600" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="text-sm font-medium text-gray-900">{message.name}</h3>
                            {!message.read_at && (
                              <Badge variant="destructive" className="text-xs">New</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{message.email}</p>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {message.message.substring(0, 100)}...
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">{formatDate(message.created_at)}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedMessage(message)
                            if (!message.read_at) markAsRead(message)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteMessage(message.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium">Message Details</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedMessage(null)}
              >
                ×
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="mt-1 text-sm text-gray-900">{selectedMessage.name}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="mt-1 text-sm text-gray-900">{selectedMessage.email}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <p className="mt-1 text-sm text-gray-900">{formatDate(selectedMessage.created_at)}</p>
              </div>
              
              {selectedMessage.ip_address && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">IP Address</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedMessage.ip_address}</p>
                </div>
              )}
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setSelectedMessage(null)}
              >
                Close
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  deleteMessage(selectedMessage.id)
                  setSelectedMessage(null)
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 