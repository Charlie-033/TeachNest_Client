import Hero from './Hero';
import Partners from './Partners';
import TopCourses from './TopCourses';
import TeacherFeedback from './TeacherFeedback';
import Stats from './Stats';
import InspireTeachers from './InspireTeachers';
import BestTeachers from './BestTeachers';
import Commitment from './Commitment';

const Home = () => {
    return (
        <div>
            <Hero/>
            <Partners/>
            <TopCourses/>
            <TeacherFeedback/>
            <Stats/>
            <InspireTeachers/>
            <BestTeachers/>
            <Commitment/>
        </div>
    );
};

export default Home;