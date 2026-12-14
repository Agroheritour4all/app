import "./About.css";
import Footer from "./partials/Footer";
import Header from "./partials/Header";
import Nav from "./partials/Nav";
import logo from "../src/assets/detour-EE.png"

export default function About() {
  return (
    <section id="about">

      <Header />
      <Nav />

      <main className="flex flex-col shadow-2xl shadow-black">

        <h1 className="mb-12! font-thin!">DETOUR</h1>

        <div>

          <img src={logo} width="320px" className="mb-8 m-auto" />

          <p className="text-left mb-4">Ανάπτυξη ανθεκτικών τουριστικών οικοσυστημάτων κατα μήκος Μεσογειακών πεζοπορικών διαδρομών στην Ελλάδα, Βουλγαρία, Ιταλία και Τουρκία</p>

          <p className="text-left mb-4">Με προϋπολογισμό €2 εκ. και μια διάρκεια 3 χρόνων
            (2024-2027), το έργο DETOUR επενδύει στην ανάπτυξη
            των ΜΜΕ και τη βελτίωση των τουριστικών τους παροχών
            κατά μήκος και σε εγγύτητα ιστορικών πεζοπορικών
            διαδρομών της Μεσογείου.</p>

          <p className="text-left mb-4">DETOUR είναι ένα έργο που χρηματοδοτείται από την Ευρωπαϊκή Ένωση. Οι απόψεις που εκφράζονται ανήκουν αποκλειστικά στους συγγραφείς και δεν αντικατοπτρίζουν απαραίτητα εκείνες της Ευρωπαϊκής Ένωσης ή του Ευρωπαϊκού Συμβουλίου Καινοτομίας και Εκτελεστικού Οργανισμού για τις ΜΜΕ (EISMEA). Ούτε η Ευρωπαϊκή Ένωση ούτε η αναθέτουσα αρχή μπορούν να θεωρηθούν υπεύθυνες για αυτές.</p>

        </div>

      </main>

      <Footer />
    </section>
  )
}