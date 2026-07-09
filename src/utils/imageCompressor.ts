export interface CompressionResult {
  base64: string;
  originalSize: number; // in bytes
  compressedSize: number; // in bytes
  compressionPercentage: number;
}

/**
 * Compresses an image file on the client side using Canvas.
 * Reduces dimensions to max width/height of 800px and sets quality to 0.7.
 */
export function compressImage(file: File, maxWidth: number = 800, maxHeight: number = 800): Promise<CompressionResult> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('File is not an image'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate aspect-ratio preserving dimensions
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not get 2D context from canvas'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Compress using image/jpeg with 0.75 quality
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);

        // Calculate compressed size from base64 length
        // Base64 size is approx 4/3 of the actual binary size
        const stringLength = compressedBase64.length - 'data:image/jpeg;base64,'.length;
        const compressedSize = Math.round(stringLength * 0.75);

        const originalSize = file.size;
        const compressionPercentage = Math.round(((originalSize - compressedSize) / originalSize) * 100);

        resolve({
          base64: compressedBase64,
          originalSize,
          compressedSize,
          compressionPercentage: compressionPercentage > 0 ? compressionPercentage : 0
        });
      };
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Format bytes into human readable format
 */
export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
