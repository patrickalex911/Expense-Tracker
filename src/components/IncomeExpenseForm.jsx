import { useState} from 'react';

function IncomeExpenseForm({addTransaction}){

    const [category, setCategory] = useState("")
    const [amount, setAmount] = useState("")
    const [type, setType] = useState("Expense")
    const [date, setDate] = useState("")
   
const isFormValid =
category !=="" &&
amount !== "" &&
date !=="";


return(
    <>
    


    <div className='form'>
         {type === "Expense" && (
         <select   onChange={(e) => setCategory( e.target.value)} value={category}>
           
        <option value="">Select Category</option>
        <option value="Food/Snacks">Food/Snacks</option>
        <option value="Data/Airtime Subs">Data/Airtime Subs</option>
        <option value="Rent">Rent</option>
        <option value="Gas">Gas</option>
        <option value="Education">Education</option>
        <option value="Transport Fare">Transport Fare</option>
        <option value="Clothes/Shoes">Clothes/Shoes</option>
        <option value="Other">Other</option>
        
         </select>
           
           
         )}
         {type === "Income" && (
         <select   onChange={(e) => setCategory( e.target.value)} value={category}>
           
        <option value="">Select Category</option>
        <option value="Salary">Salary</option>
        <option value="Business">Business</option>
        <option value="Gift">Gift</option>
        <option value="Other">Other</option>
      
         </select>
           
           
         )}


         <input 
         type="number" 
         placeholder="AMOUNT"  
         onChange={(e) => 
         setAmount(Number( e.target.value))} 
         value={amount} 
         />

    <select 
     value={type} 
     onChange={(e) => {
    setType(e.target.value);
    setCategory("");
}}
    >
        <option value="Expense">EXPENSE</option>
        <option value="Income">INCOME</option>
    </select>

    <input type="date"  onChange={(e) => setDate( e.target.value)} value={date} />
    
    <button className='submit' disabled={!isFormValid} onClick={()=>addTransaction(category, amount, type, date )}>SUBMIT</button>
    

    </div>

       

   
   

    </>
)

}

export default IncomeExpenseForm