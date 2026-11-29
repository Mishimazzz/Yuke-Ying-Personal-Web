import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import ZeroTwoFourTextPart from './024TextPart'

function ZeroTwoFour() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={2200}>
        <ZeroTwoFourTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default ZeroTwoFour;
