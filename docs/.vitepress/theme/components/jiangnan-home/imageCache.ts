const imageCache = new Map<string, Promise<HTMLImageElement>>()

/**
 * Shared client-side image loader & cache so RainBackdropCanvas and WaterShaderTitle
 * reuse the exact same network fetch and decoded bitmap without duplicate work.
 */
export function loadSceneImage(url: string): Promise<HTMLImageElement> {
  if (typeof window === 'undefined' || !url) {
    return Promise.reject(new Error('Image loading requires browser environment'))
  }
  const cached = imageCache.get(url)
  if (cached) return cached

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = (err) => {
      imageCache.delete(url)
      reject(err)
    }
    img.src = url
    if (img.complete && img.naturalWidth > 0) {
      resolve(img)
    }
  })

  imageCache.set(url, promise)
  return promise
}

export function registerLoadedImage(url: string, img: HTMLImageElement) {
  if (!url || !img.complete || img.naturalWidth <= 0) return
  if (!imageCache.has(url)) {
    imageCache.set(url, Promise.resolve(img))
  }
}
