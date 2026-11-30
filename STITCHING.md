# Scene preview, assembly and export

Own master geometry, timeline placement and encoding here. Deliver **1080 × 1350 px (4:5)** unless another format is explicitly requested. Use a consistent fps across all timelines. **30 fps** is the planning default.

1. Build each scene in the existing Remotion project or the agreed app. Register the local time sequence as a preview composition with the same visual source that the master uses. Review each scene in Studio or render it to a dedicated folder under the OS temporary directory. Run the [visual storytelling check](QUALITY-ASSURANCE.md#visual-storytelling) on the preview and record timecodes, measurements and any needed stills in the project QA evidence.
2. Use one master edit decision list. Record scenario and composition IDs, inclusive local in, exclusive out, usable frames, master interval and join owner. With hard cuts, sum usable frames. Subtract overlaps once, and add the durations of inserted clips. A cut overlay leaves timing intact. Use named `Series.Sequence` or explicit `Sequence` nodes. Introduce transitions only when the action or meaning calls for them. [Remotion Series](https://www.remotion.dev/docs/series), [TransitionSeries](https://www.remotion.dev/docs/transitions/transitionseries)
3. Align the visual cues to the approved take and check that the results stay readable after trims and transitions. Add the voice, approved instrumental and effects once on the master. Add the validated caption track and account for scene preview offsets. Follow [Audio standards](AUDIO-STANDARDS.md).
4. Keep one video per project by default. During review, retain `previews/full-preview.mp4`. After approval and successful verification of the final export in `exports/`, remove the superseded review MP4. Record the final composition, version, codec and frame count in the project edit plan.
5. Pass an explicit output path for every render. Use a dedicated OS temporary folder for raw encodes, scene clips and replacement candidates. Once the retained video passes [Quality assurance](QUALITY-ASSURANCE.md), clear the temporary files created for that render. Keep the repository’s `out/` empty. Retain additional video files only when the brief explicitly calls for them.

```powershell
npm run dev
npx remotion render src/index.ts Master projects/my-topic/previews/full-preview.mp4 --codec=h264 --pixel-format=yuv420p --audio-codec=aac
ffprobe -v error -count_frames -show_streams -show_format -of json projects/my-topic/previews/full-preview.mp4
```

Use H.264 MP4, yuv420p and AAC for voiced delivery unless the brief specifies otherwise. Probe the encoder output before delivery. If the renderer emitted full-range yuvj420p and the delivery requires limited-range BT.709, convert the levels and the reported input matrix with FFmpeg. Apply the actual target tags after conversion and preserve unchanged audio. The benchmark review uses this normalization. Retain editable source alongside the approved deliverable. [Remotion rendering](https://www.remotion.dev/docs/cli/render)
