import lock from "./Locks.js";

async function webhookHandler(req, res) {
    const {aggregator, payload} = req.body;

    if (!aggregator) { 
        res.status(400).send("'aggregator' manquant") 
        return 
    }


    try {
        await lock.acquire(aggregator, async () => { 
            console.log(`Webhook reçu de ${aggregator}`, payload) 
            // Simuler un traitement long 
            await new Promise(resolve => setTimeout(resolve, 5000)) 
            res.status(200).send(`Webhook ${aggregator} traité`) })
    }catch(err) {
        console.error("Erreur:", err) 
        res.status(500).send("Oh! y a erreur de traitement tchaley")
    }
}

export default webhookHandler;