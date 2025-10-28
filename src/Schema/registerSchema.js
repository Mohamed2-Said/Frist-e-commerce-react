import * as zod from 'zod'

 export const schema=zod.object(
{
 name:zod.string().nonempty('Name is required')
 .min(3,'Name must be at least 3 characters')
 .max(20,'Name must be at most 20 characters'),
 email:zod.string().nonempty('Email is required')
.regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Email is invalid'),
password:zod.string().nonempty('Password is required')
.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/, 'Password is invalid'),
rePassword:zod.string().nonempty('rePassword is required'),
dateOfBirth:zod.coerce.date('date is required').refine((value)=>{
  const userAge=value.getFullYear();
  const now =new Date().getFullYear();
  const dif =now-userAge;
  return dif >=18
},'age < 18'),
 gender:zod.string().nonempty('gender is required')


}).refine((data)=>data.password===data.rePassword,
{path:['rePassword'],message:'password and rePassword dont match '});