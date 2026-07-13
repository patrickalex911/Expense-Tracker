import './App.css';
import { useState, useEffect} from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import PieChart from './components/PieChart';
import IncomeExpenseForm from './components/IncomeExpenseForm';
import  Api from './components/Api';
import TransactionList from './components/TransactionList';



function App() {
  const [transaction, setTransaction] = useState(() => {
    const saved = localStorage.getItem("transaction");

    return saved? JSON.parse(saved) : [];
  })




        useEffect(() =>{
      localStorage.setItem("transaction", 
        JSON.stringify(transaction));
        
    },[transaction])
 




  
  function addTransaction(category, amount, type, date ){
    const newTransaction = {
      id: Date.now(),
      category: category,
      amount: amount,
      type: type,
      date: date


    }
    console.log(transaction)
    setTransaction(prev => [...prev, newTransaction])
   

  }

  const deleteTx = (id) =>{
   
    setTransaction(prev=> prev.filter(tx=> tx.id !== id))

     console.log(transaction)

  }

    const income = transaction
    .filter(tx => tx.type === "Income")
    .reduce((sum, tx) => sum + tx.amount ,0)

    
    const expense = transaction
    .filter(tx => tx.type === "Expense")
    .reduce((sum, tx) => sum + tx.amount ,0)

    const balance = `${income - expense}`;
    


  return(
    <>
    <div className='header'>
          <Header/>
    </div>
   

    <div className='container'>

        <div className='summary'>
       <Summary income={income} expense={expense} balance={balance}/>

    </div>

   

    <div className='IncomeExpenseForm'>
       <IncomeExpenseForm addTransaction={addTransaction}/>

    </div>



 
   <div className="TransactionList">
      <TransactionList transaction={transaction} deleteTx={deleteTx}/>
    </div>

    <div className='pieChart'>
      <PieChart transaction={transaction} income={income} expense={expense}/>

    </div>
       
       <div className='api'>
        <Api transaction={transaction} income ={income } expense={expense} balance={balance} />
       </div>


 </div>

   
   
   
    </>

  )
 
}
export default App

