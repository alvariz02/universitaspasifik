import { withStaffAccess } from '@/lib/api-access'
import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

type RouteContext = { params: Promise<{ id: string }> }

async function handlePUT(request: Request, { params }: RouteContext) {
  const { id: idParam } = await params
  const id = Number(idParam)
  if (!Number.isSafeInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID flyer tidak valid' }, { status: 400 })
  }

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

    const flyer = await db.flyer.update({
      where: { id },
      data: {
        title: title.trim(),
        imageUrl: imageUrl.trim(),
        orderPosition: orderPosition ?? 0,
        isActive: isActive ?? true,
      },
    })

    return NextResponse.json(flyer)
  } catch (error) {
    if ((error as { code?: string })?.code === 'P2025') {
      return NextResponse.json({ error: 'Flyer tidak ditemukan' }, { status: 404 })
    }
    console.error('Error updating flyer:', error)
    return NextResponse.json({ error: 'Gagal memperbarui flyer' }, { status: 500 })
  }
}

async function handleDELETE(_request: Request, { params }: RouteContext) {
  const { id: idParam } = await params
  const id = Number(idParam)
  if (!Number.isSafeInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID flyer tidak valid' }, { status: 400 })
  }

  try {
    await db.flyer.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    if ((error as { code?: string })?.code === 'P2025') {
      return NextResponse.json({ error: 'Flyer tidak ditemukan' }, { status: 404 })
    }
    console.error('Error deleting flyer:', error)
    return NextResponse.json({ error: 'Gagal menghapus flyer' }, { status: 500 })
  }
}

export const PUT = withStaffAccess('flyers', handlePUT)
export const DELETE = withStaffAccess('flyers', handleDELETE)
