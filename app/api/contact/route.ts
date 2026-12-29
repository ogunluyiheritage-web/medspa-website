const reply=(message:string,status:number)=>Response.json({message},{status});
export async function POST(req:Request){
 const f=await req.formData();const g=(k:string)=>String(f.get(k)??'').trim();
 if(g('website')||!g('name')||!/^\S+@\S+\.\S+$/.test(g('email'))||!g('message')||g('message').length>3000)return reply('Check your name, email and message, then try again.',400);
 const {RESEND_API_KEY:key,CONTACT_TO:to,CONTACT_FROM:from}=process.env;
 if(!key||!to||!from)return reply('This preview is not connected to email yet. Your message was not sent.',503);
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from,to,reply_to:g('email'),subject:'Website enquiry',text:`${g('name')} <${g('email')}>\n\n${g('message')}`})});
 return r.ok?reply('Your message has been sent.',200):reply('Your message was not sent. Please try again later.',502);
}
