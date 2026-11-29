import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import NaiNaiTextPart from './NainaiTextPart'

function NaiNai() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={2900}>
        <NaiNaiTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default NaiNai;
