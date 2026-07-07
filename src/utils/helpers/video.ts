export type VideoSource =
  | { type: "youtube"; src: string; id: string }
  | { type: "mp4"; src: string }
  | { type: "unknown"; src: string };

export const parseVideoUrl = (url: string): VideoSource => {
  if (!url) {
    return { type: "unknown", src: "" };
  }

  // 🎬 MP4 / WEBM / OGG
  if (url.match(/\.(mp4|webm|ogg)$/)) {
    return { type: "mp4", src: url };
  }

  // ▶️ YouTube
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    let videoId = "";

    if (url.includes("youtu.be")) {
      videoId = url.split("youtu.be/")[1]?.split("?")[0] || "";
    } else {
      videoId = url.split("v=")[1]?.split("&")[0] || "";
    }

    return {
      type: "youtube",
      id: videoId,
      src: `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&mute=1`,
    };
  }

  return { type: "unknown", src: url };
};
