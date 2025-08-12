import { useParams } from "react-router-dom";
import { type PathParams, ROUTES } from '@/shared/model/routes.ts';

function Board() {
    const params = useParams<PathParams[typeof ROUTES.BOARD]>()
    return (
        <>Board id:{params.boardId}</>
    )
}

export const Component = Board;
