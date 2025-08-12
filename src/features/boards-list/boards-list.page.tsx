import { rqClient } from "@/shared/api/instance";
import { ROUTES } from "@/shared/model/routes.ts";
import { useQueryClient } from "@tanstack/react-query";
import { href, Link } from "react-router";

function BoardsList() {
    const queryClient = useQueryClient()

    const boardsQuery = rqClient.useQuery('get', '/boards')
    const createBoardQuery = rqClient.useMutation('post', '/boards', {
        onSettled: () => {
            queryClient.invalidateQueries(rqClient.queryOptions('get', '/boards'))
        }
    })

    // const deleteBoardQuery = rqClient.useMutation('delete', '/boards/{boardId}')

    function createBoard() {
        createBoardQuery.mutate({
            body: {name: 'board '}
        })
    }

    return (
        <div>
            <button type="button" onClick={createBoard}>Add board</button>
            {
                boardsQuery.data?.list.length
                    ? boardsQuery.data.list.map((board) => (
                        <div key={board.id}>
                            <Link to={href(ROUTES.BOARD, { boardId: board.id })}>{board.name}</Link>
                        </div>
                    ))
                    : 'No boards'
            }
        </div>
    )
}

export const Component = BoardsList;