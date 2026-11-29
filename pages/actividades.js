/**
 * JTI - Jornadas Técnicas de Ingeniería
 *
 * @author Enrique Gómez Díaz
 * @date 29/11/2026
 * @brief Página de actividades, con los detalles pendientes de confirmar.
 */

import Layout from "@components/layouts/MainLayout";
import styled from "@emotion/styled";
import { Container } from "@mui/material";
import { Fragment } from "react";

const secciones = [
  "Trivial",
  "Escape Room",
  "Competición Arcade",
  "Torneo de Videojuegos",
  "Sesión de Rol",
];

/**
 * @brief Muestra cada apartado con el aviso de que se publicará próximamente.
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
          {secciones.map((nombre) => (
            <Fragment key={nombre}>
              <AlignedDiv>
                <Category>{nombre}</Category>
              </AlignedDiv>
              <AlignedDiv>
                <DescriptionText>Próximamente.</DescriptionText>
              </AlignedDiv>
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
