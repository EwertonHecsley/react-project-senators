import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/card/Card";
import Modal from "../../components/modal/Modal";
import "./Home.scss";

const Home = () => {
  const [allSenators, setAllSenators] = useState([]);
  const [apiPage, setApiPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedSenator, setSelectedSenator] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [partyFilter, setPartyFilter] = useState("");
  const senatorsPerPage = 10;
  const navigate = useNavigate();

  const fetchSenators = async (page) => {
  setLoading(true);
  try {
    const response = await fetch(
      `https://apis.codante.io/senator-expenses/senators?page=${page}`
    );
    const data = await response.json();

    setAllSenators((prevSenators) => {
      const merged = [...prevSenators, ...data.data];

      const uniqueById = Array.from(
        new Map(merged.map((s) => [s.id, s])).values()
      );

      return uniqueById;
    });
  } catch (error) {
    console.error("Error fetching senators:", error);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchSenators(apiPage);
  }, [apiPage]);

  const handleNextApiPage = () => {
    if (searchTerm || partyFilter) {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    return;
  }

    const nextPage = currentPage + 1;
    const neededIndex = nextPage * senatorsPerPage;

    if (neededIndex > allSenators.length && !loading) {
      const nextApiPage = apiPage + 1;
      setApiPage(nextApiPage);
      fetchSenators(nextApiPage);
    }
    setCurrentPage(nextPage);
  };

  const filteredSenators = allSenators.filter((senator) => {
    const matchesName =
      senator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      senator.full_name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesParty = partyFilter
      ? senator.party === partyFilter
      : true;

    return matchesName && matchesParty;
  });

  const totalPages = Math.ceil(filteredSenators.length / senatorsPerPage) || 1;
  const startIndex = (currentPage - 1) * senatorsPerPage;
  const currentSenators = filteredSenators.slice(
    startIndex,
    startIndex + senatorsPerPage
  );

  const handleOpenModal = (senator) => {
    setSelectedSenator(senator);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedSenator(null);
    setIsModalOpen(false);
  };

  const handleMoreDetails = (senator) => {
    setIsModalOpen(false);
    navigate(`/senator/${senator.id}`);
  };

  return (
    <div className="home-page">
      <h1>Gastos dos nossos Senadores</h1>
      <p>Página com finalidade de exibir os gastos dos senadores.</p>

      <h2>Lista de Senadores</h2>

      <section className="filters">
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={partyFilter}
          onChange={(e) => {
            setPartyFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Todos os partidos</option>
          <option value="PT">PT</option>
          <option value="PL">PL</option>
          <option value="MDB">MDB</option>
          <option value="PDT">PDT</option>
        </select>
      </section>

      <section className="cards-list">
        <ul>
          {loading && allSenators.length === 0 ? (
            <li>Carregando senadores...</li>
          ) : currentSenators.length === 0 ? (
            <li>Nenhum senador encontrado.</li>
          ) : (
            currentSenators.map((senator) => (
              <li key={senator.id} className="cards__item">
                <Card
                  senator={senator}
                  onClick={() => handleOpenModal(senator)}
                />
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="butons-pagination">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={handleNextApiPage}
          disabled={loading || currentPage === totalPages}
        >
          {loading ? "Carregando..." : "Próximo"}
        </button>
      </section>

      {isModalOpen && (
        <Modal
          senator={selectedSenator}
          onClose={handleCloseModal}
          onMoreDetails={handleMoreDetails}
        />
      )}
    </div>
  );
};

export default Home;
