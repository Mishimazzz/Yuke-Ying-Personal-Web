import LeftSideBar from '../components/LeftSideBar'
import RightSideBar from '../components/RightSideBar'
import { ProjectDetailFrame } from '../components/ProjectDetailShow'
import DisciplineArchiveTextPart from './DisciplineArchiveTextPart'
function DisciplineArchive() {
  return (
    <div>
      <LeftSideBar />
      <ProjectDetailFrame designHeight={3100}>
        <DisciplineArchiveTextPart />
      </ProjectDetailFrame>
      <RightSideBar />
    </div>
  );
}
export default DisciplineArchive;
