import './globals.css';
import type {Metadata} from 'next';
import Shell from '@/components/shell';
export const metadata:Metadata={title:{default:'Your MedSpa',template:'%s | Your MedSpa'},description:'Consultation-led aesthetic treatments.',openGraph:{title:'Your MedSpa',description:'Consultation-led aesthetic treatments.'}};
export default function L({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond&family=Jost:wght@300;400&family=Bodoni+Moda:wght@400;500&display=swap"/></head><body><Shell/><main>{children}</main><footer><h2>Your MedSpa</h2><p>Address, phone and email will appear here.</p><p><a href="/">Home</a> &nbsp; <a href="/about">About</a> &nbsp; <a href="/services">Services</a> &nbsp; <a href="/contact">Contact</a></p></footer></body></html>}
