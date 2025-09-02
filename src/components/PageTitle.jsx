import { useLocation } from "react-router-dom";
import styled from "styled-components";

export default function PageHeader() {
  const location = useLocation();

  const titles = {

    "/man": "Men's Collection",
    "/women": "Women's Collection",
    "/kid": "kid's Collection",
  };

  return (
    <HeaderWrapper>
      <h1>{titles[location.pathname]}</h1>
    </HeaderWrapper>
  );
}

const HeaderWrapper = styled.div`
  padding: 20px;
  background: #f5f5f5;
  text-align: center;

  h1 {
    margin: 0;
    font-size: 24px;
    color: black;
  }
`;
