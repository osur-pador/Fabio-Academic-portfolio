/* =====================================================================
   MEDIA CONFIG — the only file you need to edit to add photos/videos.

   Image:   { type: "image",   src: "assets/photos/robot-front.jpg", alt: "..." }
   YouTube: { type: "youtube", id: "dQw4w9WgXcQ" }   // ID from youtu.be/<ID>
   Local:   { type: "video",   src: "assets/videos/clip.mp4" }  // short clips only

   Leave src / id empty ("") to keep the placeholder frame.
   ===================================================================== */

window.MEDIA = {
  portrait: { type: "image", src: "assets/photos/portrait.jpg", alt: "Fabio Nicolás Osorio Castañeda" },

  platform_robot: { type: "image", src: "assets/photos/platform_robot.png", alt: "Person-following mobile robot, full view" },

  tracking_video: { type: "youtube", id: "lv4ZkOueITE" },
  tracking_1: { type: "image", src: "assets/photos/tracking_1.jpeg", alt: "Robot following a person in a corridor" },
  tracking_2: { type: "image", src: "assets/photos/tracking_2.png", alt: "Camera view with detection box and head target point" },
  tracking_plot_1: { type: "image", src: "assets/photos/tracking_plot_1.png", alt: "Pan-tilt centering error over time" },
  tracking_plot_2: { type: "image", src: "assets/photos/tracking_plot_2.png", alt: "Robot–person distance versus reference" },

  reid_video: { type: "youtube", id: "5x6p-5X7C5c" },
  reid_1: { type: "image", src: "assets/photos/reid_1.png", alt: "Target identity before occlusion" },
  reid_2: { type: "image", src: "assets/photos/reid_2.png", alt: "Occlusion or crossing with another person" },
  reid_3: { type: "image", src: "assets/photos/reid_3.png", alt: "Target re-identified with the same ID" },

  fall_video: { type: "youtube", id: "CR4WhRVbSPc" },
  fall_1: { type: "image", src: "assets/photos/fall_1.jpg", alt: "Pose skeleton during a controlled fall" },
  fall_2: { type: "image", src: "assets/photos/fall_2.jpg", alt: "Fall alert raised on the robot" },
  fall_plot: { type: "image", src: "assets/photos/fall_plot.png", alt: "Model comparison or confusion matrix" },

  hw_1: { type: "image", src: "assets/photos/hw_1.png", alt: "Chassis and drive train" },
  hw_2: { type: "image", src: "assets/photos/hw_2.jpeg", alt: "3D-printed pan-tilt head" },
  hw_3: { type: "image", src: "assets/photos/hw_3.jpeg", alt: "Electronics: ESP32, drivers and wiring" },
  hw_4: { type: "image", src: "assets/photos/hw_4.jpeg", alt: "SolidWorks CAD model" },
  hw_5: { type: "image", src: "assets/photos/hw_5.png", alt: "K230 edge-AI camera module test" },
  hw_6: { type: "image", src: "assets/photos/hw_6.jpg", alt: "Tracked or differential-drive robot" },

  other_uis: { type: "image", src: "assets/photos/other_uis.png", alt: "Social navigation robot (Revista UIS Ingenierías)" },
  other_fruit: { type: "image", src: "assets/photos/other_fruit.png", alt: "Fruit-harvesting mobile robot" },
  other_omni: { type: "image", src: "assets/photos/other_omni.png", alt: "Omnidirectional social robot in Webots" },
  other_voice: { type: "image", src: "assets/photos/other_voice.png", alt: "Voice-to-hardware interface with STM32" },

  talk_1: { type: "image", src: "assets/photos/talk_1.jpeg", alt: "IEEE LARS 2026, Bogotá" },
  talk_2: { type: "image", src: "assets/photos/talk_2.jpeg", alt: "CoNMICyT, Hidalgo, Mexico" }
};