function TransactionList({transaction, deleteTx}){
    
    return(
    <>
     <h2>Transaction List</h2>

     {transaction.map((item) => {
        return(
            <div className="transactionSpace" key={item.id}>
                <p className="trans"><strong>CATEGORY:</strong> {item.category}</p>
                <p  className="trans"><strong>AMOUNT:</strong> {item.amount}</p>
                <p  className="trans"><strong>TYPE OF TRANSACTION:</strong> {item.type}</p>
                <p  className="trans"><strong>DATE:</strong> {item.date}</p>
                <button className="dleBtn"  id={item.id} onClick={()=> deleteTx(item.id)}>DELETE</button>
            </div>
        )
     })}

    </>
       




    )

}
export default TransactionList