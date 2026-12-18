import "./About.css";
import Footer from "../partials/Footer";
import Header from "../partials/Header";
import Nav from "../partials/Nav";
import logo from "../assets/detour-EE.png"
import { useTranslation } from "react-i18next";

const spaces = <>&nbsp;/&nbsp;</>

export default function About() {

  const { t } = useTranslation();

  return (
    <section id="about">

      <Header />
      <Nav />

      <main className="flex flex-col shadow-2xl shadow-black justify-between">

        <section>

          <h1 className="mb-12! font-thin!">{t('pages.about.title')}</h1>
          <div>
            <p className="text-left mb-4">{t('pages.about.content')}</p>
          </div>

        </section>

        {/* <img src={logo} width="320px" className="mb-8 m-auto" /> */}

        <div>
          <h2>{t('pages.about.partners')}</h2>
          <a
            className="link"
            href="https://www.petassostravel.com"
            target="_blank">
            Petassos Travel
          </a>
          {spaces}
          <a
            className="link"
            href="https://www.open-mountain.com/"
            target="_blank">
            Open Mountain
          </a>
          {spaces}
          <a
            className="link"
            href="https://www.voiwines.gr/"
            target="_blank">
            Voi Wines
          </a>
        </div>

      </main>

      <Footer />
    </section>
  )
}