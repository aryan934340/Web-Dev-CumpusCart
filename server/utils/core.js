export class AppError extends Error{constructor(status,message){super(message);this.status=status;}}
export const assert=(condition,status,message)=>{if(!condition)throw new AppError(status,message);};
export const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
export const text=(v,label,max=150)=>{assert(typeof v==='string'&&v.trim().length>0&&v.trim().length<=max,400,`${label} is required (max ${max} characters)`);return v.trim();};
export const integer=(v,label,min=0,max=100000000)=>{assert(Number.isInteger(v)&&v>=min&&v<=max,400,`${label} must be an integer between ${min} and ${max}`);return v;};
export const validEmail=v=>{const e=text(v,'Email',160).toLowerCase();assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),400,'Invalid email');return e;};
export const password=v=>{assert(typeof v==='string'&&v.length>=8&&Buffer.byteLength(v)<=72,400,'Password must be 8–72 bytes');return v;};
export const nextStatuses=s=>({Placed:['Confirmed','Cancelled'],Confirmed:['Shipped','Cancelled'],Shipped:['Delivered'],Delivered:[],Cancelled:[]}[s]||[]);
export const totalOf=items=>items.reduce((sum,x)=>sum+x.price*x.quantity,0);
