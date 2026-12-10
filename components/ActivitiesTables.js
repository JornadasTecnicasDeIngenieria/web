/**
 * JTI - Jornadas Técnicas de Ingeniería
 *
 * @author Enrique Gómez Díaz
 * @date 05/12/2026
 * @brief Tablas de premios y horarios de las actividades.
 */

import styled from "@emotion/styled";
import { Opacity } from "@mui/icons-material";
import { DAY_ONE_DATE, DAY_TWO_DATE } from "data/config";

const FORMULARIO_ESCAPE_ROOM =
  "https://docs.google.com/forms/d/" +
  "1mC5ep2pA-5A2PwTcR2w1YTotuy_v25KZ6K-4twpMODs/viewform";

export const TableSorteoStands = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={4}>Premios del Sorteo por Stands</TableTitle>
          </tr>

          <tr>
            <TableHeader colSpan={2}>{DAY_ONE_DATE}</TableHeader>
            <TableHeader colSpan={2}>{DAY_TWO_DATE}</TableHeader>
          </tr>

          <tr>
            <TableItem colSpan={2}>
              Nintendo Switch 2 + Mario Kart World
            </TableItem>
            <TableItem colSpan={2}>
              Nintendo Switch 2 + Mario Kart World
            </TableItem>
          </tr>

          <tr>
            <TableItem colSpan={2}>Amazon Kindle (11.ª generación)</TableItem>
            <TableItem colSpan={2}>Amazon Kindle (11.ª generación)</TableItem>
          </tr>

          <tr>
            <TableItem colSpan={2}>Altavoz LG XBOOM XG2TBK</TableItem>
            <TableItem colSpan={2}>Altavoz LG XBOOM XG2TBK</TableItem>
          </tr>

          <tr>
            <TableItem colSpan={2}>Teclado Corsair K55 CORE RGB</TableItem>
            <TableItem colSpan={2}>Teclado Corsair K55 CORE RGB</TableItem>
          </tr>

          <tr>
            <TableItem colSpan={2}>Auriculares Logitech G435</TableItem>
            <TableItem colSpan={2}>Auriculares Logitech G435</TableItem>
          </tr>

          <tr>
            <TableItem colSpan={2}>Ratón Logitech G203 RGB</TableItem>
            <TableItem colSpan={2}>Ratón Logitech G203 RGB</TableItem>
          </tr>

          <tr>
            <TableItem colSpan={2}>Gaming Mouse Pad</TableItem>
            <TableItem colSpan={2}>Gaming Mouse Pad</TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

export const TableSorteoPrevioRedesSociales = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={4}>
              Premio del Sorteo Previo al evento por Redes Sociales
            </TableTitle>
          </tr>

          <tr>
            <TableHeader colSpan={2}>TikTok</TableHeader>
          </tr>

          <tr>
            <TableItem colSpan={2}>Redmi Watch 5 Active</TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

export const TableSorteoDuranteRedesSociales = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={4}>
              Premio del Sorteo Durante el evento por Redes Sociales
            </TableTitle>
          </tr>

          <tr>
            <TableHeader colSpan={2}>Instagram</TableHeader>
          </tr>

          <tr>
            <TableItem colSpan={2}>Redmi Watch 5 Active</TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

export const TableCompeticionArcade = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <th></th>
            <TableTitle colSpan={3}>
              Premios de la Competición Arcade
            </TableTitle>
          </tr>
          <tr>
            <th></th>
            <TableHeader colSpan={1}>Tetris</TableHeader>
            <TableHeader colSpan={1}>Galaga</TableHeader>
            <TableHeader colSpan={1}>Pac-Man</TableHeader>
          </tr>

          <tr>
            <TableTitle colSpan={1}>1º</TableTitle>
            <TableItem colSpan={1}>
              CUBIMAG<sup>®</sup>
            </TableItem>
            <TableItem colSpan={1}>Star Wars: Unlimited</TableItem>
            <TableItem colSpan={1}>Pac-Man Light</TableItem>
          </tr>
          <tr>
            <TableTitle colSpan={1}>2º</TableTitle>
            <TableItem colSpan={1}>Rubik&apos;s Twist</TableItem>
            <TableItem colSpan={1}>
              LEGO<sup>®</sup>: Lanzadera Espacial
            </TableItem>
            <TableItem colSpan={1}>Blinky Light</TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

/**
 * @brief Tabla con los premios de los cuestionarios.
 * @return Tabla de premios
 */
export const TableTrivial = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={4}>Premios de los Cuestionarios</TableTitle>
          </tr>

          <tr>
            <TableItem colSpan={4}>
              Auriculares Xiaomi Redmi Buds 6 Play
            </TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

export const TableHorarioTrivial = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={2}>Horario</TableTitle>
          </tr>

          <tr>
            <TableItem colSpan={2}>11:00</TableItem>
          </tr>
          <tr>
            <TableItem colSpan={2}>15:00</TableItem>
          </tr>
          <tr>
            <TableItem colSpan={2}>17:00</TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

export const TableEscapeRoom = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={2}>Premios del Escape Room</TableTitle>
          </tr>

          <tr>
            <TableItem colSpan={2}>
              4 Juegos de mesa <em>Exit</em>
            </TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

/**
 * @brief Tabla con los turnos del escape room (cada 2 horas, los dos días)
 *        y el enlace al formulario de reserva.
 * @return Tabla de horarios
 */
export const TableHorarioEscapeRoom = () => {
  const turnos = ["11:00", "13:00", "15:00", "17:00"];

  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={2}>Horario de los turnos</TableTitle>
          </tr>

          <tr>
            <TableHeader>{DAY_ONE_DATE}</TableHeader>
            <TableHeader>{DAY_TWO_DATE}</TableHeader>
          </tr>

          {turnos.map((hora) => (
            <tr key={hora}>
              <TableItem>{hora}</TableItem>
              <TableItem>{hora}</TableItem>
            </tr>
          ))}

          <tr>
            <TableItem colSpan={2}>
              <TableLink
                href={FORMULARIO_ESCAPE_ROOM}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserva tu turno aquí
              </TableLink>
            </TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

export const TableConcursoStands = () => {
  return (
    <TableContainer>
      <ScrollableTable>
        <tbody>
          <tr>
            <TableTitle colSpan={2}>
              Premios del Sorteo de la Votación al Mejor Stand
            </TableTitle>
          </tr>

          <tr>
            <TableItem colSpan={2}></TableItem>
          </tr>
        </tbody>
      </ScrollableTable>
    </TableContainer>
  );
};

const TableTitle = styled.th`
  padding: 1rem;
  text-align: center;
  min-width: 10%;
  background-color: #7454ae;
  color: white;
  border: 5px solid #3c3c54;
  font-size: 1.3rem;
`;

const TableHeader = styled.td`
  padding: 1rem;
  text-align: center;
  min-width: 10%;
  background-color: #7454ae;
  color: white;
  border: 5px solid #3c3c54;
  font-size: 1.3rem;
`;

const TableLink = styled.a`
  color: inherit;
  text-decoration: underline;
`;

const TableItem = styled.td`
  padding: 1rem 2rem;
  text-align: center;
  min-width: 10%;
  border: 5px solid #3c3c54;
  background-color: #ffeb83;
  font-weight: bold;
  font-size: 1.2rem;
  color: #3c3c54;
`;

const ScrollableTable = styled.table`
  border-collapse: collapse;
`;

const TableContainer = styled.div`
  overflow-x: auto;
`;
