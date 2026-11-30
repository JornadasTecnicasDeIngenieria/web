import Layout from "@components/layouts/MainLayout";
import styled from "@emotion/styled";
import { Container } from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import {
  CONTACT_EMAIL,
  EDITION,
  EDITION_ORDINAL,
  EVENT_DATES_WEEKDAYS,
  EVENT_NAME,
  FIRST_YEAR,
  VENUE_MAP_URL,
  VENUE_NAME,
  VENUE_SHORT_NAME,
} from "data/config";

const FAQs = () => {
  return (
    <Layout>
      <Section>
        <Container>
          <br />
          <br />
          <AlignedDiv>
            <Title>Preguntas Frecuentes</Title>
          </AlignedDiv>
          <AlignedDiv>
            <Hexagons>
              <HexagonB>⬢</HexagonB>
              <HexagonO>⬢</HexagonO>
              <HexagonY>⬢</HexagonY>
            </Hexagons>
          </AlignedDiv>
          <DescriptionText>
            <Highlight> 1. ¿Qué son las {EVENT_NAME} (JTI)? </Highlight>
          </DescriptionText>
          <DescriptionText>
            Son un evento anual y de libre acceso organizado por el alumnado de
            distintas ingenierías que tiene lugar en la {VENUE_NAME}. Las JTI
            proporcionan una gran oportunidad para conocer la realidad del mundo
            laboral gracias a los stands de las empresas que acuden al evento,
            por lo que resultan especialmente interesantes para los estudiantes
            de ingenierías y ciclos de informática o industriales. Además,
            cuentan con una gran cantidad de actividades y sorteos. ¡No te las
            puedes perder!
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>2. ¿Dónde tendrán lugar?</Highlight>
          </DescriptionText>
          <DescriptionText>
            Tendrán lugar en la {VENUE_NAME} de la ULL. El evento se
            desarrollará en la planta baja del edificio, donde habrá varios
            puestos de información. El plano de situación se puede encontrar en
            la sección Stands.
          </DescriptionText>
          <br />
          <AlignedDiv>
            <iframe
              src={VENUE_MAP_URL}
              width="500"
              height="375"
              style={{ border: 0 }}
              allowFullScreen={true}
              aria-hidden="false"
              tabIndex="0"
            />
          </AlignedDiv>
          <br />
          <br />
          <br />
          <DescriptionText>
            <Highlight>3. ¿Cuándo serán?</Highlight>
          </DescriptionText>
          <DescriptionText>
            Las {EDITION} JTI se celebrarán {EVENT_DATES_WEEKDAYS}. ¡Apúntalos
            en tu calendario!
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>4. ¿Necesito comprar entrada?</Highlight>
          </DescriptionText>
          <DescriptionText>
            Las {EVENT_NAME} son un evento gratuito y de libre acceso, por lo
            que cualquier persona puede asistir al evento sin realizar ningún
            tipo de pago o reserva, incluidas aquellas ajenas a la Universidad.
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>5. ¿Qué ingenierías participan?</Highlight>
          </DescriptionText>
          <DescriptionText>
            Las {EVENT_NAME} se organizan en torno a los cuatro grados de
            ingeniería que se imparten en la {VENUE_SHORT_NAME}: Ingeniería
            Electrónica Industrial y Automática, Ingeniería Química Industrial,
            Ingeniería Mecánica e Ingeniería Informática.
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>6. ¿Quiénes pueden asistir?</Highlight>
          </DescriptionText>
          <DescriptionText>
            Aunque estén destinadas principalmente al alumnado de las distintas
            ingenierías, las {EVENT_NAME} son de libre acceso, por lo que
            cualquier persona interesada puede asistir aunque sea ajena a la
            Universidad.
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>7. ¿Qué son los stands?</Highlight>
          </DescriptionText>
          <DescriptionText>
            Son espacios físicos en los que las empresas muestran información
            sobre su actividad y los productos o servicios que ofrecen. Son una
            oportunidad de oro para conocer de primera mano el estado del mundo
            laboral y hacer contactos. En la sección Stands podrás encontrar una
            lista de los stands del evento y su ubicación.
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>
              8. ¿Desde cuándo se han celebrado las jornadas?
            </Highlight>
          </DescriptionText>
          <DescriptionText>
            Las {EVENT_NAME} llevan celebrándose desde el año {FIRST_YEAR}. A
            causa del coronavirus, la edición 2020 no se pudo celebrar y la 2021
            fue completamente online, pero estos últimos cuatro años las JTI han
            vuelto a ser presenciales y han sido todo un éxito. ¡Que esperamos
            que se repita en esta {EDITION_ORDINAL} edición!
          </DescriptionText>
          <br />
          <br />
          <DescriptionText>
            <Highlight>
              9. ¿Cómo puedo hacer llegar mis sugerencias y dudas?
            </Highlight>
          </DescriptionText>
          <DescriptionText>
            Nos puedes hacer llegar tus sugerencias a través de&nbsp;{" "}
            <DescriptionLink
              href="https://docs.google.com/forms/d/e/1FAIpQLScGIATbNlKSMcNbJ0NX7-Z1oJi61V18wM9PyBT51cteJteNIQ/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
            >
              {" "}
              este formulario{" "}
            </DescriptionLink>{" "}
            &nbsp;y estamos disponibles en nuestras redes sociales y nuestro
            correo {CONTACT_EMAIL} para cualquier duda o consulta.
          </DescriptionText>
          <AlignedDiv>
            <Hexagons>
              <HexagonB>⬢</HexagonB>
              <HexagonO>⬢</HexagonO>
              <HexagonY>⬢</HexagonY>
            </Hexagons>
          </AlignedDiv>
          <br />
        </Container>
      </Section>
    </Layout>
  );
};

export default FAQs;

const AlignedDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Section = styled.div`
  background-color: #3c3c54;
`;

const ImageDiv = styled.div`
  display: flex;
  align-items: center;
  border-radius: 1.5rem;
  overflow: hidden;
`;

const Title = styled.h2`
  color: #ffffff;
  font-size: 6rem;
  font-weight: 900;
`;

const DescriptionText = styled.p`
  color: #ffffff;
  font-weight: 500;
  font-family: "Montserrat";
`;

const DescriptionLink = styled.a`
  color: #ffffff;
  font-weight: 500;
  font-family: "Montserrat";
`;

const Highlight = styled.span`
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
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
  padding-right: 2rem;
  font-weight: 700;
  font-size: 130%;
`;

const HexagonB = styled.span`
  color: #83ddff;
  padding-right: 2rem;
  font-weight: 700;
  font-size: 130%;
`;
