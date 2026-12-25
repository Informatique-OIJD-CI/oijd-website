import Hero from '../sections/Hero.jsx';
import Partners from '../sections/Partners.jsx';
import Missions from '../sections/Missions.jsx';
import President from '../sections/President.jsx';
import ActionZone from '../sections/ActionZone.jsx';
import NewsStack from '../sections/NewsStack.jsx';
import Departments from '../sections/Departments.jsx';
import Membership from '../sections/Membership.jsx';
import Faq from '../sections/Faq.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <Partners />
      <Missions />
      <President />
      <ActionZone />
      <NewsStack />
      <Departments />
      <Membership />
      <Faq />
    </main>
  );
}
