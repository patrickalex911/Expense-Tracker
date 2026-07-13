import { useState } from "react"

 

function Api({transaction, income, expense, balance}) {
  const [advice, setAdvice] = useState("")
  const [loading, setLoading] = useState(false)

  const getAdvice = async () => {
    setLoading(true)
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AQ.Ab8RN6I15JvNG76-LHzzWWUwzDDshHg9UOZB30fP89VqEMI2rg`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are a personal finance advisor for Nigerian students. 
                Today is ${new Date().toDateString()}.
                This user has the following transactions: ${JSON.stringify(transaction)}.
                Total income: ₦${income}.
                Total expenses: ₦${expense}.
                Current balance: ₦${balance}.
                Give 3 specific practical financial tips based on this data.`
              }]
            }]
          })
        }
      )
      
      const data = await response.json()
      setAdvice(data.candidates[0].content.parts[0].text)
    } catch(error) {
      setAdvice("Failed to get advice. Please try again.")
    }
    
    setLoading(false)
  }

  return (
    <div>

      {advice && <p>{advice}</p>}
    </div>
  )
}



export default Api