import Hero from './Hero';
import Partners from './Partners';
import InspireTeachers from './InspireTeachers';
import BestTeachers from './BestTeachers';
import Commitment from './Commitment';
import PopularClasses from './PopularClasses';
import FeedbackCarousel from './FeedBackCarousel';
import WebsiteStats from './WebsiteStats';

const Home = () => {
    return (
        <div>
            <Hero/>
            <Partners/>
            <PopularClasses/>
            <FeedbackCarousel/>
            <WebsiteStats/>
            <InspireTeachers/>
            <BestTeachers/>
            <Commitment/>
        </div>
    );
};

export default Home;