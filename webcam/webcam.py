"""Show live YOLOv8n detections from the default webcam. Press Q to quit."""

from pathlib import Path

import cv2
from ultralytics import YOLO


def main():
    weights = Path(__file__).with_name("best.pt")
    if not weights.is_file():
        raise SystemExit("Place best.pt in the same folder as webcam.py.")

    model = YOLO(str(weights))
    cap = cv2.VideoCapture(0)

    try:
        if not cap.isOpened():
            raise SystemExit("Could not open the webcam. Check camera permissions and close other camera apps.")

        while True:
            ret, frame = cap.read()
            if not ret:
                raise SystemExit("Could not read a frame from the webcam.")

            result = model(frame, verbose=False)[0]
            annotated_frame = result.plot()
            cv2.imshow("TreeVision - Press Q to quit", annotated_frame)

            if cv2.waitKey(1) & 0xFF in (ord("q"), ord("Q")):
                break
    finally:
        cap.release()
        cv2.destroyAllWindows()


if __name__ == "__main__":
    main()
