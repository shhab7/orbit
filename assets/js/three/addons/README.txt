This folder is reserved for Three.js addons (examples/jsm modules) —
OrbitControls, GLTFLoader, DRACOLoader, RGBERoader, EffectComposer,
RenderPass, UnrealBloomPass, etc.

CURRENT STATUS: Not needed yet.
As of this build, ORBIT's Three.js scenes (js/three/objects/earth.js,
starfield.js, satellites.js) use only core Three.js — procedural
ShaderMaterial, BufferGeometry, and basic meshes. No addon is imported
anywhere in the codebase (verified: no OrbitControls, GLTFLoader,
DRACOLoader, RGBELoader, EffectComposer, RenderPass, or
UnrealBloomPass references exist in js/).

IF YOU ADD A FEATURE THAT NEEDS ONE:
Download the matching version's file from the official three.js repo
(https://github.com/mrdoob/three.js/tree/r160/examples/jsm) and place
it here, e.g.:

  assets/js/three/addons/controls/OrbitControls.js
  assets/js/three/addons/loaders/GLTFLoader.js
  assets/js/three/addons/loaders/DRACOLoader.js
  assets/js/three/addons/loaders/RGBELoader.js
  assets/js/three/addons/postprocessing/EffectComposer.js
  assets/js/three/addons/postprocessing/RenderPass.js
  assets/js/three/addons/postprocessing/UnrealBloomPass.js

Then import it exactly like core three, e.g.:
  import { OrbitControls } from '../addons/controls/OrbitControls.js';

Keep the addon version number matching assets/js/three/three.module.js
(currently r160) — mixing versions between core and addons is the most
common cause of Three.js runtime errors.
