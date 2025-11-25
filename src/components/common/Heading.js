const Heading = ({
  uppercase,
  center,
  aos,
  text,
  color,
  bgsize = "70px"
}) => {
  uppercase = uppercase && "uppercase";
  center = center && "mx-auto";
  aos = aos ? aos : "down";
  color = color ? `text-${color}` : 'text-theme';
  let gradient = color === 'text-white' ? '#054F59' : 'rgba(218, 237, 247, 0.21)';

  return (
    <div className="mb-4">
      <h5
        className={`rounded-l-full ps-4 text-base lg:text-2xl font-medium w-fit bg-no-repeat ${center} ${color}`}
        style={{
          backgroundImage: `linear-gradient(90deg, #13D814 0%, #FFFFFF 78.15%, #FFFFFF 100%)`,
          backgroundSize: bgsize,
        }}
        data-aos="fade-left"
      >
        {text}
      </h5>
    </div>
  );
};

export default Heading;
