import { useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 10;
    const tiltY = (relativeX - 0.5) * -10;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

const BentoCard = ({ src, title, description, isComingSoon }) => {
  return (
    <div className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute top-0 left-0 size-full object-cover object-center"
      />
      <div className="relative z-10 size-full flex flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-5/12 text-xs md:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">
            Into The Metagame Layer
          </p>
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis
            ratione iure recusandae dolorem accusantium maiores molestiae omnis
            magnam earum.
          </p>
        </div>

        <BentoTilt className="border-hsla mb-7 h-96 relative overflow-hidden w-full rounded-md">
          <BentoCard
            src={"/videos/feature-1.mp4"}
            title={
              <>
                radi<b>n</b>t
              </>
            }
            description="Alias, recusandae repudiandae ut eius architecto ea dolore aliquid suscipit eum quia doloremque asperiores voluptate possimus ipsa, magni atque laudantium aut tempora, voluptatum illo hic nulla quam facere. Quibusdam modi accusantium id."
            isComingSoon
          />
        </BentoTilt>

        <div className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7">
          <BentoTilt className="bento-tilt_1 row-span-1 md:row-span-2 col-span-2 md:col-span-1">
            <BentoCard
              src="/videos/feature-2.mp4"
              title="Zigma"
              description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident omnis quae eum ratione, accusamus nam porro ducimus rem consequatur ea."
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 ms-14 col-span-2 md:col-span-1 md:ms-0">
            <BentoCard
              src="/videos/feature-3.mp4"
              title="Nexus"
              description="deleniti nulla eum architecto! Aspernatur necessitatibus, quae assumenda sed tempore ab magni molestiae"
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 col-span-2 md:col-span-1 me-14 md:me-0">
            <BentoCard
              src="/videos/feature-4.mp4"
              title="Azul"
              description=" Lorem ipsum dolor sit amet deleniti nulla eum arch consectetur adipisicing elit.
"
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
              <h1 className="bento-title special-font max-w-64 text-black">
                more coming soon!
              </h1>
              <TiLocationArrow className="m-5 scale-[5] self-end" />
            </div>
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <video
              src="/videos/feature-5.mp4"
              muted
              loop
              autoPlay
              className="size-full object-cover object-center"
            />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
