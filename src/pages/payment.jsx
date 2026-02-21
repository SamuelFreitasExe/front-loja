import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

// 1️⃣ Inicializa o Stripe com sua chave pública
const stripePromise = loadStripe("SUA_CHAVE_PUBLICA_STRIPE");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [msg, setMsg] = useState("");

  const handlePay = async () => {
    if (!stripe || !elements) return;

    try {
      // 2️⃣ Solicita ao backend criar PaymentIntent
      const { data } = await axios.post("http://localhost:3000/api/payment", {
        amount: 1000, // valor em centavos (ex: R$10,00)
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      const clientSecret = data.clientSecret;

      // 3️⃣ Confirma o pagamento com os dados do cartão
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setMsg("❌ Pagamento falhou: " + result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        setMsg("✅ Pagamento concluído! Você agora pode acessar a Galeria.");
      }
    } catch (err) {
      console.log(err);
      setMsg("❌ Erro ao processar pagamento");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 10 }}>
      <h2>Pagamento</h2>
      <CardElement options={{ style: { base: { fontSize: "16px" } } }} />
      <button onClick={handlePay} style={{ marginTop: 20, padding: "10px 20px" }}>
        Pagar
      </button>
      <p>{msg}</p>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
