function Testimonial({ quote, name, image }) {
  return (
    <div>
      <img src={image} alt={name} width="80" />
      <p>"{quote}"</p>
      <p>- {name}</p>
    </div>
  );
}

export default Testimonial;
