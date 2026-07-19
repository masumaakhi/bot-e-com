const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY || "";

export interface ImgBBResponse {
  data: {
    id: string;
    url: string;
    display_url: string;
    delete_url: string;
    thumb: { url: string };
    medium: { url: string };
  };
  success: boolean;
}

export async function uploadToImgBB(
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("key", IMGBB_API_KEY);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://api.imgbb.com/1/upload");

    if (onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          onProgress(Math.round((e.loaded / e.total) * 100));
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status === 200) {
        const result: ImgBBResponse = JSON.parse(xhr.responseText);
        if (result.success) {
          resolve(result.data.display_url);
        } else {
          reject(new Error("ImgBB upload failed"));
        }
      } else {
        reject(new Error(`Upload failed with status ${xhr.status}`));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(formData);
  });
}

export async function uploadMultipleToImgBB(
  files: File[],
  onProgress?: (index: number, percent: number) => void
): Promise<string[]> {
  const urls: string[] = [];
  for (let i = 0; i < files.length; i++) {
    const url = await uploadToImgBB(files[i], (p) => onProgress?.(i, p));
    urls.push(url);
  }
  return urls;
}
