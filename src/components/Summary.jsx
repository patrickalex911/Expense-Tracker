import { color } from "chart.js/helpers"

function Summary({income, expense, balance}){
   

    return(
        <>
         
        <p style={{color: '#22C55E'}}><strong>INCOME:</strong>#{income}</p>
        <p style={{color: '#EF4444'}}><strong>EXPENSE:</strong>#{expense}</p>
        <p style={{color: '#f59E0B'}}><strong>BALANCE:</strong>#{balance}</p>
        </>
     
    )

}

export default Summary