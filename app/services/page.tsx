import {Sv,Word} from '@/components/showcase';
import {Steps,Faq,Hero,Treatments,Cta,images} from '@/components/ui';
export const metadata={title:'Services'};
export default function P(){return <><Sv/><div className="homex vx"><Treatments/><Word text="treatments" img={images.services}/><Steps/><Faq/><div className="hx-cta"><Cta/></div></div></>}
