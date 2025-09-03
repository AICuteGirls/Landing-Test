
import React from 'react';
import Header from './components/Header';
import PainPoints from './components/PainPoints';
import TargetAudience from './components/TargetAudience';
import Benefits from './components/Benefits';
import CourseProgram from './components/CourseProgram';
import LearningFormat from './components/LearningFormat';
import FinalResult from './components/FinalResult';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-white min-h-screen">
      <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-800/[0.2] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
      <main className="relative z-10">
        <Header />
        <div className="px-4 space-y-24 md:space-y-32">
          <PainPoints />
          <TargetAudience />
          <Benefits />
          <CourseProgram />
          <LearningFormat />
          <FinalResult />
          <Testimonials />
          <Pricing />
          <FinalCTA />
        </div>
      </main>
    </div>
  );
};

export default App;
