import {images,Faq} from '@/components/ui';
import Form from './form';
export const metadata={title:'Contact'};
export default function P(){return <div className="cp"><section className="cp-top"><div className="cp-info"><small>Contact</small><h1>Let us talk about your skin</h1><p>Tell us what you have in mind and we will arrange a time to speak.</p><dl>{['Telephone','Email','Address','Opening hours','WhatsApp','Follow'].map(x=><div key={x}><dt>{x}</dt><dd>To be supplied</dd></div>)}</dl></div><div className="cp-photo" style={{backgroundImage:`url(${images.contact})`}}/></section>
<section className="cp-form" id="form"><div><h2>Book a consultation</h2></div><Form/></section><div className="map-slot">Google Map appears here once the clinic address is supplied</div><Faq/></div>}
