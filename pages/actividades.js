/**
 * JTI - Jornadas Técnicas de Ingeniería
 *
 * @author Enrique Gómez Díaz
 * @date 05/12/2026
 * @brief Página de actividades de la VIII edición.
 */

import Layout from "@components/layouts/MainLayout";
import {
  TableHorarioEscapeRoom,
  TableHorarioTrivial,
  TableTrivial,
} from "components/ActivitiesTables";
import styled from "@emotion/styled";
import { Container } from "@mui/material";
import { Fragment } from "react";

const secciones = [
  {
    nombre: "Competición Arcade: Retro Rumble",
    descripcion:
      "Revive la nostalgia de los videojuegos clásicos en nuestra " +
      "Competición Arcade. Enfréntate a desafíos en juegos como Tetris, " +
      "Pac-Man o Galaga y gana premios por ser el mejor en ellos. También " +
      "podrás pasar el rato jugando a juegos de lucha retro con tus amigos.",
  },
  {
    nombre: "Cuestionarios: Cuestionando la ingeniería",
    descripcion:
      "Pon a prueba tu ingenio y participa en Cuestionando la ingeniería, " +
      "la actividad que desafía tus conocimientos técnicos y te permite " +
      "competir por el podio. Se celebra en el puesto central los días " +
      "10 y 11 de diciembre.",
    tablas: [TableHorarioTrivial, TableTrivial],
  },
  {
    nombre: "Escape Room: Neuro-Synapse",
    descripcion:
      "Equipos de cuatro personas deberán demostrar su ingenio, superar " +
      "cada prueba y avanzar juntos hasta la salida. Los grupos reservan " +
      "su turno en el puesto central.",
    tablas: [TableHorarioEscapeRoom],
  },
  {
    nombre: "Sesión de Rol: Dumbs and Dice",
    descripcion:
      "Sumérgete en mundos de fantasía, ciencia ficción y aventuras " +
      "épicas con Dumbs and Dice, una tarde dedicada al rol. Las partidas " +
      "se publicarán próximamente.",
  },
];

/**
 * @brief Muestra cada actividad con su descripción y, si la tiene, sus tablas.
 * @return Página de actividades
 */
const Actividades = () => {
  return (
    <Layout>
      <Section>
        <Container>
          <br />
          <br />
          <AlignedDiv>
            <Title>Actividades</Title>
          </AlignedDiv>
          <AlignedDiv>
            <Hexagons>
              <HexagonB>⬢</HexagonB>
              <HexagonO>⬢</HexagonO>
              <HexagonY>⬢</HexagonY>
            </Hexagons>
          </AlignedDiv>
          {secciones.map(({ nombre, descripcion, tablas = [] }) => (
            <Fragment key={nombre}>
              <AlignedDiv>
                <Category>{nombre}</Category>
              </AlignedDiv>
              <AlignedDiv>
                <DescriptionText>{descripcion}</DescriptionText>
              </AlignedDiv>
              {tablas.map((Tabla, indice) => (
                <AlignedDiv key={indice}>
                  <Tabla />
                </AlignedDiv>
              ))}
              <AlignedDiv>
                <Hexagons>
                  <HexagonB>⬢</HexagonB>
                  <HexagonO>⬢</HexagonO>
                  <HexagonY>⬢</HexagonY>
                </Hexagons>
              </AlignedDiv>
            </Fragment>
          ))}
        </Container>
      </Section>
    </Layout>
  );
};

export default Actividades;

const AlignedDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Section = styled.div`
  background-color: #3c3c54;
`;

const Title = styled.h2`
  color: #ffffff;
  font-weight: 900;
`;

const Category = styled.h3`
  color: #ffffff;
  font-weight: 700;
  font-family: "Montserrat", sans-serif;
`;

const DescriptionText = styled.p`
  color: #ffffff;
  font-weight: 500;
  font-family: "Montserrat";
`;

const Hexagons = styled.h3`
  padding: 2rem;
  font-weight: 700;
`;

const HexagonY = styled.span`
  color: #ffeb83;
  font-weight: 700;
  font-size: 130%;
`;

const HexagonO = styled.span`
  color: #ff645f;
  :3.5rem;
  padding-right: 2rem;
  font-weight: 700;
  font-size: 130%;
`;

const HexagonB = styled.span`
  color: #83ddff;
  :3.5rem;
  padding-right: 2rem;
  font-weight: 700;
  font-size: 130%;
`;
