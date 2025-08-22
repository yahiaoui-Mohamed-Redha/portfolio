import { NextRequest, NextResponse } from 'next/server'

const PHP_API_BASE = 'http://localhost/simple-api/api'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const unread = searchParams.get('unread')
    
    let url = `${PHP_API_BASE}/admin/contacts`
    if (unread) {
      url += `?unread=${unread}`
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error(`PHP API responded with status: ${response.status}`)
    }
    
    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error proxying to PHP API:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch data from backend' },
      { status: 500 }
    )
  }
} 