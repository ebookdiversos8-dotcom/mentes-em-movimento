// api/webhook/cora.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ erro: 'Método não permitido' });
  }
  const pagamento = req.body;
  const txid = pagamento.txid || pagamento.pix?.txid || '';
  console.log('Pix recebido da Cora:', txid);
  return res.status(200).json({ recebido: true, txid });
}
