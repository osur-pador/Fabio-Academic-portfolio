/* =====================================================================
   MEDIA CONFIG — the only file you need to edit to add photos/videos.

   Image:   { type: "image",   src: "assets/photos/robot-front.jpg", alt: "..." }
   YouTube: { type: "youtube", id: "dQw4w9WgXcQ" }   // ID from youtu.be/<ID>
   Local:   { type: "video",   src: "assets/videos/clip.mp4" }  // short clips only

   Leave src / id empty ("") to keep the placeholder frame.
   ===================================================================== */

window.MEDIA = {
  /* Header portrait */
  portrait: { type: "image", src: "", alt: "Fabio Nicolás Osorio Castañeda" },

  /* Platform */
  platform_robot: { type: "image", src: "", alt: "Person-following mobile robot, full view" },

  /* 01 — Person-following */
  tracking_video: { type: "youtube", id: "" },
  tracking_1: { type: "image", src: "", alt: "Robot following a person in a corridor" },
  tracking_2: { type: "image", src: "", alt: "Camera view with detection box and head target point" },
  tracking_plot_1: { type: "image", src: "", alt: "Pan-tilt centering error over time" },
  tracking_plot_2: { type: "image", src: "", alt: "Robot–person distance versus reference" },

  /* 02 — Re-identification */
  reid_video: { type: "youtube", id: "" },
  reid_1: { type: "image", src: "", alt: "Target identity before occlusion" },
  reid_2: { type: "image", src: "", alt: "Occlusion or crossing with another person" },
  reid_3: { type: "image", src: "", alt: "Target re-identified with the same ID" },

  /* 03 — Fall detection */
  fall_video: { type: "youtube", id: "" },
  fall_1: { type: "image", src: "", alt: "Pose skeleton during a controlled fall" },
  fall_2: { type: "image", src: "", alt: "Fall alert raised on the robot" },
  fall_plot: { type: "image", src: "", alt: "Model comparison or confusion matrix" },

  /* Hardware & fabrication */
  hw_1: { type: "image", src: "", alt: "Chassis and drive train" },
  hw_2: { type: "image", src: "", alt: "3D-printed pan-tilt head" },
  hw_3: { type: "image", src: "", alt: "Electronics: ESP32, drivers and wiring" },
  hw_4: { type: "image", src: "", alt: "SolidWorks CAD model" },
  hw_5: { type: "image", src: "", alt: "K230 edge-AI camera module test" },
  hw_6: { type: "image", src: "", alt: "Tracked or differential-drive robot" },

  /* Other work */
  other_uis: { type: "image", src: "", alt: "Social navigation robot (Revista UIS Ingenierías)" },
  other_fruit: { type: "image", src: "", alt: "Fruit-harvesting mobile robot" },
  other_omni: { type: "image", src: "", alt: "Omnidirectional social robot in Webots" },
  other_voice: { type: "image", src: "", alt: "Voice-to-hardware interface with STM32" },

  /* Talks */
  talk_1: { type: "image", src: "", alt: "IEEE LARS 2026, Bogotá" },
  talk_2: { type: "image", src: "", alt: "CoNMICyT, Hidalgo, Mexico" },
};
