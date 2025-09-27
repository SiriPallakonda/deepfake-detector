
import { AnalysisResult, Decision } from '../types';

/**
 * Simulates analyzing a video file to detect deepfakes.
 * This function extracts the middle frame of the video, draws a simulated
 * analysis overlay on it, and returns the result.
 * @param file The video file to analyze.
 * @returns A promise that resolves to an AnalysisResult object.
 */
export const analyzeVideo = (file: File): Promise<AnalysisResult> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.src = URL.createObjectURL(file);
    
    video.onloadedmetadata = () => {
      // Seek to the middle of the video
      video.currentTime = video.duration / 2;
    };

    video.onseeked = () => {
      const canvas = document.createElement('canvas');
      const targetWidth = 500;
      const scale = targetWidth / video.videoWidth;
      canvas.width = targetWidth;
      canvas.height = video.videoHeight * scale;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Could not get canvas context.'));
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(video.src); // Clean up object URL

      // --- SIMULATED DETECTION LOGIC ---
      const randomFactor = Math.random();
      let decision: Decision;
      let reason: string;
      let color: string;

      // Let's pretend we have some detection metrics
      const faceDetected = randomFactor > 0.1; // 90% chance to "detect" a face
      const eyesDetected = faceDetected && randomFactor > 0.2; // 80% chance for eyes if face is there
      const sharpness = 50 + (Math.random() * 100); // Random sharpness between 50-150

      if (eyesDetected && sharpness > 60) {
        decision = Decision.REAL;
        reason = "Face & eyes detected, texture looks normal.";
        color = "rgba(0, 255, 0, 1)"; // Green
      } else if (faceDetected && !eyesDetected) {
        decision = Decision.FAKE;
        reason = "Eyes missing or unnatural.";
        color = "rgba(255, 0, 0, 1)"; // Red
      } else if (faceDetected && sharpness <= 60) {
        decision = Decision.FAKE;
        reason = "Blurred / inconsistent skin texture.";
        color = "rgba(255, 0, 0, 1)"; // Red
      } else {
        decision = Decision.FAKE;
        reason = "No face detected in the frame.";
        color = "rgba(255, 0, 0, 1)"; // Red
      }

      // Draw simulated bounding boxes and text
      ctx.font = 'bold 24px Arial';
      ctx.fillStyle = color;
      ctx.fillText(decision, 20, 40);

      ctx.font = '16px Arial';
      ctx.fillStyle = color;
      ctx.fillText(`Reason: ${reason}`, 20, 70);

      if(faceDetected) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        const faceX = canvas.width * 0.25;
        const faceY = canvas.height * 0.2;
        const faceW = canvas.width * 0.5;
        const faceH = canvas.height * 0.6;
        ctx.strokeRect(faceX, faceY, faceW, faceH);

        if(eyesDetected) {
            ctx.lineWidth = 2;
            ctx.strokeRect(faceX + faceW * 0.15, faceY + faceH * 0.25, faceW * 0.2, faceH * 0.1);
            ctx.strokeRect(faceX + faceW * 0.65, faceY + faceH * 0.25, faceW * 0.2, faceH * 0.1);
        }
      }
      // --- END OF SIMULATION ---

      const imgSrc = canvas.toDataURL('image/png');

      // Simulate processing time
      setTimeout(() => {
        resolve({
          imgSrc,
          decision,
          reason,
        });
      }, 1500 + Math.random() * 1000); // Simulate 1.5-2.5 seconds of work
    };

    video.onerror = () => {
      URL.revokeObjectURL(video.src);
      reject(new Error('Failed to load video file. It might be corrupt or in an unsupported format.'));
    };
  });
};
