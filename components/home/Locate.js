import styled from "@emotion/styled";
import { Container } from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { VENUE_MAP_URL, VENUE_NAME } from "data/config";

const Locate = () => {
  return (
    <IntroDiv>
      <Container>
        <AlignedDiv>
          <Hexagons>
            <HexagonA>⬢</HexagonA>
            <HexagonB>⬢</HexagonB>
            <HexagonC>⬢</HexagonC>
          </Hexagons>
        </AlignedDiv>

        <AlignedDiv>
          <SectionTitle>¿Cómo puedo asistir?</SectionTitle>
        </AlignedDiv>
        <AlignedDiv>
          <JustP>
            Asistir al evento es realmente sencillo. Basta con ir a la{" "}
            {VENUE_NAME}. ¡Te esperamos! Si no sabes llegar, aquí tienes el
            mapa:
          </JustP>
        </AlignedDiv>

        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={12}>
            <AlignedDiv>
              <iframe
                src={VENUE_MAP_URL}
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                aria-hidden="false"
                tabIndex="0"
              />
            </AlignedDiv>
          </Grid>
        </Grid>
      </Container>
    </IntroDiv>
  );
};

export default Locate;

const IntroDiv = styled.div`
  overflow: hidden;
  align-items: justify;
  justify-content: center;
  vertical-align: middle;
  text-align: justify;
  margin: 0;
  padding: 1rem;
  min-height: 80vh;
  background-color: #633cae;
`;

const AlignedDiv = styled.div`
  display: flex;
  justify-content: center;
  vertical-align: middle;
  align-items: center;
`;

const SectionTitle = styled.h2`
color: #fff;
padding-bottom: 2rem;
font-weight: 700;
font-family: "Montserrat"
align-items: center;
text-align: center;
;`;

const JustP = styled.p`
color: #fff;
font-weight: 300;
font-family: "Montserrat"
align-items: center;
text-align: center;
;`;

const Hexagons = styled.h2`
  padding: 2rem;
  font-weight: 700;
  font-family: "Montserrat";
`;

const HexagonA = styled.span`
  color: #83ddff;
  padding-right: 2rem;
  font-weight: 700;
  font-family: "Montserrat";
`;

const HexagonB = styled.span`
  color: #ff645f;
  padding-right: 2rem;
  font-weight: 700;
  font-family: "Montserrat";
`;

const HexagonC = styled.span`
  color: #ffeb83;
  font-weight: 700;
  font-family: "Montserrat";
`;
