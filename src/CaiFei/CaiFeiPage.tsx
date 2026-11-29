import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import CaiFeiTextPart from './CaiFeiTextPart'

function CaiFei() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={2800}>
        <CaiFeiTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default CaiFei;
