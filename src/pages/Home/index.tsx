import "./style.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";
import { faSignal } from "@fortawesome/free-solid-svg-icons";
import { faWifi } from "@fortawesome/free-solid-svg-icons";
import { faBatteryFull } from "@fortawesome/free-solid-svg-icons";
import download from "../../assets/download.jfif";
import Tarefas from "../../pages/components/Tarefas";

function Home() {
  return (
    <>
      <div className="background">
        <div className="area-celular">
          <div className="area-navegacao">
            <div className="navegacao-elementos">
              <p className="horario">9:10</p>
              <div className="icones">
                <FontAwesomeIcon icon={faSignal} />
                <FontAwesomeIcon icon={faWifi} />
                <FontAwesomeIcon icon={faBatteryFull} />
              </div>
            </div>
          </div>
          <div className="area-usuario">
            <img src={download} alt="perfil" className="imagem-perfil" />
            <h2>MADU FARIAS</h2>
          </div>
          <div className="area-botaoData">
            <FontAwesomeIcon icon={faCalendar} size="xl" color="#555" />
          </div>
          <Tarefas />
        </div>
      </div>
    </>
  );
}

export default Home;
