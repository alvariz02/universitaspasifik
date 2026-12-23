'use client'

import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import FileUpload from '@/components/admin/FileUpload'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { useConfirm } from '@/hooks/use-confirm'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Image as ImageIcon, Pencil, Plus, Trash2, X } from 'lucide-react'

interface Flyer {
  id: number
  title: string
  imageUrl: string
  orderPosition: number
  isActive: boolean
}

interface FlyerForm {
  title: string
  imageUrl: string
  orderPosition: number
  isActive: boolean
}

const emptyForm: FlyerForm = {
  title: '',
  imageUrl: '',
  orderPosition: 0,
  isActive: true,
}

export default function AdminFlyersPage() {
  const { toast } = useToast()
  const { confirm, isOpen, options, handleConfirm, setIsOpen } = useConfirm()
  const [flyers, setFlyers] = useState<Flyer[]>([])
  const [form, setForm] = useState<FlyerForm>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    void fetchFlyers()
  }, [])

  const fetchFlyers = async () => {
    setLoading(true)
    setLoadError('')
    try {
      const response = await fetch('/api/flyers')
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Gagal memuat data flyer')
      }
      setFlyers(await response.json())
    } catch (error) {
      console.error('Error fetching flyers:', error)
      setLoadError(error instanceof Error ? error.message : 'Gagal memuat data flyer')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const startEditing = (flyer: Flyer) => {
    setEditingId(flyer.id)
    setForm({
      title: flyer.title,
      imageUrl: flyer.imageUrl,
      orderPosition: flyer.orderPosition,
      isActive: flyer.isActive,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.imageUrl) {
      toast({
        title: 'Data belum lengkap',
        description: 'Judul dan gambar flyer wajib diisi.',
        variant: 'destructive',
      })
      return
    }

    setSaving(true)
    try {
      const response = await fetch(editingId ? `/api/flyers/${editingId}` : '/api/flyers', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Gagal menyimpan flyer')
      }

      toast({
        title: editingId ? 'Flyer diperbarui' : 'Flyer ditambahkan',
        description: `"${form.title.trim()}" berhasil disimpan.`,
      })
      resetForm()
      await fetchFlyers()
    } catch (error) {
      console.error('Error saving flyer:', error)
      toast({
        title: 'Gagal menyimpan flyer',
        description: error instanceof Error ? error.message : 'Silakan coba lagi.',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (flyer: Flyer) => {
    const confirmed = await confirm({
      title: 'Hapus Flyer',
      description: `Hapus flyer "${flyer.title}"?`,
      confirmText: 'Hapus',
      cancelText: 'Batal',
      variant: 'destructive',
    })
    if (!confirmed) return

    try {
      const response = await fetch(`/api/flyers/${flyer.id}`, { method: 'DELETE' })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Gagal menghapus flyer')
      }
      setFlyers((current) => current.filter((item) => item.id !== flyer.id))
      if (editingId === flyer.id) resetForm()
      toast({ title: 'Flyer dihapus', description: `"${flyer.title}" berhasil dihapus.` })
    } catch (error) {
      console.error('Error deleting flyer:', error)
      toast({
        title: 'Gagal menghapus flyer',
        description: error instanceof Error ? error.message : 'Silakan coba lagi.',
        variant: 'destructive',
      })
    }
  }

  return (
    <AdminLayout>
      <div className="mx-auto max-w-7xl p-4 sm:p-8">
        <div className="admin-page-header mb-6">
          <h1 className="admin-title text-unipas-primary">Kelola Flyer Ucapan</h1>
          <p className="mt-2 text-muted-foreground">
            Upload dan atur flyer ucapan yang ditampilkan setelah statistik di halaman utama.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-8 rounded-xl border bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-unipas-primary">
              {editingId ? 'Edit Flyer' : 'Tambah Flyer'}
            </h2>
            {editingId && (
              <Button type="button" variant="outline" onClick={resetForm}>
                <X className="mr-2 h-4 w-4" />
                Batal
              </Button>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="flyer-title">Judul / teks alternatif</Label>
              <Input
                id="flyer-title"
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                placeholder="Contoh: Selamat atas pencapaian..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Gambar Flyer</Label>
              <FileUpload value={form.imageUrl} onChange={(imageUrl) => setForm({ ...form, imageUrl })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="flyer-order">Urutan tampil</Label>
              <Input
                id="flyer-order"
                type="number"
                min="0"
                step="1"
                value={form.orderPosition}
                onChange={(event) => setForm({ ...form, orderPosition: Number(event.target.value) })}
              />
            </div>
            <label className="flex items-center gap-3 self-end pb-2 text-sm">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => setForm({ ...form, isActive: event.target.checked })}
                className="h-4 w-4 accent-unipas-primary"
              />
              Tampilkan di halaman utama
            </label>
          </div>

          <div className="mt-6 flex justify-end">
            <Button type="submit" disabled={saving} className="bg-unipas-primary hover:bg-unipas-accent">
              <Plus className="mr-2 h-4 w-4" />
              {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah Flyer'}
            </Button>
          </div>
        </form>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-unipas-primary">Daftar Flyer</h2>
          {loading ? (
            <p className="py-8 text-center text-muted-foreground">Memuat data...</p>
          ) : loadError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
              <p>{loadError}</p>
              <Button type="button" variant="outline" className="mt-3" onClick={() => void fetchFlyers()}>
                Coba Lagi
              </Button>
            </div>
          ) : flyers.length === 0 ? (
            <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
              <ImageIcon className="mx-auto mb-3 h-8 w-8" />
              Belum ada flyer yang ditambahkan.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {flyers.map((flyer) => (
                <article key={flyer.id} className="overflow-hidden rounded-xl border bg-white shadow-sm">
                  <img src={flyer.imageUrl} alt={flyer.title} className="h-56 w-full object-contain bg-gray-50" />
                  <div className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-unipas-primary">{flyer.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">Urutan: {flyer.orderPosition}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${flyer.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                        {flyer.isActive ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </div>
                    <div className="flex gap-2 border-t pt-3">
                      <Button type="button" variant="outline" className="flex-1" onClick={() => startEditing(flyer)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Button>
                      <Button type="button" variant="destructive" aria-label={`Hapus ${flyer.title}`} onClick={() => void handleDelete(flyer)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <ConfirmDialog
          open={isOpen}
          onOpenChange={setIsOpen}
          title={options.title}
          description={options.description}
          confirmText={options.confirmText}
          cancelText={options.cancelText}
          variant={options.variant}
          onConfirm={handleConfirm}
        />
      </div>
    </AdminLayout>
  )
}
