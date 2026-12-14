import attribution from "../assets/detour-EE.small.png";
import "./Footer.css";

export default function Footer() {
  return (
    <div id="attribution">
      <a target='_blank' href="https://detour-eu-project.eu/">
        <img src={attribution} alt="" height="100%" />
      </a>
    </div>
  )
}