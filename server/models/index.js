import mongoose from 'mongoose';
const {Schema,model}=mongoose; const ref=(name,required=true)=>({type:Schema.Types.ObjectId,ref:name,required});
const str=(max=150,required=true)=>({type:String,trim:true,required,maxlength:max});
const money={type:Number,required:true,min:0,validate:Number.isInteger}; // integer paise
const positive={type:Number,required:true,min:1,validate:Number.isInteger};
const opts={timestamps:true};
export const User=model('User',new Schema({name:str(80),email:{...str(160),lowercase:true,unique:true},passwordHash:{type:String,required:true,select:false},role:{type:String,enum:['admin','customer'],default:'customer'},tokenVersion:{type:Number,default:0,select:false}},opts));
export const Address=model('Address',new Schema({userId:ref('User'),name:str(80),line:str(250),city:str(80),state:str(80),pin:{...str(6),match:/^\d{6}$/}},opts));
export const Category=model('Category',new Schema({name:{...str(80),unique:true},slug:{...str(100),unique:true}},opts));
export const Product=model('Product',new Schema({name:str(120),description:str(2000),price:money,images:{type:[String],default:[],validate:v=>v.length<=5&&v.every(s=>typeof s==='string'&&(/^(https:\/\/[^\s]+|\/products\/[a-z-]+\.svg)$/).test(s))},categoryId:ref('Category'),stock:{type:Number,required:true,min:0,validate:Number.isInteger},variants:{type:[String],default:[],validate:v=>v.length<=15&&v.every(s=>s.length<=60)},status:{type:String,enum:['active','archived'],default:'active'}},opts));
const item=new Schema({productId:ref('Product'),variant:{type:String,default:''},quantity:{...positive,max:99}},{_id:false});
export const Cart=model('Cart',new Schema({userId:{...ref('User'),unique:true},items:[item]},opts));
export const Wishlist=model('Wishlist',new Schema({userId:{...ref('User'),unique:true},productIds:[ref('Product')]},opts));
const snapshot=new Schema({productId:ref('Product'),name:str(120),price:money,quantity:positive,variant:{type:String,default:''}},{_id:false});
export const statuses=['Placed','Confirmed','Shipped','Delivered','Cancelled'];
export const Order=model('Order',new Schema({userId:ref('User'),addressSnapshot:{name:String,line:String,city:String,state:String,pin:String},itemsSnapshot:[snapshot],total:money,paymentStatus:{type:String,enum:['Mock paid','Mock refunded'],default:'Mock paid'},orderStatus:{type:String,enum:statuses,default:'Placed'},checkoutKey:{type:String,required:true},history:[{status:String,at:Date}]},opts).index({userId:1,checkoutKey:1},{unique:true}));
