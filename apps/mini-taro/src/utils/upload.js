import Taro from '@tarojs/taro'
import { calcPendingChunks } from '@portfolio/shared'

const PROGRESS_KEY = 'xinzhi_taro_upload'

export async function chooseAndUpload(onProgress) {
  const chosen = await Taro.chooseImage({ count: 3, sizeType: ['compressed'] })
  const ids = []
  for (const filePath of chosen.tempFilePaths) {
    let source = filePath
    if (process.env.TARO_ENV === 'weapp') {
      const compressed = await Taro.compressImage({ src: filePath, quality: 70 })
      source = compressed.tempFilePath
    }
    const info = await Taro.getImageInfo({ src: source })
    const total = Math.max(1, Math.ceil((info.width * info.height) / (1280 * 1280)))
    const uploadId = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const stored = Taro.getStorageSync(`${PROGRESS_KEY}:${uploadId}`) || []
    for (const index of calcPendingChunks(stored, total)) {
      await uploadChunk(uploadId, index, source)
      stored.push(index)
      Taro.setStorageSync(`${PROGRESS_KEY}:${uploadId}`, stored)
      onProgress?.(index + 1, total)
    }
    ids.push(uploadId)
  }
  return ids
}

function uploadChunk(uploadId, index, filePath) {
  return Taro.uploadFile({
    url: `/api/claim/upload/chunk?uploadId=${uploadId}&index=${index}`,
    filePath,
    name: 'chunk'
  })
}
