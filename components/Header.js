import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import { styled } from "@mui/system";

import { PadDiv } from "./StyledComponents";
import Image from "next/image";
import StyledLink from "@components/StyledLink";
import Navbar from "./Navbar";
import SideDrawer from "./SideDrawer";
import { EVENT_LINKS, FAQ_LINK, MAIN_LINKS } from "data/config";

const navLinks = [...MAIN_LINKS, ...EVENT_LINKS, FAQ_LINK];

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Container
          maxWidth="false"
          sx={{
            display: `flex`,
            justifyContent: `space-between`,
            margin: "1%",
          }}
        >
          <StyledLink
            href="/"
            aria-label="Ir al inicio"
            sx={{
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            <PadDiv>
              <Image
                src="/images/header.png"
                width="267"
                height="44"
                alt="JTI"
                style={{ width: "13rem", height: "2.2rem", cursor: "pointer" }}
              />
            </PadDiv>
          </StyledLink>
          <Navbar />
          <SideDrawer navLinks={navLinks} />
        </Container>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
