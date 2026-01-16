import { useEffect, useState } from "react";
import "./Modal.scss";

const Modal = ({ senator, onClose, onMoreDetails }) => {
  const [gatsby, setGatsby] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!senator) return;

    const fetchGatsbyData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://apis.codante.io/senator-expenses/senators/${senator.id}/expenses`
        );
        const data = await response.json();
        setGatsby(data);
      } catch (error) {
        console.error("Error fetching Gatsby data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGatsbyData();
  }, [senator]);

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("modal-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <h2>{senator.name}</h2>

        {loading && <p>Carregando detalhes...</p>}

        {!loading && gatsby && (
          <div className="modal-body">
            <p>
              Total gasto:{" "}
              <strong>
                R$
                {" "}
                {Number(gatsby.meta.expenses_sum).toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </strong>
            </p>
            <p>
              Média por lançamento:{" "}
              <strong>
                R$
                {" "}
                {Number(gatsby.meta.expenses_avg).toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </strong>
            </p>
            <p>
              Número de lançamentos:{" "}
              <strong>{gatsby.meta.expenses_count}</strong>
            </p>

            <button
              className="modal-more-button"
              onClick={() => onMoreDetails(senator)}
            >
              Ver gastos detalhados
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
