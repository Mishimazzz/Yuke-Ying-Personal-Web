import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import CUNTTextPart from './CUNTTextPart'

function Cunt() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={2500}>
        <CUNTTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default Cunt;
