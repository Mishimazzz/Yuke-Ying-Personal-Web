import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import CyberTextPart from './CyberTextPart'

function Cyber() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={2200}>
        <CyberTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default Cyber;
