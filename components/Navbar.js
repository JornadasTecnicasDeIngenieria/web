import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import styled from "@emotion/styled";
import Link from "next/link";
import { NavDropdown } from "react-bootstrap";
import { EVENT_LINKS, FAQ_LINK, MAIN_LINKS } from "data/config";

const Navbar = () => {
  return (
    <Toolbar
      component="nav"
      sx={{
        display: { xs: `none`, md: `flex` },
      }}
    >
      <Stack direction="row" spacing={4}>
        {MAIN_LINKS.map(({ title, path }) => (
          <Link href={path} key={path} legacyBehavior passHref>
            <NavbarLink className="nav-link">{title}</NavbarLink>
          </Link>
        ))}
        <NavDropdown title="El evento" id="collasible-nav-dropdown">
          {EVENT_LINKS.map(({ title, path }) => (
            <NavDropdown.Item href={path} key={path}>
              {title}
            </NavDropdown.Item>
          ))}
        </NavDropdown>
        <Link href={FAQ_LINK.path} legacyBehavior passHref>
          <NavbarLink className="nav-link">{FAQ_LINK.title}</NavbarLink>
        </Link>
      </Stack>
    </Toolbar>
  );
};

export default Navbar;

const NavbarLink = styled.a`
  color: #ffffff;
  font-size: 1.4rem;
  font-family: "Montserrat";
  text-decoration: none;
  cursor: pointer;
`;
