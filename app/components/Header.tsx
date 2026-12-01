import styled from "styled-components";

const StyledHeader = styled.header`
    background-color: #D1E9F6;
    padding: 10px;
    
`


export default function Header() {
    return(
        <StyledHeader>
            <h1>GitHub OAuth</h1>
            <h2>Sign In With The GitHub Provider!</h2>
        </StyledHeader>
    )
}