import Button from "./Button";

const ImageClipPath = ({ clipClass, src }) => (
  <div className={clipClass}>
    <img src={src} alt="clip path image" />
  </div>
);

const Contact = () => {
  return (
    <section id="contact-section" className="my-20 min-h-96 w-screen px-10">
      <div className="bg-black relative py-24 rounded-lg text-blue-50 sm:overflow-hidden">
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipPath
            clipClass="contact-clip-path-1"
            src="img/contact-1.webp"
          />
          <ImageClipPath
            clipClass="contact-clip-path-2 translate-y-20"
            src="img/contact-2.webp"
          />
        </div>

        <div className="absolute left-20 -top-40 lg:top-20 w-60 lg:w-80 sm:top-1/2 md:left-auto md:right-10">
          <ImageClipPath
            src="/img/swordman-partial.webp"
            clipClass="absolute md:scale-125"
          />
          <ImageClipPath
            src="/img/swordman.webp"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="font-general text-sm uppercase">Join zentry</p>
          <p className="special-font mt-10 w-full font-zentry text-5xl md:text-[6rem] leading-[0.9] mix-blend-hard-light relative z-10">
            let's build the <br /> new era of <br /> gaming together
          </p>
          <Button title="contact us" containerClass="mt-10" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
