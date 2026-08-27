import { Container_Content, Container_Page } from "../styled/Containers";

import { Outlet } from "react-router-dom";

export default function Main () {

    return (
        <>
            <Container_Page>
                <Container_Content type='1' direction='column'>
                    <Outlet/>
                </Container_Content>
            </Container_Page>
        </>
    );
}