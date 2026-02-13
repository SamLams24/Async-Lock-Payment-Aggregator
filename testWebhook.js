import fetch from "node-fetch"

// Générer 100 webhooks répartis entre les agrégateurs
const aggregators = ["PayGate", "FedaPay", "CintePay", "SemoaPay"]

// Construire un tableau de 100 webhooks
const webhooks = Array.from({ length: 100 }, (_, i) => {
  const aggregator = aggregators[i % aggregators.length] // alterner les agrégateurs
  return {
    aggregator,
    payload: {
      transactionId: `${aggregator.slice(0,2).toUpperCase()}${i + 1}`,
      amount: (i + 1) * 100
    }
  }
})

async function sendWebhook(data, index) {
  try {
    const res = await fetch("http://localhost:3000/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
    const text = await res.text()
    console.log(`[${index}] ${data.aggregator} → ${text}`)
  } catch (err) {
    console.error(`[${index}] ${data.aggregator} → Erreur`, err)
  }
}

// Lancer toutes les requêtes en parallèle
webhooks.forEach((data, index) => sendWebhook(data, index))
