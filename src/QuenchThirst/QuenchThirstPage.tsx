import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import QuenchThirstTextPart from './QuenchThirstTextPart'
function QuenchThirst() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={4000}>
        <QuenchThirstTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default QuenchThirst;
