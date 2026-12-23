import { withStaffAccess } from '@/lib/api-access'
import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

async function handleGET() {
  try {
    const flyers = await db.flyer.findMany({
      orderBy: [{ orderPosition: 'asc' }, { createdAt: 'desc' }],
    })

    return NextResponse.json(flyers)
  } catch (error) {
    console.error('Error fetching flyers:', error)
    return NextResponse.json({ error: 'Gagal memuat data flyer' }, { status: 500 })
  }
}

async function handlePOST(request: Request) {
  try {
    const body = await request.json()
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Data flyer tidak valid' }, { status: 400 })
    }

    const { title, imageUrl, orderPosition, isActive } = body
    if (typeof title !== 'string' || !title.trim() || typeof imageUrl !== 'string' || !imageUrl.trim()) {
      return NextResponse.json({ error: 'Judul dan gambar wajib diisi' }, { status: 400 })
    }
    if (orderPosition !== undefined && (!Number.isInteger(orderPosition) || orderPosition < 0)) {
      return NextResponse.json({ error: 'Urutan harus berupa angka nol atau lebih' }, { status: 400 })
    }
    if (isActive !== undefined && typeof isActive !== 'boolean') {
      return NextResponse.json({ error: 'Status flyer tidak valid' }, { status: 400 })
    }

    const flyer = await db.flyer.create({
      data: {
        title: title.trim(),
        imageUrl: imageUrl.trim(),
        orderPosition: orderPosition ?? 0,
        isActive: isActive ?? true,
      },
    })

    return NextResponse.json(flyer, { status: 201 })
  } catch (error) {
    console.error('Error creating flyer:', error)
    return NextResponse.json({ error: 'Gagal menyimpan flyer' }, { status: 500 })
  }
}

export const POST = withStaffAccess('flyers', handlePOST)
export const GET = withStaffAccess('flyers', handleGET)
