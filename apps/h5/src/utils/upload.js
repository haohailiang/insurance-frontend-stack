import { sliceFile, calcPendingChunks } from '@portfolio/shared'

const PROGRESS_KEY = 'xinzhi_h5_upload'

async function compressImage(file) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1280 / bitmap.width)
  const canvas = document.createElement('canvas')
  canvas.width = bitmap.width * scale
  canvas.height = bitmap.height * scale
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close?.()
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.7))
  return blob || file
}

export async function uploadFiles(files, onProgress) {
  const uploadIds = []
  for (const file of files) {
    const compressed = await compressImage(file)
    const chunks = sliceFile(compressed, 2 * 1024 * 1024)
    const uploadId = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const key = `${PROGRESS_KEY}:${uploadId}`
    const uploaded = JSON.parse(localStorage.getItem(key) || '[]')
    for (const index of calcPendingChunks(uploaded, chunks.length)) {
      const body = new FormData()
      body.append('uploadId', uploadId)
      body.append('index', String(index))
      body.append('chunk', chunks[index].blob)
      await fetch(`/api/claim/upload/chunk?uploadId=${uploadId}&index=${index}`, { method: 'POST', body })
      uploaded.push(index)
      localStorage.setItem(key, JSON.stringify(uploaded))
      onProgress?.(uploaded.length, chunks.length)
    }
    uploadIds.push(uploadId)
  }
  return uploadIds
}
