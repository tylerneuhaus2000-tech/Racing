/* Einstiegspunkt des LibreCorsa-Physik-Bundles (AGPL-3.0, siehe third_party/librecorsa). */
export { VehiclePhysics } from '@/lib/sim/f12026-car/VehiclePhysics';
export { FlatGroundQuery, createGroundHit } from '@/lib/sim/f12026-car/TrackColliderQuery';
export { DEFAULT_SURFACE_TABLE } from '@/lib/sim/track-surfaces';
import { AMG_GT3_CONFIG } from '@/lib/sim/gt3/AmgGt3Config';
import { BMW_M6_GT3_CONFIG } from '@/lib/sim/gt3/BmwM6Gt3Config';
import { LC_LMDH_CONFIG } from '@/lib/sim/proto/LcLmdhConfig';
import { LC26_CAR_CONFIG } from '@/lib/sim/f12026-car/Lc26Config';
import { LC25_CAR_CONFIG } from '@/lib/sim/f12025-car/Lc25Config';
import { KA100_KART_CONFIG } from '@/lib/sim/kart/Ka100Config';
export const CONFIGS = {
  amgGt3: AMG_GT3_CONFIG,
  bmwGt3: BMW_M6_GT3_CONFIG,
  lmdh: LC_LMDH_CONFIG,
  lc26: LC26_CAR_CONFIG,
  lc25: LC25_CAR_CONFIG,
  kart: KA100_KART_CONFIG,
} as const;
export { Quaternion, Vector3 } from 'three';
export { DynamicChaseCamera, CHASE_CAMERA_PRESETS } from '@/lib/render/chase-camera';
export { cameraBuffet, cameraFeelFrame, CAMERA_FEEL_FOV_MAX_DEG } from '@/lib/render/camera-feel';
export { CourseCutWatch, isCourseHop, COURSE_HOP_M } from '@/lib/sim/course-limits';
