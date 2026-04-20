import Header from "./_components/Header";
import Banner from "./_components/Banner";
import DistributionMap from "./_components/Distribution";
import Sponsors from "./_components/Sponsors";
import Footer from "./_components/Footer";
import BackToTop from "./_components/BackToTop";

export default function Home() {
  return (
    <>
      <BackToTop />
      <Header />
      <Banner />
      <DistributionMap />
      <Sponsors />
      <Footer />
    </>
  );
}
