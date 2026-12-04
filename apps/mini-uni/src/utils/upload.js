import { sliceFile, calcPendingChunks } from '@portfolio/shared'

const PROGRESS_KEY = 'xinzhi_upload_progress'

function compressImage(filePath) {
  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    uni.compressImage({
      src: filePath,
      quality: 70,
      success: (result) => resolve(result.tempFilePath),
      fail: reject
    })
    // #endif
    // #ifdef H5
    const image = new Image()
    image.onload = () => {
      const canvas = document.createElement('canvas')
      const scale = Math.min(1, 1280 / image.width)
      canvas.width = image.width * scale
      canvas.height = image.height * scale
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.7))
    }
    image.onerror = reject
    image.src = filePath
    // #endif
  })
}

async function readBlob(filePath) {
  if (/^data:/.test(filePath)) {
    const response = await fetch(filePath)
    return response.blob()
  }
  if (typeof uni.getFileSystemManager === 'function') {
    const result = await uni.getFileSystemManager().readFile({ filePath, encoding: 'binary' })
    return result.data
  }
  return fetch(filePath).then((response) => response.blob())
}

export async function chooseAndUpload(onProgress) {
  const chosen = await uni.chooseImage({ count: 3, sizeType: ['compressed'] })
  const uploaded = []
  for (const filePath of chosen.tempFilePaths) {
    const source = await compressImage(filePath)
    const blob = await readBlob(source)
    const chunks = sliceFile(blob, 2 * 1024 * 1024)
    const uploadId = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const progressKey = `${PROGRESS_KEY}:${uploadId}`
    const stored = uni.getStorageSync(progressKey) || []
    for (const index of calcPendingChunks(stored, chunks.length)) {
      await uploadChunk(uploadId, index, chunks[index].blob)
      stored.push(index)
      uni.setStorageSync(progressKey, stored)
      onProgress?.(index + 1, chunks.length)
    }
    uploaded.push(uploadId)
  }
  return uploaded
}

function uploadChunk(uploadId, index, blob) {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `/api/claim/upload/chunk?uploadId=${uploadId}&index=${index}`,
      filePath: blob,
      name: 'chunk',
      success: resolve,
      fail: reject
    })
  })
}
