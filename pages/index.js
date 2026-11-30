import InfoJTI from "@components/home/InfoJTI";
import Sections from "@components/home/Sections";
import Axis from "@components/home/Axis";
import Locate from "@components/home/Locate";
import Landing from "@components/Landing";
import Layout from "@layouts/MainLayout";
import { EVENT_NAME } from "data/config";

const Homepage = () => {
  return (
    <Layout>
      <Landing
        imgSrc="/images/front_page.png"
        imgAlt="JTI"
        title={EVENT_NAME}
        subtitle="Innovación en Acción"
      />
      <InfoJTI />
      <Sections />
      <Axis />
      <Locate />
    </Layout>
  );
};

export default Homepage;
