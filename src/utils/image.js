const MAX_IMAGE_WIDTH = 900;
const MAX_IMAGE_HEIGHT = 1200;
const IMAGE_QUALITY = 0.82;

export function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error("圖片讀取失敗"));
    };

    reader.onload = () => {
      const image = new Image();

      image.onerror = () => {
        reject(new Error("圖片格式無法讀取"));
      };

      image.onload = () => {
        const scale = Math.min(
          1,
          MAX_IMAGE_WIDTH / image.width,
          MAX_IMAGE_HEIGHT / image.height,
        );

        const width = Math.max(
          1,
          Math.round(image.width * scale),
        );

        const height = Math.max(
          1,
          Math.round(image.height * scale),
        );

        const canvas =
          document.createElement("canvas");

        const context = canvas.getContext("2d");

        if (!context) {
          reject(
            new Error("瀏覽器無法處理圖片"),
          );
          return;
        }

        canvas.width = width;
        canvas.height = height;

        context.fillStyle = "#ffffff";
        context.fillRect(
          0,
          0,
          width,
          height,
        );

        context.drawImage(
          image,
          0,
          0,
          width,
          height,
        );

        resolve(
          canvas.toDataURL(
            "image/jpeg",
            IMAGE_QUALITY,
          ),
        );
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}