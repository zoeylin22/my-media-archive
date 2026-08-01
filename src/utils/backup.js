import { APP_VERSION } from "../constants/version";

export function createBackupData(animeList, movieList, seriesList) {
  return {
    app: "My Media Archive",
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    anime: animeList,
    movie: movieList,
    series: seriesList,
  };
}

export function downloadBackup(animeList, movieList, seriesList) {
  const backupData = createBackupData(
    animeList,
    movieList,
    seriesList,
  );

  const json = JSON.stringify(backupData, null, 2);
  const blob = new Blob([json], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  const today = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.download = `my-media-archive-${today}.json`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export function readBackupFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error("檔案讀取失敗，請重新選擇。"));
    };

    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);

        if (!data || typeof data !== "object") {
          throw new Error("備份格式不正確。");
        }

        const anime = Array.isArray(data.anime)
          ? data.anime
          : [];

        const movie = Array.isArray(data.movie)
          ? data.movie
          : [];

        const series = Array.isArray(data.series)
          ? data.series
          : [];

        resolve({
          anime,
          movie,
          series,
          version: data.version ?? "未知",
          exportedAt: data.exportedAt ?? "",
        });
      } catch {
        reject(
          new Error(
            "無法匯入此檔案，請確認它是 My Media Archive 的 JSON 備份。",
          ),
        );
      }
    };

    reader.readAsText(file);
  });
}