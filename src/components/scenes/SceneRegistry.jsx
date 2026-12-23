import HomeScene from './HomeScene';
import OfficeScene from './OfficeScene';
import PostConstructionScene from './PostConstructionScene';
import UpholsteryScene from './UpholsteryScene';
import WindowGlassScene from './WindowGlassScene';
import FumigationScene from './FumigationScene';
import FacilityScene from './FacilityScene';
import IndustrialScene from './IndustrialScene';
import LaundryScene from './LaundryScene';

const SCENE_MAP = {
  home: HomeScene,
  office: OfficeScene,
  'post-construction': PostConstructionScene,
  upholstery: UpholsteryScene,
  'window-and-glass': WindowGlassScene,
  fumigation: FumigationScene,
  facility: FacilityScene,
  industrial: IndustrialScene,
  laundry: LaundryScene,
};

export default function ServiceScene({ sceneKey, className = '' }) {
  const Component = SCENE_MAP[sceneKey] || HomeScene;
  return <Component className={className} />;
}
