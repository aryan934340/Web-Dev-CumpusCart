import jwt from 'jsonwebtoken';import {User} from '../models/index.js';import {assert,wrap} from '../utils/core.js';
const cookieOptions=()=>({httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',path:'/'});
export function issue(res,user){const token=jwt.sign({sub:String(user._id),ver:user.tokenVersion??0},process.env.JWT_SECRET,{expiresIn:'8h',algorithm:'HS256'});res.cookie('campuscart_token',token,{...cookieOptions(),maxAge:8*3600*1000});}
export const clear=res=>res.clearCookie('campuscart_token',cookieOptions());
export const auth=wrap(async(req,res,next)=>{let decoded;try{decoded=jwt.verify(req.cookies.campuscart_token||'',process.env.JWT_SECRET,{algorithms:['HS256']});}catch{assert(false,401,'Please sign in');}const user=await User.findById(decoded.sub).select('+tokenVersion');assert(user&&user.tokenVersion===decoded.ver,401,'Session expired');req.user=user;next();});
export const role=(...roles)=>(req,res,next)=>{try{assert(roles.includes(req.user.role),403,'Access denied');next();}catch(e){next(e);}};
export const publicUser=u=>({id:String(u._id),name:u.name,email:u.email,role:u.role});
