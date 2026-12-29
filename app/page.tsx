import {Cine,Strip,Word} from '@/components/showcase';
import {Story,Band,Hero,Split,Treatments,Team,Reviews,Cta,Pic,images,} from '@/components/ui';
export default function P(){return <><Cine/><Strip/><div className="homex hm"><Word text="your glow" img={images.intro}/>
<Split title="Welcome to the clinic" text="Every visit starts with a conversation. We listen to what you would like to change, look closely at your skin and talk through your options before anything is booked." img={images.intro}/>
<Story/><Treatments limit={3} title="Featured treatments"/>
<Split title="Why choose us" text="Unhurried consultations, clear explanations and a plan shaped around you. You are free to take time to decide." img={images.why}/>
<Band title="Your visit" text="Arrive, settle in and discuss your goals. If you go ahead, your treatment is explained step by step and you leave with written aftercare." img={images.visit}/>
<div className="hx-team"><Team/></div><div className="hx-reviews"><Reviews/></div><div className="hx-gallery"><section className="s"><h2>Gallery</h2><div className="grid">{[1,2,3].map(i=><Pic key={i} alt={'Gallery '+i} src={['https://burst.shopifycdn.com/photos/spa-treatment-room.jpg?width=1600','https://burst.shopifycdn.com/photos/spa-facial-treatment.jpg?width=1600','https://burst.shopifycdn.com/photos/spa-facial-treatment.jpg?width=1600'][i-1]}/>)}</div></section></div><div className="hx-cta"><Cta/></div></div></>}
