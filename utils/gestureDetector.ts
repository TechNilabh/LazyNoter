import { Pose } from "@mediapipe/pose";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";

export async function initPoseDetection(videoElement: HTMLVideoElement) {
  let cameraStream: MediaStream | null = null;
  let animationFrameId: number | null = null;

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoElement.srcObject = cameraStream;

    // Wait for the video to be ready
    await new Promise<void>((resolve) => {
      if (videoElement.readyState >= 3) {
        resolve();
      } else {
        videoElement.onloadeddata = () => resolve();
      }
    });

    const pose = new Pose({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    pose.onResults((results: any) => {
      // 👋 Analyze pose landmarks here
      console.log(results.poseLandmarks);
      // e.g., calculate angle of neck for nodding or hand above shoulder for raised hand
    });

    videoElement.play();

    const detectFrame = async () => {
      await pose.send({ image: videoElement });
      animationFrameId = requestAnimationFrame(detectFrame);
    };

    detectFrame();

    // Return a cleanup function
    return () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
      }
      videoElement.srcObject = null;
    };
  } catch (error) {
    console.error("Error accessing camera or initializing pose detection:", error);
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
    }
    videoElement.srcObject = null;
    return () => {};
  }
}
