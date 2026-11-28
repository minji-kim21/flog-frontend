import '../css/Banner.css';

export default function Banner({ message, backgroundColor = '#00A651', color = '#fff', onClick }) {
  return (
    <div className="banner" style={{ backgroundColor, color }} onClick={onClick}>
      <p className="banner-message">{message}</p>
    </div>
  );
}