import heroImg from "./assets/hero.svg";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni
            aliquam nemo at, voluptas porro omnis sed facere quo animi nam
            placeat, mollitia sapiente perferendis a rem consectetur qui
            repellendus ullam.
          </p>
        </div>
      </div>
      <div className="img-container">
        <img src={heroImg} alt="Surfing the web" className="img" />
      </div>
    </section>
  );
};
export default Hero;
