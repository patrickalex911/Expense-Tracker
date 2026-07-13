import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useSyncExternalStore } from 'react';
ChartJS.register(ArcElement, Tooltip, Legend);

function PieChart({transaction, income, expense}){

    const categoryTotals = transaction
    .filter(tx => tx.type === "expense")
    .reduce((totals, tx) => {
        totals[tx.category] = (totals[tx.category] || 0) + Number(tx.amount)
       
        return totals

    },{})

    const data = {
        labels: ["EXPENSE","INCOME"],
        datasets: [{
            data: [expense, income],
            backgroundColor: ["red", "#B5EE4A" ]
        }]
         
    }


    return(
        <>
        {/* <h1 className='visual'>Visual Breakdown</h1> */}
        <Pie data={data}/>
        </>
    )

}

export default PieChart