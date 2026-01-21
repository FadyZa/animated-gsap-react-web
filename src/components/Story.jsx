import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const Story = () => {
  return (
    <section id="story" className="min-h-dvh w-screen bg-black text-blue-50">
      <div className="flex flex-col items-center size-full pt-10 pb-24">
        <p className="text-sm font-general">the multiversal ip world</p>
        <div className="relative size-full">
          <AnimatedTitle
            title="the st<b>o</b>ry of <br/> a hidden real<b>m</b>"
            containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10"
          />

          <div className="story-img-container">
            <div className="story-img-mask">
              <div className="story-img-content">
                <img
                  src="/img/entrance.webp"
                  alt="entrance img"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="-mt-96 md:-mt-64 flex w-full justify-center md:justify-end md:me-44">
          <div className="flex flex-col items-center md:items-start h-full w-fit">
            <p className="mt-3 max-w-sm text-center md:text-start font-circular-web text-violet-50">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum cum
              atque dolores eaque dolorum Lorem ipsum dolor sit amet consectetur
              adipisicing.
            </p>
            <Button
              title="Discover porolgue"
              id="realm-button"
              containerClass="mt-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
