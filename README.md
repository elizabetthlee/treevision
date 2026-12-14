# TreeVision

TreeVision draws boxes around trees in live webcam footage, photos and video frames. The webcam demo runs a trained YOLOv8n model locally. The web app lets you inspect an uploaded image or sample a video without installing Python.

[Try the web demo](https://treevision.lovable.app/#demo) · [Run the webcam demo](#webcam-demo) · [View training history](webcam/training_history.csv)

| | Webcam | Web app |
|---|---|---|
| Input | Live camera frames | Photo or selected video frames |
| Model | YOLOv8n on your computer | Gemini 2.5 Flash via a Supabase Edge Function |
| Display | OpenCV window with labeled boxes | Canvas overlay with boxes, counts and confidence scores |
| Code | [Python script](webcam/webcam.py) | [React interface](src/components/DemoSection.tsx) and [detection function](supabase/functions/detect-trees/index.ts) |

## Webcam demo

The [Python script](webcam/webcam.py) opens the default camera with OpenCV, runs YOLO on each frame and displays the predictions. The trained weights are included in [best.pt](webcam/best.pt).

From the repository root, run these commands in Windows PowerShell with Python 3.11 installed.

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r webcam/requirements.txt
.\.venv\Scripts\python.exe webcam/webcam.py
```

Click the webcam window and press **Q** to exit. If the camera is busy, close other apps using it and try again.

### Model results

The saved YOLOv8n checkpoint includes 26 epochs of [training history](webcam/training_history.csv). Both validation scores peaked at epoch 18. The model reached **40.93% mAP50** and **25.69% mAP50–95**. The second metric uses a wider range of overlap thresholds, including stricter requirements for how closely the boxes fit.

![YOLOv8n validation scores across 26 epochs, with both peaks at epoch 18](webcam/validation.png)

These scores cover all six labels in the checkpoint and apply only to the webcam model. The original labels are `Tree`, `b`, `ku-sa`, `tree`, `trees` and `wires`. The demo preserves them as recorded. A useful next step would be to review the annotations and reconcile the overlapping tree labels before retraining.

## Web app

[Open TreeVision](https://treevision.lovable.app/) and choose **Try Demo**. Drop in a photo to start detection, or pause a video and select **Detect Frame**. **Auto Detect** samples a frame every three seconds during playback.

The [React interface](src/components/DemoSection.tsx) sends the photo or sampled frame to a [Supabase Edge Function](supabase/functions/detect-trees/index.ts). The function requests bounding boxes, labels and confidence scores from Gemini 2.5 Flash through the Lovable AI Gateway. The browser converts the coordinates to pixels and draws the boxes on an HTML canvas.

Each result summarizes one image or frame. The same tree can appear in multiple frames, so adding the counts would overestimate the number of unique trees.

### Run the web app locally

The frontend uses React, TypeScript, Vite and Tailwind CSS. Detection requires a Supabase project with the `detect-trees` function deployed and a valid `LOVABLE_API_KEY` configured as a server-side secret. Keep this key out of the browser and Git.

1. Install Node.js 22 or newer and npm. Open a terminal in the repository root.
2. Copy [`.env.example`](.env.example) to `.env.local`. Fill in your Supabase project URL and publishable key.
3. Install dependencies and start Vite.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:8080](http://localhost:8080).

## Licenses

The web project includes its original [MIT license](LICENSE). The YOLO checkpoint identifies [AGPL-3.0](webcam/AGPL-3.0.txt) in its metadata. See [Ultralytics licensing](https://ultralytics.com/license) for details.
