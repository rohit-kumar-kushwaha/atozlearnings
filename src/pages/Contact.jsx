import ContactDetails from '../components/ContactDetails.jsx'
import { ChatArt } from '../components/Extras.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function Contact() {
  return (
    <>
      <title>Admission enquiry | AtoZlearnings Institute</title>
      <section className="page-head contact"><div className="wrap split">
        <div>
          <h1>Ask about admission</h1>
          <p className="lead">Tell us the course and a number we can reach you on. Ask about batch timings, fees or which course fits you.</p>
          <ContactDetails />
          <ChatArt />
        </div>
        <EnquiryForm />
      </div></section>
    </>
  )
}
