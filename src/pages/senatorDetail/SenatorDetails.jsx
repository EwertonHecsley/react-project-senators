import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./SenatorDetails.scss";

const SenatorDetails = () => {
  const { id } = useParams();
  const [expenses, setExpenses] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchExpenses = async (pageNumber) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://apis.codante.io/senator-expenses/senators/${id}/expenses?page=${pageNumber}`
      );
      const data = await res.json();
      setExpenses(data.data);
      setMeta(data.meta); 
    } catch (err) {
      console.error("Erro ao buscar despesas do senador:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses(page);
  }, [id, page]);

  const handlePrev = () => {
    setPage((p) => Math.max(1, p - 1));
  };

  const handleNext = () => {
    if (meta && page < meta.last_page) {
      setPage((p) => p + 1);
    }
  };

  return (
    <div className="senator-details">
      <header>
        <Link to="/">← Voltar</Link>
        <h1>Gastos detalhados do senador</h1>
        {meta && (
          <p>
            Total gasto:{" "}
            <strong>
              R$
              {" "}
              {Number(meta.expenses_sum).toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>{" "}
            {" - "}
            Média por lançamento:{" "}
            <strong>
              R$
              {" "}
              {Number(meta.expenses_avg).toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>{" "}
            {" ("}
            {meta.expenses_count}
            {" lançamentos)"}
          </p>
        )}
      </header>

      {loading && <p>Carregando gastos...</p>}

      {!loading && expenses.length > 0 && (
  <div className="expenses-table-wrapper">
    <table className="expenses-table">
      <thead>
        <tr>
          <th>Data</th>
          <th>Descrição</th>
          <th>Categoria</th>
          <th>Fornecedor</th>
          <th>Valor (R$)</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((item) => (
          <tr key={item.id}>
            <td>{new Date(item.date).toLocaleDateString("pt-BR")}</td>
            <td>{item.description}</td>
            <td>{item.expense_category}</td>
            <td>{item.supplier}</td>
            <td>
              {Number(item.amount).toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

      {meta && (
        <div className="pagination">
          <button onClick={handlePrev} disabled={page === 1}>
            Anterior
          </button>
          <span>
            Página {page} de {meta.last_page}
          </span>
          <button onClick={handleNext} disabled={page === meta.last_page}>
            Próxima
          </button>
        </div>
      )}
    </div>
  );
};

export default SenatorDetails;
