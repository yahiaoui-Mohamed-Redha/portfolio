import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const COUNTER_FILE = path.join(process.cwd(), 'visitor-count.json')

// Initialize counter file if it doesn't exist
if (!fs.existsSync(COUNTER_FILE)) {
  fs.writeFileSync(COUNTER_FILE, JSON.stringify({ count: 0 }))
}

export async function GET() {
  try {
    const data = JSON.parse(fs.readFileSync(COUNTER_FILE, 'utf-8'))
    return NextResponse.json({ count: data.count })
  } catch (error) {
    return NextResponse.json({ count: 0 })
  }
}

export async function POST() {
  try {
    const data = JSON.parse(fs.readFileSync(COUNTER_FILE, 'utf-8'))
    data.count += 1
    fs.writeFileSync(COUNTER_FILE, JSON.stringify(data))
    return NextResponse.json({ count: data.count })
  } catch (error) {
    return NextResponse.json({ count: 0 })
  }
} 