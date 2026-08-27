import { Text_Color } from "../styled/Texts.jsx";

import { useEffect } from "react";

export default function Test () {

    useEffect(() => {
        const previousTitle = document.title;

        document.title = "P-Base-Proyect | Test";

        return () => {
            document.title = previousTitle;
        };
    }, []);

    return(
        <>
            <Text_Color size='clamp(10px, 2vw, 18px)' color='white' type='2'>Modulo de Prueba</Text_Color>
        </>
    );
}